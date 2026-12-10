// Loading screen (landing page only). Shows your logo, hides itself as soon as the page is ready (max ~3s). Turn off: PRELOADER:false in config.js
(function(){
 var C=window.CONFIG||{};if(C.PRELOADER===false)return;
 var st=document.createElement("style");
 st.textContent="#pre{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:#FFC93C radial-gradient(circle at 50% 38%,#ffe08a,#FFC93C 70%);transition:opacity .45s ease,transform .45s ease}"+
 "#pre.out{opacity:0;transform:scale(1.04);pointer-events:none}"+
 "#pre .pl{display:flex;flex-direction:column;align-items:center;gap:16px;padding:20px;text-align:center}"+
 "#pre .pw{position:relative;width:112px;height:112px;display:grid;place-items:center}"+
 "#pre .rg{position:absolute;inset:0;border-radius:50%;border:5px dashed #1B2A49;animation:plspin 6s linear infinite}"+
 "#pre .rg.rg2{inset:12px;border:4px solid #FF6A3D;border-right-color:transparent;border-bottom-color:transparent;animation:plspin 1.1s linear infinite reverse}"+
 "#pre .pm{width:84px;height:84px;border-radius:50%;overflow:hidden;background:#fff;border:3px solid #fff;box-shadow:0 6px 18px #1b2a4940;display:grid;place-items:center;animation:plpop 1.6s ease-in-out infinite}"+
 "#pre .pm img{width:100%;height:100%;border-radius:50%;display:block;object-fit:cover}"+
 "#pre .mono{width:100%;height:100%;border-radius:50%;background:#FFC93C;border:0;display:grid;place-items:center;font:800 2rem 'Baloo 2',system-ui,sans-serif;color:#1B2A49}"+
 "#pre .pn{font:800 1.35rem 'Baloo 2',system-ui,sans-serif;color:#1B2A49;letter-spacing:.02em}"+
 "#pre .pn small{display:block;font:700 13px Nunito,system-ui,sans-serif;opacity:.75;letter-spacing:.04em;margin-top:2px}"+
 "#pre .pbar{width:150px;height:8px;border-radius:9px;background:#1b2a4926;overflow:hidden}#pre .pbar i{display:block;height:100%;width:40%;border-radius:9px;background:#1B2A49;animation:plbar 1.2s ease-in-out infinite}"+
 "@keyframes plspin{to{transform:rotate(360deg)}}@keyframes plpop{50%{transform:scale(1.1)}}@keyframes plbar{0%{transform:translateX(-110%)}100%{transform:translateX(380%)}}"+
 "@media(prefers-reduced-motion:reduce){#pre *{animation:none!important}}";
 document.head.appendChild(st);
 var o=document.createElement("div");o.id="pre";o.setAttribute("aria-hidden","true");
 o.innerHTML='<div class="pl"><div class="pw"><span class="rg"></span><span class="rg rg2"></span><div class="pm"></div></div><b class="pn"></b><div class="pbar"><i></i></div></div>';
 var nm=o.querySelector(".pn");nm.appendChild(document.createTextNode(C.BRAND||""));var sm=document.createElement("small");sm.textContent="Getting things ready…";nm.appendChild(sm);
 var pm=o.querySelector(".pm");
 function mono(){pm.textContent="";var m=document.createElement("span");m.className="mono";m.textContent=(C.BRAND||"C").charAt(0).toUpperCase();pm.appendChild(m)}
 if(C.LOGO){var i=new Image();i.alt="";i.onerror=mono;i.src=C.LOGO;pm.appendChild(i)}else mono();
 document.body.insertBefore(o,document.body.firstChild);
 var t0=Date.now(),gone=false;
 function hide(){if(gone)return;gone=true;o.classList.add("out");setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o)},600)}
 addEventListener("load",function(){setTimeout(hide,Math.max(0,350-(Date.now()-t0)))});
 setTimeout(hide,2000);
})();
