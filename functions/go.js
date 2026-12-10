import {settings} from '../lib/settings.js';
export function onRequestGet({env}) {
 const url=settings(env).CHECKOUT_URL;
 return url?new Response(null,{status:302,headers:{Location:url,'Cache-Control':'no-store'}}):new Response('Checkout is temporarily unavailable. Please return to the website and contact support.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
}
