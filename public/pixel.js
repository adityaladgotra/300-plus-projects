(function(){
 if(window.__ccTrackingStarted)return;window.__ccTrackingStarted=true;
 const C=window.CONFIG;let started=false,choice='';try{choice=localStorage.getItem('cc-ad-choice')||''}catch{}
 function permitted(){return navigator.globalPrivacyControl!==true&&choice!=='no'&&(choice==='yes'||C.MEASUREMENT_MODE==='automatic')}
 function cookie(name){try{return decodeURIComponent(document.cookie.split('; ').find(x=>x.startsWith(name+'='))?.slice(name.length+1)||'')}catch{return ''}}
 function data(){return {content_ids:[C.CONTENT_ID],content_type:'product',content_name:C.PRODUCT,value:C.PRICE,currency:'INR'}}
 function init(){if(started||!C.PIXEL_ID||!permitted())return;started=true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=true;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',C.PIXEL_ID);window.track('PageView');window.track('ViewContent',data());
 }
 window.track=function(event,custom){if(!permitted()||!C.PIXEL_ID||!started)return;const id=crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2);try{fbq('track',event,custom||{},{eventID:id})}catch{}
  if(C.CAPI_ENABLED){let fbc=cookie('_fbc');const click=new URLSearchParams(location.search).get('fbclid');if(!fbc&&click&&/^[A-Za-z0-9_-]{1,240}$/.test(click))fbc='fb.1.'+Date.now()+'.'+click;
   const payload=JSON.stringify({event_name:event,event_id:id,url:location.origin+location.pathname,measurement:true,consent:choice==='yes',fbp:cookie('_fbp'),fbc});
   try{fetch('/api/meta-event',{method:'POST',headers:{'Content-Type':'application/json'},body:payload,keepalive:true}).then(r=>{if(!r.ok)console.warn('Server event unavailable:',r.status)}).catch(()=>{})}catch{}
  }return id;
 };
 window.checkoutEvent=()=>window.track('InitiateCheckout',data());
 function set(v){choice=v;try{localStorage.setItem('cc-ad-choice',v)}catch{};if(permitted()){if(started){try{fbq('consent','grant')}catch{}}else init()}else if(started){try{fbq('consent','revoke')}catch{}}render()}
 function render(){const b=document.getElementById('ad-preferences'),s=document.getElementById('ad-status');if(!b)return;const allowed=permitted();b.textContent=allowed?'Disable advertising measurement':'Enable advertising measurement';b.setAttribute('aria-pressed',String(allowed));b.disabled=navigator.globalPrivacyControl===true;if(s)s.textContent=b.disabled?'Advertising measurement disabled by your browser privacy preference.':allowed?'Advertising measurement is enabled.':'Advertising measurement is disabled.';}
 document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('ad-preferences');if(b)b.addEventListener('click',()=>set(permitted()?'no':'yes'));render();init()});
})();
