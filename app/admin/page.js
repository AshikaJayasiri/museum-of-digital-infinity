import Admin from './Admin';
import {cmsConfig} from '../../lib/museum-cms';
export const metadata={title:'Museum CMS — Administration',robots:{index:false,follow:false}};
export default function AdminPage(){return <Admin config={cmsConfig()}/>}
