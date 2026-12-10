export function settings(env={}) {
 const text=(k,d)=>String(env[k]??d).trim().slice(0,250)||d;
 const price=(k,d,min)=>{const n=Number(env[k]??d);return Number.isFinite(n)&&n>=min&&n<=1000000?Math.round(n*100)/100:d};
 let checkout='';try{const u=new URL(env.CHECKOUT_URL);if(u.protocol==='https:'&&u.hostname==='superprofile.bio'&&!u.username&&!u.password&&!u.port)checkout=u.href}catch{}
 const id=String(env.META_PIXEL_ID||'').trim();
 const wa=String(env.WHATSAPP_NUMBER||'917889849436').replace(/\D/g,'');
 return {PRICE:price('PRODUCT_PRICE',199,1),MRP:price('PRODUCT_MRP',999,0),PRODUCT:text('PRODUCT_NAME','Kids Lab – 300+ Projects'),OFFER_LABEL:text('OFFER_LABEL','Special offer'),CHECKOUT_URL:checkout,PIXEL_ID:/^\d{5,25}$/.test(id)?id:'',CAPI_ENABLED:!!env.META_CAPI_TOKEN,MEASUREMENT_MODE:env.META_MEASUREMENT_MODE==='consent'?'consent':'automatic',WHATSAPP:/^\d{8,15}$/.test(wa)?wa:'917889849436',EMAIL:text('SUPPORT_EMAIL','curiocraft.in@gmail.com'),GUARANTEE_DAYS:Math.round(price('GUARANTEE_DAYS',14,1)),PRELOADER:String(env.PRELOADER_ENABLED??'true')!=='false',BUSINESS:text('BUSINESS_DETAILS','')};
}
