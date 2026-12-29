-- Museum CMS V2 (additive, no original content changes).
begin;
alter table public.cms_projects add column if not exists legacy_slug text;
alter table public.cms_projects add column if not exists case_study jsonb not null default '{}'::jsonb;
alter table public.cms_projects add column if not exists gallery jsonb not null default '[]'::jsonb;
create unique index if not exists cms_unique_legacy_slug on public.cms_projects(legacy_slug) where legacy_slug is not null;
create or replace function public.cms_valid_gallery(project_id uuid, items jsonb) returns boolean
language sql immutable set search_path='' as $$
 select case when jsonb_typeof(items) <> 'array' then false
 else jsonb_array_length(items)<=12 and not exists (
 select 1 from jsonb_array_elements(items) x
 where jsonb_typeof(x) <> 'object' or coalesce(x->>'path','') !~ ('^'||project_id::text||'/[a-f0-9-]{36}[.](jpg|jpeg|png|webp)$')
 or length(coalesce(x->>'caption',''))>1000 or length(coalesce(x->>'name',''))>160
 ) end;
$$;
alter table public.cms_projects drop constraint if exists cms_gallery_valid;
alter table public.cms_projects add constraint cms_gallery_valid check(public.cms_valid_gallery(id,gallery));
alter table public.cms_projects drop constraint if exists cms_case_study_valid;
alter table public.cms_projects add constraint cms_case_study_valid check(jsonb_typeof(case_study)='object' and octet_length(case_study::text)<=500000);
alter table public.cms_projects drop constraint if exists cms_legacy_valid;
alter table public.cms_projects add constraint cms_legacy_valid check(legacy_slug is null or (section='creative' and legacy_slug in ('beyond-the-blueprint','roseloria','nefertiti-royale','beyond-time','dubai-beyond-the-frame')));
-- Only assets attached to published projects are readable anonymously; existing policy stays.
drop policy if exists museum_cms_gallery_read on storage.objects;
create policy museum_cms_gallery_read on storage.objects for select to anon,authenticated
using(bucket_id='museum-cms' and exists(select 1 from public.cms_projects p where p.status='published'
 and exists(select 1 from jsonb_array_elements(p.gallery) g where g->>'path'=storage.objects.name)));
notify pgrst, 'reload schema';
commit;
