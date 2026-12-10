import {settings} from '../../lib/settings.js';
export function onRequestGet({env}) {
 const data=JSON.stringify({...settings(env),BUILD_VERSION:"1.3"}).replace(/</g,'\\u003c');
 return new Response('Object.assign(window.CONFIG,'+data+');',{headers:{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
}
