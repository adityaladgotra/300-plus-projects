import {settings} from '../../lib/settings.js';
const response=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function onRequestPost({request,env}) {
 const config=settings(env), origin=new URL(request.url).origin;
 if(request.headers.get('origin')!==origin || request.headers.get('sec-fetch-site')==='cross-site')return response({error:'Invalid origin'},403);
 if(!config.PIXEL_ID||!env.META_CAPI_TOKEN)return response({error:'Tracking not configured'},503);
 let body;try{const raw=await request.text();if(raw.length>4096)return response({error:'Request too large'},413);body=JSON.parse(raw)}catch{return response({error:'Invalid event'},400)}
 if(request.headers.get('Sec-GPC')==='1')return response({error:'Measurement disabled'},403);
 if(!body||body.measurement!==true||(config.MEASUREMENT_MODE==='consent'&&body.consent!==true)||!['PageView','ViewContent','InitiateCheckout'].includes(body.event_name)||typeof body.event_id!=='string'||!/^[A-Za-z0-9_-]{8,100}$/.test(body.event_id))return response({error:'Invalid event'},400);
 let url;try{url=new URL(body.url);if(url.origin!==origin)throw Error();url.hash='';url.search=''}catch{return response({error:'Invalid source URL'},400)}
 const user_data={client_user_agent:request.headers.get('user-agent')||'unknown'};
 const ip=request.headers.get('CF-Connecting-IP');if(ip)user_data.client_ip_address=ip;
 for(const k of ['fbp','fbc'])if(typeof body[k]==='string'&&/^fb\.\d+\.\d+\.[A-Za-z0-9._-]{1,250}$/.test(body[k]))user_data[k]=body[k];
 const event={event_name:body.event_name,event_id:body.event_id,event_time:Math.floor(Date.now()/1000),action_source:'website',event_source_url:url.href,user_data};
 if(body.event_name!=='PageView')event.custom_data={currency:'INR',value:config.PRICE,content_ids:['kids-projects-300'],content_type:'product',content_name:config.PRODUCT};
 const version=/^v\d+\.\d+$/.test(env.META_GRAPH_VERSION||'')?env.META_GRAPH_VERSION:'v25.0';
 const payload={data:[event]};if(env.META_TEST_EVENT_CODE)payload.test_event_code=String(env.META_TEST_EVENT_CODE).slice(0,100);
 try{const r=await fetch(`https://graph.facebook.com/${version}/${config.PIXEL_ID}/events`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+env.META_CAPI_TOKEN},body:JSON.stringify(payload),signal:AbortSignal.timeout(7000)});const result=await r.json();if(!r.ok||result.error||!result.events_received){console.warn('Meta event rejected',r.status,result.error?.code,result.error?.error_subcode);return response({error:'Meta rejected event',meta_code:result.error?.code||null},502)}return response({ok:true,events_received:result.events_received})}catch{console.warn('Meta event request failed');return response({error:'Meta unavailable'},502)}
}
