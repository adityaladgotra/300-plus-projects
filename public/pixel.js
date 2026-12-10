(function(){
 const C=window.CONFIG;let started=false,choice='';try{choice=localStorage.getItem('cc-ad-choice')||''}catch{}
 function cookie(name){try{return decodeURIComponent(document.cookie.split('; ').find(x=>x.startsWith(name+'='))?.slice(name.length+1)||'')}catch{return ''}}
 function data(){return {content_ids:[C.CONTENT_ID],content_type:'product',content_name:C.PRODUCT,value:C.PRICE,currency:'INR'}}
 function init(){if(started||!C.PIXEL_ID||choice!=='yes')return;started=true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=true;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',C.PIXEL_ID);window.track('PageView');window.track('ViewContent',data());
 }
 window.track=function(event,custom){if(choice!=='yes'||!C.PIXEL_ID||!started)return;const id=crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2);try{fbq('track',event,custom||{},{eventID:id})}catch{}
  if(C.CAPI_ENABLED){let fbc=cookie('_fbc');const click=new URLSearchParams(location.search).get('fbclid');if(!fbc&&click&&/^[A-Za-z0-9_-]{1,240}$/.test(click))fbc='fb.1.'+Date.now()+'.'+click;
   const payload=JSON.stringify({event_name:event,event_id:id,url:location.origin+location.pathname,consent:true,fbp:cookie('_fbp'),fbc});
   try{fetch('/api/meta-event',{method:'POST',headers:{'Content-Type':'application/json'},body:payload,keepalive:true}).then(r=>{if(!r.ok)console.warn('Server event unavailable:',r.status)}).catch(()=>{})}catch{}
  }return id;
 };
 window.checkoutEvent=()=>window.track('InitiateCheckout',data());
 function set(v){choice=v;try{localStorage.setItem('cc-ad-choice',v)}catch{};if(v==='yes'){if(started){try{fbq('consent','grant')}catch{}}else init()}else if(started){try{fbq('consent','revoke')}catch{}}document.getElementById('ad-choice')?.setAttribute('hidden','');}
 document.addEventListener('DOMContentLoaded',()=>{const p=document.createElement('div');p.id='ad-choice';p.className='ad-choice';p.hidden=true;p.setAttribute('role','region');p.setAttribute('aria-label','Advertising preferences');p.innerHTML='<p>Allow advertising measurement using Meta Pixel and server events? You can change this choice anytime. Checkout works either way. <a href="#privacy">Privacy policy</a></p><div class="actions"><button type="button">Allow</button><button type="button">No thanks</button></div>';document.body.appendChild(p);p.querySelectorAll('button')[0].onclick=()=>set('yes');p.querySelectorAll('button')[1].onclick=()=>set('no');document.getElementById('ad-preferences')?.addEventListener('click',()=>{p.hidden=false});if(C.PIXEL_ID&&!choice)p.hidden=false;init()});
})();
