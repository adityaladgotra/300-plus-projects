window.$=function(s){return document.querySelector(s)};
// Image slots: if your picture is missing, show a dashed placeholder naming the file to add.
window.fixImgs=function(){document.querySelectorAll("img[data-ph]").forEach(function(i){function bad(){var d=document.createElement("div");d.className="ph";d.textContent="Add image: "+i.getAttribute("src");i.replaceWith(d)}
 if(i.complete&&!i.naturalWidth)bad();else i.addEventListener("error",bad)})};
// Carousel that moves one card every `ms`, pauses while touched/hovered/offscreen, loops back to start.
window.autoCarousel=function(el,ms){
 if(!el||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 var paused=false,vis=false,t;
 function hold(){paused=true;clearTimeout(t)}function rel(){clearTimeout(t);t=setTimeout(function(){paused=false},3000)}
 ["pointerdown","mouseenter","focusin"].forEach(function(e){el.addEventListener(e,hold)});
 ["pointerup","pointercancel","mouseleave","focusout"].forEach(function(e){el.addEventListener(e,rel)});
 new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(el);
 setInterval(function(){
  var k=el.children;if(paused||!vis||k.length<2)return;
  var step=k[1].offsetLeft-k[0].offsetLeft,end=el.scrollLeft+el.clientWidth>=el.scrollWidth-6;
  el.scrollTo({left:end?0:el.scrollLeft+step,behavior:"smooth"});
 },ms);
};
// Brand logo: your image if it loads, otherwise a letter badge (never a broken picture).
window.logoEl=function(h){var C=window.CONFIG,w=document.createElement("span");w.className="lg2";
 function mono(){w.textContent="";var m=document.createElement("span");m.className="mono";m.textContent=(C.BRAND||"C").charAt(0).toUpperCase();w.appendChild(m);if(w.onmono)w.onmono()}
 if(!C.LOGO){mono();return w}
 var i=new Image();i.alt="";i.className="lgi";i.style.height=(h||36)+"px";i.onerror=mono;i.src=C.LOGO;w.appendChild(i);return w};
window.brandLink=function(h,dark){var C=window.CONFIG,a=document.createElement("a");a.className="brand"+(dark?" on-dark":"");a.href="index.html";a.setAttribute("aria-label",C.BRAND);
 var n=document.createElement("span");n.className="bname";n.textContent=C.BRAND;if(C.LOGO_HAS_NAME)n.style.display="none";
 var lg=logoEl(h);lg.onmono=function(){n.style.display=""};a.appendChild(lg);a.appendChild(n);return a};
// Browser-tab icon
(function(){var C=window.CONFIG;if(!C)return;var l=document.createElement("link");l.rel="icon";
 var svg="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FFC93C"/><text x="32" y="45" font-size="38" font-family="Arial,sans-serif" font-weight="800" text-anchor="middle" fill="#1B2A49">'+(C.BRAND||"C").charAt(0).toUpperCase()+'</text></svg>');
 if(!C.FAVICON){l.href=svg;document.head.appendChild(l);return}
 var i=new Image();i.onload=function(){l.href=C.FAVICON;document.head.appendChild(l)};i.onerror=function(){l.href=svg;document.head.appendChild(l)};i.src=C.FAVICON})();
