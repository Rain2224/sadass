// ===== model3d.js: 3D modeller. Önce assets/models/<ad>.glb aranır (kaliteli model koyarsanız o görünür); yoksa kodla üretilen model kullanılır. =====
function model3d(cv,kind){
 if(typeof THREE==='undefined'){const p=document.createElement('p');p.className='kay';p.textContent='3D model için internet bağlantısı gerekir (Three.js).';cv.replaceWith(p);return}
 const T=THREE,W=cv.clientWidth||320,H=280,r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(W,H,false);r.shadowMap.enabled=true;r.outputEncoding=T.sRGBEncoding;
 const s=new T.Scene(),c=new T.PerspectiveCamera(38,W/H,.1,50);c.position.set(0,2.2,8.2);c.lookAt(0,1.3,0);
 s.add(new T.HemisphereLight(0x9fb4e0,0x2a2218,.8));const d=new T.DirectionalLight(0xffe2b8,1.2);d.position.set(3,6,4);d.castShadow=true;d.shadow.mapSize.set(512,512);s.add(d);const rim=new T.DirectionalLight(0x6f8fd0,.7);rim.position.set(-4,3,-4);s.add(rim);
 const m=(col,e,rg)=>new T.MeshStandardMaterial({color:col,roughness:rg==null?.75:rg,emissive:e||0}),G=new T.Group(),an=[];
 const a=(geo,mat,x,y,z,rx,ry,rz)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);if(rx)o.rotation.set(rx,ry||0,rz||0);o.castShadow=o.receiveShadow=true;G.add(o);return o};
 const zem=new T.Mesh(new T.CircleGeometry(2.6,40),m(0xd6dfec,0,.95));zem.rotation.x=-Math.PI/2;zem.receiveShadow=true;s.add(zem);
 if(kind==='tarak'){const w=[0x8a6a3a,0x7d5f33,0x946f3f];a(new T.CylinderGeometry(.28,.28,3.4,16),m(w[0]),0,2.2,0,0,0,Math.PI/2);a(new T.BoxGeometry(3.4,.35,.5),m(w[1]),0,1.9,0);
  for(let i=0;i<13;i++)a(new T.CylinderGeometry(.045,.07,1.5-Math.abs(i-6)*.03,8),m(w[i%3]),-1.55+i*.26,1.05,0);
  for(let i=0;i<3;i++)a(new T.TorusGeometry(.12,.025,8,16),m(0xc6a875,0,.4),-.8+i*.8,2.12,.26)}
 else if(kind==='fener'){const k=m(0x2a2a2a,0,.5),cam=new T.MeshStandardMaterial({color:0xffcc70,emissive:0xff9a30,emissiveIntensity:1,transparent:true,opacity:.8});
  a(new T.LatheGeometry([[.0,0],[.75,0],[.8,.12],[.6,.2],[.0,.2]].map(p=>new T.Vector2(p[0],p[1])),20),k,0,0,0);
  a(new T.LatheGeometry([[.5,.2],[.62,.9],[.58,1.5],[.5,1.7]].map(p=>new T.Vector2(p[0],p[1])),20),cam,0,0,0);
  for(let i=0;i<6;i++){const q=i/6*6.283;a(new T.CylinderGeometry(.03,.03,1.6,6),k,Math.cos(q)*.58,.95,Math.sin(q)*.58)}
  a(new T.ConeGeometry(.85,.6,20),k,0,2.05,0);a(new T.TorusGeometry(.5,.04,8,20,Math.PI),k,0,2.35,0);
  const fl=a(new T.ConeGeometry(.17,.55,10),new T.MeshBasicMaterial({color:0xffe090}),0,.65,0),li=new T.PointLight(0xffa040,2,10);li.position.set(0,1,0);G.add(li);an.push(t=>{const f=1+Math.sin(t*14)*.08+Math.sin(t*5)*.06;fl.scale.set(1,f,1);li.intensity=2*f})}
 else if(kind==='ev'){for(let i=0;i<8;i++)a(new T.BoxGeometry(3.1,.23,2.3),m(i%2?0x4a3524:0x5a4230),0,.12+i*.23,0);
  const t=a(new T.ConeGeometry(2.6,1.5,4),m(0xeef3fa,0,.9),0,2.6,0);t.rotation.y=Math.PI/4;a(new T.BoxGeometry(.35,.9,.35),m(0x555555),.9,2.9,-.3);
  [-.85,.85].forEach(x=>{a(new T.BoxGeometry(.7,.7,.1),m(0x2a1a0e),x,1.1,1.17);a(new T.BoxGeometry(.56,.56,.1),m(0x222,0xffc060),x,1.1,1.2)});a(new T.BoxGeometry(.6,1.1,.1),m(0x2a1a0e),0,.55,1.17);
  [[-1.4,.1,1.2],[1.5,.1,.9]].forEach(p=>{const q=a(new T.SphereGeometry(.5,12,8),m(0xeef3fa,0,.95),p[0],p[1],p[2]);q.scale.y=.4})}
 else{ // Karakoncolos kılığı (K8, K9): post, çan, is/kara yüz, dağınık saç, değnek
  const f=[0x4a3520,0x5a4128,0x3a2a18];for(let i=0;i<6;i++)a(new T.ConeGeometry(.95-i*.1,.75,10),m(f[i%3],0,1),0,.45+i*.38,0).scale.set(1,1,1);
  [-1,1].forEach(x=>{a(new T.CylinderGeometry(.12,.1,1.1,8),m(0x4a3520),x*.65,1.9,.1,0,0,x*.5);a(new T.SphereGeometry(.13,8,6),m(0x111),x*.9,1.35,.15);a(new T.CylinderGeometry(.14,.12,.6,8),m(0x2a1d10),x*.28,.3,0)});
  a(new T.SphereGeometry(.5,16,12),m(0x0c0c0c,0,.95),0,3.05,0);[-.18,.18].forEach(x=>a(new T.SphereGeometry(.07,8,6),m(0xffffff,0xffffff),x,3.1,.43));
  for(let i=0;i<26;i++){const q=i/26*6.283,h=a(new T.ConeGeometry(.08,.55+(i%4)*.12,5),m(0x16110c),Math.cos(q)*.4,3.3,Math.sin(q)*.4);h.rotation.set(Math.sin(q)*1.1,0,-Math.cos(q)*1.1)}
  a(new T.CylinderGeometry(.03,.03,.5,6),m(0x777),0,1.55,.62);a(new T.SphereGeometry(.2,12,10),m(0xc6a875,0x403010,.3),0,1.3,.62);a(new T.ConeGeometry(.2,.2,12),m(0xc6a875,0,.3),0,1.1,.62).rotation.x=Math.PI;
  a(new T.CylinderGeometry(.04,.04,2.8,6),m(0x6b4a2a),1.15,1.5,.3,0,0,-.08)}
 s.add(G);let dr=false,px=0,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(T.GLTFLoader)new T.GLTFLoader().load('assets/models/'+kind+'.glb',g=>{s.remove(G);const o=g.scene,b=new T.Box3().setFromObject(o),z=b.getSize(new T.Vector3()),k=3.2/Math.max(z.x,z.y,z.z);o.scale.setScalar(k);const ct=b.getCenter(new T.Vector3());o.position.set(-ct.x*k,-b.min.y*k,-ct.z*k);G.clear();G.add(o);s.add(G);o.traverse(n=>{if(n.isMesh)n.castShadow=true})},undefined,()=>{});
 cv.onpointerdown=e=>{dr=true;px=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointerup=()=>dr=false;cv.onpointermove=e=>{if(dr){G.rotation.y+=(e.clientX-px)*.012;px=e.clientX}};
 cv.setAttribute('role','img');cv.setAttribute('aria-label','Döndürülebilir 3D model: '+kind);
 (function L(t){if(!cv.isConnected)return;if(!dr&&!rm&&!document.body.classList.contains('az-hareket'))G.rotation.y+=.008;an.forEach(f=>f(t/1000));r.render(s,c);requestAnimationFrame(L)})(0)}
document.querySelectorAll('canvas[data-m]').forEach(c=>model3d(c,c.dataset.m));
