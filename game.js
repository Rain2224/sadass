// ===== game.js: Kalandar Gecesi 3D motoru (Three.js ışık/sis, Web Audio). $ ve veriler data.js / index.html'den gelir =====
// ===== SES (Web Audio, prosedürel) =====
let A,M,NB,RZ,sesA=false;
function sesKur(){if(A)return;A=new(window.AudioContext||window.webkitAudioContext)();M=A.createGain();M.gain.value=0;M.connect(A.destination);NB=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const w=A.createBufferSource();w.buffer=NB;w.loop=true;const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=420;const g=A.createGain();RZ=g;g.gain.value=.12*AY.ruzgar;w.connect(f);f.connect(g);g.connect(M);w.start();const l=A.createOscillator(),lg=A.createGain();l.frequency.value=.12;lg.gain.value=220;l.connect(lg);lg.connect(f.frequency);l.start()}
function ton(fr,v,s,tip='sine',fd){if(!A||!sesA)return;const o=A.createOscillator(),g=A.createGain(),t=A.currentTime;o.type=tip;o.frequency.setValueAtTime(fr,t);if(fd)o.frequency.exponentialRampToValueAtTime(fd,t+s);g.gain.setValueAtTime(v*AY.efekt,t);g.gain.exponentialRampToValueAtTime(.001,t+s);o.connect(g);g.connect(M);o.start();o.stop(t+s)}
function adimSes(){if(!A||!sesA)return;const s=A.createBufferSource();s.buffer=NB;const f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;f.type='highpass';f.frequency.value=2500;g.gain.setValueAtTime(.25*AY.efekt,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);s.connect(f);f.connect(g);g.connect(M);s.start(t,Math.random(),.1)}
const canSes=()=>{ton(880,.25,1.4);ton(1320,.15,1.8)},basSes=()=>ton(90,.7,.7,'sine',40);
$('bss').onclick=()=>{sesKur();sesA=!sesA;M.gain.value=sesA?AY.ses:0;$('bss').textContent=sesA?'Sesi kapat':'Sesi aç';$('bss').setAttribute('aria-pressed',sesA);if(A.state==='suspended')A.resume()};
// ===== OYUN: Kalandar Gecesi =====
const C=$('c');
const EV={x:540,y:30,w:80,h:64},BAS={x:320,y:370};
const EVL=[{x:150,y:60,w:90,h:70},{x:380,y:150,w:100,h:70},{x:100,y:260,w:100,h:60}];
const SK=[{x:255,y:75,w:34,h:26,ad:"Odunluk"},{x:495,y:265,w:44,h:30,ad:"Samanlık"},{x:300,y:300,w:30,h:30,ad:"Sandık köşesi"},{x:50,y:140,w:34,h:34,ad:"Taş çeşme"}];
const CAM=[[40,50],[600,210],[560,360],[30,340],[330,210],[470,110]];
const cr=(a,b,r=8)=>a.x+r>b.x&&a.x-r<b.x+b.w&&a.y+r>b.y&&a.y-r<b.y+b.h;
let ZR={r:150,v:1},zn='Gezgin',st,tus={},son=0,zm=0,ak=0;
function mk(r){return{x:r[0][0],y:r[0][1],r,i:0,d:'ara',a:0}}
function yeni(){st={zor:zn,t0:Date.now(),p:{x:BAS.x,y:BAS.y,gz:false},faz:'hazir',say:5,kara:false,g:0,ip:0,bu:0,gez:new Set(),def:[],dur:false,mer:0,iz:[],ek:0,
 npc:[mk([[60,60],[320,50],[320,200],[60,200]]),mk([[580,330],[400,330],[400,270],[590,200]])]}}
function gor(n){const dx=st.p.x-n.x,dy=st.p.y-n.y,d=Math.hypot(dx,dy);const df=Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-n.a),Math.cos(Math.atan2(dy,dx)-n.a)));
 if(d>(st.p.gz?30:ZR.r)||(d>32&&df>.65))return false;for(let t=0;t<1;t+=.05)if(EVL.some(w=>cr({x:n.x+dx*t,y:n.y+dy*t},w,0)))return false;return true}
function guncelle(dt){if(st.dur||!$('bs').hidden||!$('dl2').hidden||!$('df').hidden)return;
 if(st.faz==='hazir'){st.say-=dt;if(st.say<=0)st.faz='ara'}
 const h=(tus.right||tus.d||tus.ArrowRight?1:0)-(tus.left||tus.a||tus.ArrowLeft?1:0),v=(tus.down||tus.s||tus.ArrowDown?1:0)-(tus.up||tus.w||tus.ArrowUp?1:0);
 if((h||v)&&!st.p.gz){const l=Math.hypot(h,v),nx={x:st.p.x+h/l*115*dt,y:st.p.y};if(!EVL.some(w=>cr(nx,w))&&nx.x>8&&nx.x<632)st.p.x=nx.x;const ny={x:st.p.x,y:st.p.y+v/l*115*dt};if(!EVL.some(w=>cr(ny,w))&&ny.y>8&&ny.y<392)st.p.y=ny.y;
  st.ek+=dt;if(st.ek>.32){st.ek=0;adimSes();st.iz.push({x:st.p.x,y:st.p.y+6,t:6});if(st.iz.length>40)st.iz.shift()}}
 st.iz.forEach(z=>z.t-=dt);
 if(st.faz==='ara'){st.mer=Math.max(0,st.mer-dt);st.npc.forEach(n=>{
  if(gor(n)&&st.mer<=0)n.d='yaklas';else if(n.d==='yaklas')n.d='ara';
  let hx,hy,sp=52*ZR.v;if(n.d==='yaklas'){hx=st.p.x;hy=st.p.y;sp=72*ZR.v}else{const r=n.r[n.i];hx=r[0];hy=r[1];if(Math.hypot(hx-n.x,hy-n.y)<6)n.i=(n.i+1)%n.r.length}
  const a=Math.atan2(hy-n.y,hx-n.x);n.a=a;const nx=n.x+Math.cos(a)*sp*dt,ny=n.y+Math.sin(a)*sp*dt;if(!EVL.some(w=>cr({x:nx,y:ny},w,6))){n.x=nx;n.y=ny}else n.i=(n.i+1)%n.r.length;
  if(!st.p.gz&&st.mer<=0&&Math.hypot(n.x-st.p.x,n.y-st.p.y)<16)yak()});
  if(cr(st.p,EV,0))bit()}}
function yak(){const q=SORULAR[st.bu%SORULAR.length];st.bu++;basSes();$('dl2').hidden=false;$('ds').innerHTML=`<h2>Karakoncolos</h2><p>“${q.s}”</p>`;$('do').innerHTML='';
 q.o.forEach(o=>{const b=document.createElement('button');b.className='btn';b.textContent=o.t;b.onclick=()=>{if(o.kara)st.kara=true;st.g+=o.g||0;if(o.ip){st.ip++;st.def.push({s:q.s,n:o.c,k:o.k});canSes()}
  $('ds').innerHTML+=`<p><i>${o.c}</i></p><small>Kurgu diyalog${o.k?' · Kaynak: '+o.k:''}</small>`;$('do').innerHTML='<button class="btn" id="dv">Devam et</button>';$('dv').onclick=()=>{$('dl2').hidden=true;st.p={x:BAS.x,y:BAS.y,gz:false};st.mer=3;st.npc.forEach(n=>{n.x=n.r[0][0];n.y=n.r[0][1];n.d='ara'})};$('dv').focus()};$('do').appendChild(b)});$('do').firstChild.focus()}
function bit(z){let s;if(!z&&st.ip>=4)s=["Efsanenin İzini Süren","Yeterli ipucu topladın ve Kalandar evine ulaştın."];else if(!z&&st.g>=3)s=["Köyün Rehberi","Rehberin güvenini kazandın."];else if(st.gez.size>=3)s=["Meraklı Gezgin","Birçok yeri keşfettin."];else s=["Yeni Bir Gece","Turu ipuçlarını tamamlamadan bitirdin. Tekrar dene!"];
 const dk=Math.max(1,Math.round((Date.now()-st.t0)/1000)),L=st.def.map(d=>`<li>${d.n} <small>(${d.k||'kurgu'})</small></li>`).join('')||'<li>Henüz ipucu toplanmadı.</li>';
 st.dur=true;$('dl2').hidden=false;$('ds').innerHTML=`<h2>Kalandar Gecesi Raporu</h2><h3>${s[0]}</h3><p>${s[1]}</p><p><small>Zorluk: ${st.zor} · Süre: ${dk} sn · Karşılaşma: ${st.bu} · İpucu: ${st.ip} · Güven: ${st.g}/∞ · Gezilen yer: ${st.gez.size}/4 · “Kara” motifi: ${st.kara?'tanıdın':'henüz değil'}</small></p><p><b>Öğrendiklerin</b></p><ul>${L}</ul><p><small>Soru ve yanıtlar oyun için yazılmış kurgudur; olgular kaynak kodlarına dayanır (müzedeki Kaynakça).</small></p>`;
 $('do').innerHTML='<button class="btn" id="tk">Tekrar oyna</button><a class="btn" href="#efsane" id="mz">Müzeye dön</a>';$('tk').onclick=$('mz').onclick=()=>{yeni();$('dl2').hidden=true};$('tk').focus()}
function etk(){if(st.p.gz){st.p.gz=false;return}const s=SK.find(z=>cr(st.p,{x:z.x-14,y:z.y-14,w:z.w+28,h:z.h+28},0));if(s){st.p.gz=true;st.gez.add(s.ad)}}
function hud(){$('hi').textContent=st.ip;$('hg').textContent=st.g;$('hd').textContent=st.faz==='hazir'?`Saklan! ${Math.ceil(st.say)} sn`:st.p.gz?'Saklandın':'Arayıcılar dolaşıyor'}
let gor3=true;try{new IntersectionObserver(e=>gor3=e[0].isIntersecting).observe($('oyun'))}catch(e){}
function dongu(t){const dt=Math.min(.05,(t-son)/1000||0);son=t;if(!gor3){requestAnimationFrame(dongu);return}guncelle(dt);hud();R3(t);requestAnimationFrame(dongu)}
const gk=e=>e.key.length>1?e.key:e.key.toLowerCase(),oynuyor=()=>$('bs').hidden;
addEventListener('keydown',e=>{if(!oynuyor())return;if(e.key==='Escape')du();else if(e.key.toLowerCase()==='e')etk();else{tus[gk(e)]=1;if(e.key.startsWith('Arrow'))e.preventDefault()}});addEventListener('keyup',e=>delete tus[gk(e)]);
document.querySelectorAll('#pad [data-k]').forEach(b=>{const k=b.dataset.k;b.onpointerdown=()=>tus[k]=1;b.onpointerup=b.onpointerleave=()=>delete tus[k]});
function du(){if(!$('dl2').hidden)return;st.dur=!st.dur;$('bdu').textContent=st.dur?'Devam':'Duraklat'}
$('et').onclick=etk;$('bdu').onclick=du;$('bbt').onclick=()=>{if(oynuyor()&&$('dl2').hidden)bit(true)};
$('bdf').onclick=()=>{$('dfl').innerHTML=st.def.length?st.def.map(d=>`<p class="kay"><b>${d.s}</b><br>${d.n}<br><small>${d.k||''}</small></p>`).join(''):'<p>Henüz ipucu yok. Karakoncolos’un sorularını cevapla.</p>';$('df').hidden=false;$('dfk').focus()};$('dfk').onclick=()=>$('df').hidden=true;
const ZOR={'Çırak':{r:110,v:.85},'Gezgin':{r:150,v:1},'Efsane Avcısı':{r:195,v:1.2}};
document.querySelectorAll('[data-z]').forEach(b=>{b.disabled=false;b.onclick=()=>{zn=b.dataset.z;ZR=ZOR[zn];$('bs').hidden=true;yeni()}});
yeni();requestAnimationFrame(dongu);

// ===== 3D SAHNE (Three.js r128): oyun mantığı 2D koordinatlarda kalır, burada sadece çizilir =====
const W3=(x,y)=>[(x-320)/10,(y-200)/10]; // oyun (x,y) -> dünya (x,z)
let R3=()=>{};
if(typeof THREE==='undefined'){$('bs').querySelector('.kutu').insertAdjacentHTML('afterbegin','<p class="kay">3D görüntü için internet bağlantısı gerekir (Three.js).</p>')}
else{
const T=THREE,ren=new T.WebGLRenderer({canvas:C,antialias:true});window.kaliteUygula=()=>{ren.setPixelRatio(AY.kalite==="yüksek"?Math.min(devicePixelRatio,2):1);ren.setSize(960,600,false)};kaliteUygula();
const sc=new T.Scene();sc.background=new T.Color(0x070b14);sc.fog=new T.FogExp2(0x070b14,.042);
const cam=new T.PerspectiveCamera(48,1.6,.1,100);cam.position.set(0,13,11);
const amb=new T.AmbientLight(0x2a3a5c,.6);sc.add(amb);const ay=new T.DirectionalLight(0x8fa8d8,.4);ay.position.set(-10,20,5);sc.add(ay);
window.temaUygula=()=>{const n=AY.tema==='gece',c=n?0x070b14:0x1a2f55;sc.background.set(c);sc.fog.color.set(c);sc.fog.density=n?.042:.026;amb.color.set(n?0x2a3a5c:0x7c93c4);amb.intensity=n?.6:1;ay.intensity=n?.4:.85};temaUygula();
const M=(c,e)=>new T.MeshStandardMaterial({color:c,roughness:.9,emissive:e||0});
const add=(m,x,y,z)=>{m.position.set(x,y,z);sc.add(m);return m};
add(new T.Mesh(new T.PlaneGeometry(110,90),M(0xcfd9e6)),0,0,0).rotation.x=-Math.PI/2;
function ev3(w,k){const [cx,cz]=W3(w.x+w.w/2,w.y+w.h/2),a=w.w/10,b=w.h/10,h=k?3.6:3;
 add(new T.Mesh(new T.BoxGeometry(a,h,b),M(0x4a3524)),cx,h/2,cz);
 add(new T.Mesh(new T.ConeGeometry(Math.max(a,b)*.8,2.6,4),M(0xe9f0f8)),cx,h+1.3,cz).rotation.y=Math.PI/4;
 [-1,1].forEach(s=>add(new T.Mesh(new T.BoxGeometry(1,1,.1),M(0x222,k?0xffc060:0x7a5a28)),cx+s*a*.25,h*.6,cz+b/2+.05));
 if(k){const l=new T.PointLight(0xffb050,1.6,18);l.position.set(cx,3,cz+3);sc.add(l)}}
EVL.forEach(w=>ev3(w,0));ev3(EV,1);
SK.forEach(z=>{const [x,zz]=W3(z.x+z.w/2,z.y+z.h/2),g=new T.Group();
 if(z.ad==='Odunluk'){for(let i=0;i<3;i++){const l=new T.Mesh(new T.CylinderGeometry(.35,.35,3,8),M(0x6b4a2a));l.rotation.z=Math.PI/2;l.position.set(0,.4+i*.55,(i-1)*.15);g.add(l)}}
 else if(z.ad==='Samanlık'){g.add(new T.Mesh(new T.SphereGeometry(2,14,8,0,6.283,0,1.57),M(0xb99a4a)))}
 else if(z.ad==='Taş çeşme'){const a=new T.Mesh(new T.CylinderGeometry(1.5,1.7,.9,14),M(0x7d8590));a.position.y=.45;const b=new T.Mesh(new T.CylinderGeometry(1.1,1.1,.1,14),M(0x3f6a8a,0x0a1a2a));b.position.y=.9;g.add(a,b)}
 else{const a=new T.Mesh(new T.BoxGeometry(2.2,1.4,2.2),M(0x5a4128));a.position.y=.7;g.add(a)}
 add(g,x,0,zz)});
CAM.forEach(([x,y])=>{const [px,pz]=W3(x,y);for(let i=0;i<3;i++)add(new T.Mesh(new T.ConeGeometry(1.6-i*.35,2.2,8),M(i?0x14281f:0x0f2018)),px,1.8+i*1.2,pz)});
const oy=new T.Group(),gv=new T.Mesh(new T.CylinderGeometry(.35,.5,1.3,10),M(0xd8d2c4)),bs=new T.Mesh(new T.SphereGeometry(.32,10,8),M(0xe8cfae));gv.position.y=.65;bs.position.y=1.5;
[gv,bs].forEach(m=>m.material.transparent=true);
const fe=new T.Mesh(new T.SphereGeometry(.15,8,6),new T.MeshBasicMaterial({color:0xffc060})),fl=new T.PointLight(0xffb060,1.9,22);fe.position.set(.55,.9,.2);fl.position.set(.55,1.2,.2);const kep=new T.Mesh(new T.ConeGeometry(.3,.45,10),M(0x7a2a2a)),sk=new T.Mesh(new T.TorusGeometry(.33,.08,6,12),M(0xb03030));kep.position.y=1.9;sk.position.y=1.25;sk.rotation.x=Math.PI/2;oy.add(gv,bs,kep,sk,fe,fl);sc.add(oy);
const NP=[0,1].map(()=>{const g=new T.Group(),b=new T.Mesh(new T.ConeGeometry(.6,1.7,10),M(0x2b2236)),h=new T.Mesh(new T.SphereGeometry(.3,10,8),M(0x1a1420)),l=new T.PointLight(0xff9a50,1,9);b.position.y=.85;h.position.y=1.8;l.position.set(.6,1,0);const kp=new T.Mesh(new T.ConeGeometry(.34,.6,10),M(0x1a1420));kp.position.y=2.0;g.add(b,h,kp,l);sc.add(g);
 const v=new T.Mesh(new T.CircleGeometry(1,16,-.65,1.3),new T.MeshBasicMaterial({color:0xff8a3d,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide,fog:false}));v.userData.r=0;v.position.y=.06;sc.add(v);return{g,v}});
const FP=[];for(let i=0;i<40;i++){const f=new T.Mesh(new T.CircleGeometry(.2,8).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x0a1220,transparent:true,opacity:.5}));f.position.y=.03;sc.add(f);FP.push(f)}
const KP=new Float32Array(900);for(let i=0;i<300;i++){KP[i*3]=(Math.random()-.5)*50;KP[i*3+1]=Math.random()*14;KP[i*3+2]=(Math.random()-.5)*40}
const kar=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(KP,3)),new T.PointsMaterial({color:0xffffff,size:.14,transparent:true,opacity:.85}));sc.add(kar);
R3=t=>{const [px,pz]=W3(st.p.x,st.p.y);oy.position.set(px,0,pz);gv.material.opacity=bs.material.opacity=st.p.gz?.3:1;fl.intensity=1.9+Math.sin(t*.011)*.25+Math.sin(t*.037)*.15;
 st.npc.forEach((n,i)=>{const o=NP[i],[x,z]=W3(n.x,n.y);o.g.position.set(x,0,z);o.g.rotation.y=-n.a;o.v.position.set(x,.06,z);o.v.rotation.y=-n.a;
  if(o.v.userData.r!==ZR.r){o.v.geometry.dispose();o.v.geometry=new T.CircleGeometry(ZR.r/10,16,-.65,1.3).rotateX(-Math.PI/2);o.v.userData.r=ZR.r}o.v.material.opacity=n.d==='yaklas'?.45:.25});
 FP.forEach((f,i)=>{const z=st.iz[i];if(z&&z.t>0){const [x,y]=W3(z.x,z.y);f.position.x=x;f.position.z=y;f.visible=true;f.material.opacity=z.t/12}else f.visible=false});
 cam.position.x+=(px-cam.position.x)*.1;cam.position.z+=(pz+11-cam.position.z)*.1;cam.position.y=13;cam.lookAt(px,0,pz-1);
 const p=kar.geometry.attributes.position;for(let i=0;i<300;i++){let y=p.getY(i)-.04;if(y<0)y=14;p.setY(i,y);p.setX(i,p.getX(i)+Math.sin(t*.001+i)*.005)}p.needsUpdate=true;kar.position.set(px,0,pz);
 ren.render(sc,cam)}}

const yk=$('yukle');if(yk)yk.remove();
