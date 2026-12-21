// ===== qr.js: Bağımsız QR kod üretici (internet/CDN gerektirmez). Bayt modu, düzeltme düzeyi M, sürüm 1-10 (en çok ~213 karakter). =====
// Kullanım: QR.ciz(canvas, "https://...", {modul:8, kenar:4}) ; QR.matris("https://...") -> [[true,false,...],...]
(function(){
 const ECC=[0,10,16,26,18,24,16,18,22,22,26],BLK=[0,1,1,1,2,2,4,4,4,5,5]; // düzeltme M: blok başına ECC bayt sayısı ve blok sayısı
 const mul=(a,b)=>{let r=0;for(let i=7;i>=0;i--){r=(r<<1)^((r>>7)*0x11D);r^=((b>>i)&1)*a}return r};
 const rsDiv=d=>{const r=new Array(d).fill(0);r[d-1]=1;let k=1;for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=mul(r[j],k);if(j+1<d)r[j]^=r[j+1]}k=mul(k,2)}return r};
 const rsRem=(dat,div)=>{const r=div.map(()=>0);dat.forEach(b=>{const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=mul(c,f))});return r};
 const raw=v=>{let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r};
 const bit=(x,i)=>((x>>>i)&1)!==0;
 function matris(metin){
  const bytes=[...new TextEncoder().encode(metin)];let v=1;
  for(;v<=10;v++){const cap=Math.floor(raw(v)/8)-ECC[v]*BLK[v];if(bytes.length+(v<10?2:3)<=cap)break}
  if(v>10)throw new Error('Adres çok uzun (en çok ~200 karakter).');
  const size=v*4+17,nData=Math.floor(raw(v)/8)-ECC[v]*BLK[v],bits=[];
  const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>>i)&1)};
  put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(b=>put(b,8));
  put(0,Math.min(4,nData*8-bits.length));while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));
  for(let p=0xEC;data.length<nData;p^=0xEC^0x11)data.push(p);
  // blokları böl, ECC ekle, iç içe diz
  const nb=BLK[v],el=ECC[v],rc=Math.floor(raw(v)/8),ns=nb-rc%nb,sl=Math.floor(rc/nb),div=rsDiv(el),blocks=[];
  for(let i=0,k=0;i<nb;i++){const d=data.slice(k,k+sl-el+(i<ns?0:1));k+=d.length;const e=rsRem(d,div);if(i<ns)d.push(0);blocks.push(d.concat(e))}
  const all=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==sl-el||j>=ns)all.push(b[i])});
  // çizim
  const M=Array.from({length:size},()=>new Array(size).fill(false)),F=Array.from({length:size},()=>new Array(size).fill(false));
  const sf=(x,y,d)=>{M[y][x]=d;F[y][x]=true};
  for(let i=0;i<size;i++){sf(6,i,i%2===0);sf(i,6,i%2===0)}
  [[3,3],[size-4,3],[3,size-4]].forEach(([x,y])=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<size&&yy>=0&&yy<size)sf(xx,yy,d!==2&&d!==4)}});
  let ap=[];if(v>1){const n=Math.floor(v/7)+2,st=Math.ceil((v*4+4)/(n*2-2))*2;ap=[6];for(let p=size-7;ap.length<n;p-=st)ap.splice(1,0,p)}
  ap.forEach((a,i)=>ap.forEach((b,j)=>{if((i===0&&j===0)||(i===0&&j===ap.length-1)||(i===ap.length-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)sf(b+dx,a+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}));
  const fmt=m=>{const d=(0<<3)|m;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412;
   for(let i=0;i<=5;i++)sf(8,i,bit(b,i));sf(8,7,bit(b,6));sf(8,8,bit(b,7));sf(7,8,bit(b,8));for(let i=9;i<15;i++)sf(14-i,8,bit(b,i));
   for(let i=0;i<8;i++)sf(size-1-i,8,bit(b,i));for(let i=8;i<15;i++)sf(8,size-15+i,bit(b,i));sf(8,size-8,true)};
  fmt(0);
  if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(v<<12)|r;for(let i=0;i<18;i++){const c=bit(b,i),a=size-11+i%3,k=Math.floor(i/3);sf(a,k,c);sf(k,a,c)}}
  for(let i=0,right=size-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?size-1-vert:vert;if(!F[y][x]&&i<all.length*8){M[y][x]=bit(all[i>>>3],7-(i&7));i++}}}
  const mk=(m,x,y)=>[(x+y)%2===0,y%2===0,x%3===0,(x+y)%3===0,(Math.floor(x/3)+Math.floor(y/2))%2===0,x*y%2+x*y%3===0,(x*y%2+x*y%3)%2===0,((x+y)%2+x*y%3)%2===0][m];
  const uygula=m=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!F[y][x]&&mk(m,x,y))M[y][x]=!M[y][x]};
  const ceza=()=>{let p=0;for(let t=0;t<2;t++){for(let a=0;a<size;a++){let run=1;for(let b=1;b<size;b++){const c=t?M[b][a]:M[a][b],q=t?M[b-1][a]:M[a][b-1];if(c===q){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}}
   for(let y=0;y<size-1;y++)for(let x=0;x<size-1;x++)if(M[y][x]===M[y][x+1]&&M[y][x]===M[y+1][x]&&M[y][x]===M[y+1][x+1])p+=3;
   let d=0;M.forEach(r=>r.forEach(c=>{if(c)d++}));p+=Math.floor(Math.abs(d*20-size*size*10)/(size*size))*10;return p};
  let best=0,bp=1e9;for(let m=0;m<8;m++){uygula(m);fmt(m);const p=ceza();if(p<bp){bp=p;best=m}uygula(m)}
  uygula(best);fmt(best);return M}
 function ciz(cv,metin,o){o=o||{};const mod=o.modul||8,k=o.kenar==null?4:o.kenar,M=matris(metin),n=M.length,s=(n+2*k)*mod;cv.width=cv.height=s;const g=cv.getContext('2d');g.fillStyle=o.zemin||'#fff';g.fillRect(0,0,s,s);g.fillStyle=o.on||'#000';M.forEach((r,y)=>r.forEach((c,x)=>{if(c)g.fillRect((x+k)*mod,(y+k)*mod,mod,mod)}))}
 const QR={matris,ciz};if(typeof module!=='undefined')module.exports=QR;else window.QR=QR;
 // Sayfa içi arayüz (index.html ve afis.html): #qrc tuval, #qru adres kutusu, #qri indir düğmesi
 if(typeof document!=='undefined'&&document.getElementById('qrc')){
  const cv=document.getElementById('qrc'),u=document.getElementById('qru'),nt=document.getElementById('qrn'),ind=document.getElementById('qri');
  const canli=/^https?:/.test(location.protocol);
  u.value=canli?location.href.split('#')[0].replace(/\/(index|afis)\.html$/,'/').replace(/\?.*$/,''):'';
  const yap=()=>{const v=u.value.trim();if(!v){cv.getContext('2d').clearRect(0,0,cv.width,cv.height);nt.textContent=canli?'':'Site yayınlandığında adres otomatik dolar. Şimdilik adresi kutuya yazın.';return}
   try{QR.ciz(cv,v,{modul:8});nt.textContent=canli&&u.value===location.href.split('#')[0].replace(/\/(index|afis)\.html$/,'/')?'QR kodu bu sayfanın adresini açar.':'QR kodu yazdığınız adresi açar.'}catch(e){nt.textContent=e.message}};
  u.addEventListener('input',yap);yap();
  if(ind)ind.onclick=()=>{const a=document.createElement('a');a.download='karakoncolos-qr.png';a.href=cv.toDataURL('image/png');a.click()};
 }
})();
