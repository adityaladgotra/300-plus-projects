// Interactive 3D rover (our own model, built from simple shapes). three.js loads only when the section is near the screen.
(function(){
var sec=document.getElementById("lab3d");if(!sec)return;var started=false;
function load(){if(started)return;started=true;var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";s.onload=init;
 s.onerror=function(){document.getElementById("ht").textContent="3D viewer could not load. Check your connection and refresh."};document.head.appendChild(s)}
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:"500px"}).observe(sec);

function init(){
var $=function(s){return document.querySelector(s)},clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
var cv=$("#cv"),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));
var S=new THREE.Scene(),Cm=new THREE.PerspectiveCamera(35,1,1,300);
S.add(new THREE.HemisphereLight(0xffffff,0xb7c7e6,1));var dl=new THREE.DirectionalLight(0xffffff,.75);dl.position.set(20,30,15);S.add(dl);
var G=new THREE.Group();S.add(G);
var fl=new THREE.Mesh(new THREE.CircleGeometry(15,48),new THREE.MeshBasicMaterial({color:0x1b2a49,transparent:true,opacity:.09}));fl.rotation.x=-Math.PI/2;fl.position.y=.9;S.add(fl);

var P={
 chassis:{n:"Reinforced chassis",q:"2 panels",s:"18 × 12 cm per panel",m:"Corrugated card",lv:[1,4]},
 wheels:{n:"Grip wheels",q:"4 wheels",s:"6 cm across, 1.6 cm wide",m:"Jar lids with rubber-band tyres",lv:[1,4]},
 fix:{n:"Fixings",q:"4 spacers + 8 screws",s:"4.5 cm spacers",m:"Plastic and steel",lv:[1,4]},
 axles:{n:"Axle rods",q:"2 rods",s:"16 cm each",m:"Wooden dowel",lv:[2,2]},
 motors:{n:"Geared motors",q:"4 motor units",s:"2.4 × 3.2 cm each",m:"DC motor with plastic gearbox",lv:[3,4]},
 holder:{n:"Battery holder",q:"1 holder",s:"6 × 9 cm",m:"ABS plastic",lv:[3,4]},
 batt:{n:"AA batteries",q:"4 AA cells",s:"5 cm each",m:"Alkaline",lv:[3,4]},
 leads:{n:"Connector leads",q:"8 leads",s:"10 cm each",m:"Copper wire, PVC coated",lv:[3,4]},
 board:{n:"Control board",q:"1 board",s:"6 × 8 cm",m:"Fibreglass circuit board",lv:[4,4]},
 sensor:{n:"Distance sensor",q:"1 module + bracket",s:"4.5 × 2 cm",m:"Ultrasonic module",lv:[4,4]}
};
var LV=[{n:"CAP ROLLER · C1",d:"Level 01 · Beginner build"},{n:"DOWEL CRUISER · D2",d:"Level 02 · Easy build"},{n:"MOTOR CART · M3",d:"Level 03 · Intermediate build"},{n:"MAKER ROVER · R1",d:"Level 04 · Advanced build"}];
var meshes=[];
function add(part,geo,color,x,y,z,ex,rot,op){var mat=new THREE.MeshStandardMaterial({color:color,roughness:.7,metalness:.05,transparent:!!op,opacity:op||1});var m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(rot)m.rotation.set(rot[0],rot[1],rot[2]);m.userData={p:part,b:new THREE.Vector3(x,y,z),e:new THREE.Vector3(ex[0],ex[1],ex[2])};G.add(m);meshes.push(m)}
var B=function(w,h,d){return new THREE.BoxGeometry(w,h,d)},Y=function(r,h,s){return new THREE.CylinderGeometry(r,r,h,s||20)},RZ=[0,0,Math.PI/2],RX=[Math.PI/2,0,0];
add("chassis",B(12,.5,18),0xC9A26B,0,2.5,0,[0,-6,0]);add("chassis",B(12,.5,18),0xD8B67F,0,7.5,0,[0,10,0],null,.6);
[-1,1].forEach(function(sx){[-1,1].forEach(function(sz){
 add("fix",Y(.45,4.75,12),0xBFC5CF,sx*4.8,5,sz*7.5,[sx*3,0,sz*3]);
 add("fix",Y(.5,.3,10),0x8A93A3,sx*4.8,7.9,sz*7.5,[sx*3,13,sz*3]);add("fix",Y(.5,.3,10),0x8A93A3,sx*4.8,2.1,sz*7.5,[sx*3,-9,sz*3]);
 add("wheels",Y(3,1.6,28),0x2B2B2B,sx*7.4,3.95,sz*5.5,[sx*9,0,0],RZ);add("wheels",Y(2.2,.2,24),0xE8503A,sx*8.25,3.95,sz*5.5,[sx*11,0,0],RZ);
 add("axles",Y(.25,16.6,10),0x8B6B3E,0,3.95,sz*5.5,[0,-4,sz*2],RZ);
 add("motors",Y(1.2,3.2,18),0xF2C230,sx*4.6,3.95,sz*5.5,[sx*5,-3,0],RZ);add("motors",Y(.3,1.2,10),0xAAB0BA,sx*6.5,3.95,sz*5.5,[sx*6,-3,0],RZ)})});
add("holder",B(6,1.3,9),0x2B2F3A,0,3.4,-1,[0,1,-4]);
for(var i=0;i<4;i++){var x=-2.4+i*1.6;add("batt",Y(.7,5,16),0x3A7BD5,x,4.75,-1,[x*.6,4,0],RX)}
var lc=[0xE23B3B,0x222222,0xF2C230,0x2EC4A6];for(var j=0;j<8;j++)add("leads",B(.18,.18,5),lc[j%4],-3.5+j,6.3,2.5,[0,6,3]);
add("board",B(6,.4,8),0x1F9D55,0,8.15,3.5,[0,14,3]);add("board",B(1.8,.4,1.8),0x222222,0,8.55,3.5,[0,14.5,3]);
add("sensor",B(6,1.2,.5),0x2B2F3A,0,8.3,-9.3,[0,10,-6]);[-1.7,1.7].forEach(function(ex){add("sensor",Y(1.05,.8,24),0xC9CED6,ex,8.3,-9.9,[0,10,-6],RX)});

var lvl=3,selId="chassis",t=0,anim=null,yaw=.7,pitch=.5,zf=1,dist=70,auto=!matchMedia("(prefers-reduced-motion: reduce)").matches;
function setEx(v){t=v;meshes.forEach(function(m){m.position.copy(m.userData.b).addScaledVector(m.userData.e,v)});$("#sl").value=Math.round(v*100);$("#pc").textContent=Math.round(v*100)+"%";$("#ex").textContent=(v>.5?"◇ Reassemble · 5s":"◇ Disassemble · 5s")}
function dims(){setEx(0);G.updateMatrixWorld(true);var b=new THREE.Box3();meshes.forEach(function(m){if(m.visible)b.expandByObject(m)});var s=new THREE.Vector3();b.getSize(s);$("#dm").textContent="↔ ≈ "+s.x.toFixed(1)+" cm   ↕ ≈ "+s.z.toFixed(1)+" cm"}
function sel(id){selId=id;var p=P[id];$("#info").innerHTML="<h4>"+p.n+"</h4><dl><dt>Quantity</dt><dd>"+p.q+"</dd><dt>Size</dt><dd>"+p.s+"</dd><dt>Material</dt><dd>"+p.m+"</dd></dl>";
 meshes.forEach(function(m){m.material.emissive.setHex(m.userData.p===id?0x664400:0)});
 document.querySelectorAll(".pc").forEach(function(b){b.classList.toggle("on",b.dataset.id===id)})}
function setLevel(i){lvl=i;var n=i+1;meshes.forEach(function(m){var r=P[m.userData.p].lv;m.visible=r[0]<=n&&n<=r[1]});
 $("#mn").textContent=LV[i].n;$("#ml").textContent=LV[i].d+" · Tap any part";
 document.querySelectorAll("#lv button").forEach(function(b,k){b.classList.toggle("on",k===i)});
 $("#pl").innerHTML=Object.keys(P).filter(function(k){return P[k].lv[0]<=n&&n<=P[k].lv[1]}).map(function(k){return '<button class="pc" data-id="'+k+'">'+P[k].n+"<small>"+P[k].q+"</small></button>"}).join("");
 document.querySelectorAll(".pc").forEach(function(b){b.onclick=function(){sel(b.dataset.id)}});
 anim=null;dims();if(!P[selId]||P[selId].lv[0]>n||n>P[selId].lv[1])selId="chassis";sel(selId)}
document.querySelectorAll("#lv button").forEach(function(b,k){b.onclick=function(){setLevel(k)}});
$("#zi").onclick=function(){zf=clamp(zf*.85,.45,1.6)};$("#zo").onclick=function(){zf=clamp(zf*1.18,.45,1.6)};
$("#zr").onclick=function(){yaw=.7;pitch=.5;zf=1;anim=null;setEx(0)};
$("#sl").oninput=function(){anim=null;setEx(this.value/100)};
$("#ex").onclick=function(){anim={from:t,to:t>.5?0:1,t0:performance.now()}};

var ray=new THREE.Raycaster(),v2=new THREE.Vector2(),ptr={},moved=0;
function pick(x,y){var r=cv.getBoundingClientRect();v2.set((x-r.left)/r.width*2-1,-((y-r.top)/r.height)*2+1);ray.setFromCamera(v2,Cm);var h=ray.intersectObjects(meshes.filter(function(m){return m.visible}))[0];if(h)sel(h.object.userData.p)}
cv.addEventListener("pointerdown",function(e){cv.setPointerCapture(e.pointerId);ptr[e.pointerId]=[e.clientX,e.clientY];moved=0;auto=false});
cv.addEventListener("pointermove",function(e){var p=ptr[e.pointerId];if(!p)return;var ids=Object.keys(ptr);
 if(ids.length===2){var o=ptr[ids.find(function(k){return k!=e.pointerId})];zf=clamp(zf*Math.hypot(p[0]-o[0],p[1]-o[1])/Math.hypot(e.clientX-o[0],e.clientY-o[1]),.45,1.6);moved=99}
 else{yaw-=(e.clientX-p[0])*.01;pitch=clamp(pitch+(e.clientY-p[1])*.008,.1,1.4);moved+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1])}
 p[0]=e.clientX;p[1]=e.clientY});
function up(e){if(ptr[e.pointerId]&&moved<6&&e.type==="pointerup"&&Object.keys(ptr).length===1)pick(e.clientX,e.clientY);delete ptr[e.pointerId]}
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
cv.addEventListener("wheel",function(e){if(e.ctrlKey||e.shiftKey){e.preventDefault();zf=clamp(zf*(1+e.deltaY*.002),.45,1.6)}},{passive:false});

var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
function size(){var r=cv.parentElement.getBoundingClientRect();if(!r.width)return;R.setSize(r.width,r.height,false);Cm.aspect=r.width/r.height;Cm.updateProjectionMatrix()}
addEventListener("resize",size);size();
function loop(now){requestAnimationFrame(loop);if(!vis)return;
 if(anim){var k=clamp((now-anim.t0)/5000,0,1),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;setEx(anim.from+(anim.to-anim.from)*e);if(k>=1)anim=null}
 if(auto)yaw+=.004;
 var vf=35*Math.PI/180,hf=2*Math.atan(Math.tan(vf/2)*Cm.aspect),sm=Math.sin(Math.min(vf,hf)/2),ty=4.5+3*t;
 dist+=((13+9*t)*1.12/sm*zf-dist)*.15; // always fits the whole model, even exploded, on tall or wide screens

 Cm.position.set(dist*Math.cos(pitch)*Math.sin(yaw),dist*Math.sin(pitch)+ty,dist*Math.cos(pitch)*Math.cos(yaw));Cm.lookAt(0,ty,0);R.render(S,Cm)}
setLevel(3);$("#ht").textContent="Drag to rotate · Pinch to zoom · Tap a part";requestAnimationFrame(loop);
}})();
