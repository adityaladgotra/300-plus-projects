import {settings} from '../../lib/settings.js';
export function onRequestGet({env}) {
 const data=JSON.stringify(settings(env)).replace(/</g,'\\u003c');
 return new Response('Object.assign(window.CONFIG,'+data+');',{headers:{'Content-Type':'application/javascript; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
}
