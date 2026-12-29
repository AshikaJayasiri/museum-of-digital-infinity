"use client";
import {T as MuseumText} from "../LanguageSwitch";


import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import css from "./studio.module.css";

const icons = [
  "M3 4h18v13H3z M8 21h8 M12 17v4 M10 8l-3 3 3 3 M14 8l3 3-3 3",
  "M3 5h18v14H3z M10 9l5 3-5 3z M3 9h3 M3 15h3 M18 9h3 M18 15h3",
  "M4 4l13 3 3 7-6 6-7-3z M4 4l7 7 M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M13 21l8-8",
  "M4 20V4 M4 20h17 M7 14l5-5 3 3 6-7 M16 5h5v5",
  "M2 9l10-6 10 6H2z M5 12v6 M10 12v6 M14 12v6 M19 12v6 M2 21h20",
];
function Icon({ path }) {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>;
}

function Player({ item, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    const stop = () => video.pause();
    window.addEventListener('pagehide', stop);
    return () => {
      window.removeEventListener('pagehide', stop);
      stop();
    };
  }, []);
  return <video ref={ref} src={item.video} aria-label={item.label}
    controls playsInline preload="none" poster={poster} />;
}

function Project({ project }) {
  const [index, select] = useState(0);
  const {media, title, description, href, liveUrl, slug, status} = project;
  const item = media[index];
  return <>
    <h2 tabIndex={-1}><MuseumText>{title}</MuseumText></h2>
    {status && <p className={css.status}><MuseumText>{status}</MuseumText></p>}
    {item && <div className={css.preview}>
      {item.video
        ? <Player key={item.video} item={item} poster={project.cover} />
        : <Image src={item.image} alt={item.label} fill sizes="(max-width: 760px) 96vw, 38vw" unoptimized={item.image.startsWith("/api/cms-media/")} />}
    </div>}
    {media.length > 1 && <div className={css.controls}>
      <button aria-label="Previous media" onClick={() => select((index + media.length - 1) % media.length)}>←</button>
      <span aria-live="polite"><MuseumText>{item.video ? 'Film' : 'Image'}</MuseumText> <MuseumText>{index + 1}</MuseumText> / <MuseumText>{media.length}</MuseumText> · <MuseumText>{item.label}</MuseumText></span>
      <button aria-label="Next media" onClick={() => select((index + 1) % media.length)}>→</button>
    </div>}
    <p className={css.description}><MuseumText>{description}</MuseumText></p>
    <div className={css.links}>
      <a href={href}><MuseumText>{slug ? 'View Exhibition' : 'View Motion Gallery'}</MuseumText> →</a>
      {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer"><MuseumText>{"Website ↗"}</MuseumText></a>}
    </div>
  </>;
}

export default function Studio({ collections, children }) {
  const [category, setCategory] = useState(null);
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const workspace = useRef(null);
  const light = useRef(null);
  const restore = useRef(null);
  const group = collections[category];
  const project = group?.works[selected];

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (restore.current === null) return;
    const target = workspace.current.querySelector(restore.current);
    workspace.current.scrollTop = 0;
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'nearest', behavior:'instant'});
    restore.current = null;
  }, [category, selected]);

  function navigate(nextCategory, nextProject = null, focus = 'h2') {
    restore.current = focus;
    setCategory(nextCategory);
    setSelected(nextProject);
  }
  function back() {
    if (project) navigate(category, null, '[data-index="' + selected + '"]');
    else if (group) navigate(null, null, '[data-index="' + category + '"]');
  }

  return <main className={css.studio} data-paused={paused || reduced}
    onPointerMove={event => {
      if (paused || reduced || event.pointerType !== 'mouse') return;
      light.current.style.translate = ((event.clientX / innerWidth - .5) * 28) + 'px ' +
        ((event.clientY / innerHeight - .5) * 20) + 'px';
    }}>
    <header className={css.bar}>
      <a href="/"><Icon path="M20 12H4 M10 6l-6 6 6 6" /><MuseumText>{"Museum"}</MuseumText></a>
      <span><MuseumText>{"Creative Studio"}</MuseumText></span>
      <button disabled={reduced} onClick={() => setPaused(!paused)}>
        <Icon path={paused || reduced ? "M7 4l12 8-12 8z" : "M8 5v14 M16 5v14"}/>
        <MuseumText>{reduced ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion'}</MuseumText>
      </button>
    </header>
    <div className={css.scene}>
      {children}
      <div aria-hidden="true" ref={light} className={css.light}/>
      <section className={css.workspace} ref={workspace} aria-label="Creative workspace"
        onKeyDown={e => { if (e.key === 'Escape' && group && !document.fullscreenElement) back(); }}>
        <div className={css.panel} key={category + ':' + selected}>
          {!group ? <>
            <div className={css.label}><MuseumText>{"Museum of Digital Infinity"}</MuseumText></div>
            <h1><MuseumText>{"Hi, I’m "}</MuseumText><em><MuseumText>{"Ashika."}</MuseumText></em></h1>
            <p className={css.welcome}><MuseumText>{"Welcome to my creative studio. Explore my projects, ideas and digital experiences."}</MuseumText></p>
          </> : <button className={css.back} onClick={back}>← <MuseumText>{project ? group.name : 'All categories'}</MuseumText></button>}
          {project ? <Project project={project}/> : <>
            {group && <h2 tabIndex={-1}><MuseumText>{group.name}</MuseumText></h2>}
            <div className={css.list}>
              {(group ? group.works : collections).map((record, i) =>
                <button key={record.name || record.title} data-index={i} style={{'--i':Math.min(i,5)}}
                  onClick={() => group && record.directHref ? window.location.assign(record.href) : group ? navigate(category,i) : navigate(i)}>
                  {!group ? <Icon path={icons[i]} /> : record.cover ?
                    <Image src={record.cover} width={52} height={46} alt="" unoptimized={record.cover.startsWith("/api/cms-media/")} /> :
                    <span className={css.diamond} aria-hidden="true">◇</span>}
                  <span><MuseumText>{record.name || record.title}</MuseumText>
                    {group && record.status && <small><MuseumText>{record.status}</MuseumText></small>}
                  </span>
                  <Icon path="M9 5l7 7-7 7"/>
                </button>)}
            </div>
          </>}
        </div>
      </section>
    </div>
  </main>;
}

