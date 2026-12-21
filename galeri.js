// ===== galeri.js: Kategorili görsel galeri + lightbox (eski 3D galerinin yerine) =====
(function(){
 const gk=$('gk'),gg=$('gg'),lb=$('lb');let liste=[],idx=0,aktif='hepsi';
 const KAT=[['hepsi','Tümü'],['karakoncolos','Karakoncolos'],['koy','Köy evleri'],['tarak','Tarak'],['kiyafet','Kıyafetler'],['atmosfer','Kış atmosferi'],['foto','Fotoğraflar'],['sanat','Sanatsal tasvirler']];
 const TUR={foto:'Fotoğraf',sanat:'Sanatsal tasvir'};
 gk.innerHTML=KAT.map(([k,a])=>`<button class="chip" data-k="${k}" aria-pressed="${k===aktif}">${a}</button>`).join('');
 const eslesir=x=>aktif==='hepsi'||x.k.includes(aktif)||x.t===aktif;
 function ciz(){liste=GALERI.filter(eslesir);
  gg.innerHTML=liste.map((x,i)=>`<figure class="gk"><button class="gb" data-i="${i}" aria-label="Büyüt: ${x.b}"><img src="assets/images/${x.d}" width="${x.w}" height="${x.h}" alt="${x.alt}" loading="lazy" decoding="async"><span class="gt ${x.t}">${TUR[x.t]}</span></button><figcaption>${x.b}</figcaption></figure>`).join('')}
 gk.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;aktif=b.dataset.k;gk.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));ciz()};
 gg.onclick=e=>{const b=e.target.closest('.gb');if(b)ac(+b.dataset.i)};
 function goster(){const x=liste[idx];$('lbi').src='assets/images/'+x.d;$('lbi').alt=x.alt;
  $('lbc').innerHTML=`<b>${x.b}</b><br>${x.a}<br><span class="rozet">${TUR[x.t]}</span><small>${x.n}</small><small>Kaynak ve lisans: ekip tarafından sağlandı; yayından önce doğrulanmalıdır.</small>`;
  $('lbs').textContent=(idx+1)+' / '+liste.length;const s=liste[(idx+1)%liste.length];new Image().src='assets/images/'+s.d}
 function ac(i){idx=i;goster();if(!lb.open)lb.showModal()}
 const git=d=>{idx=(idx+d+liste.length)%liste.length;goster()};
 $('lbo').onclick=()=>git(-1);$('lbn').onclick=()=>git(1);$('lbk').onclick=()=>lb.close();
 lb.onclick=e=>{if(e.target===lb)lb.close()};
 addEventListener('keydown',e=>{if(!lb.open)return;if(e.key==='ArrowRight')git(1);else if(e.key==='ArrowLeft')git(-1)});
 let x0=0;lb.addEventListener('touchstart',e=>x0=e.changedTouches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>60)git(d<0?1:-1)},{passive:true});
 ciz();
})();
