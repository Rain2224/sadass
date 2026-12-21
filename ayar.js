// ===== ayar.js: Ayarlar paneli + sesli anlatım (tarayıcı Konuşma Sentezi) + video listesi =====
// Ayarlar localStorage'da saklanır; ses/yazı/kontrast/kalite/anlatım düzeyi buradan yönetilir.
const AYV={ses:.8,efekt:.8,ruzgar:.5,anlatim:1,hiz:.9,video:.8,yazi:100,duzey:'basit',kontrast:false,hareket:true,kar:true,kalite:'yüksek',sesAd:'',tema:'sicak'};
let AY=Object.assign({},AYV);try{Object.assign(AY,JSON.parse(localStorage.getItem('kk-ayar')||'{}'))}catch(e){}
const kaydet=()=>{try{localStorage.setItem('kk-ayar',JSON.stringify(AY))}catch(e){}};
const KONUS='speechSynthesis' in window;
function uygula(){const d=document,b=d.body;d.documentElement.style.fontSize=AY.yazi+'%';b.dataset.duzey=AY.duzey;b.dataset.tema=AY.tema;if(window.temaUygula)temaUygula();b.classList.toggle('kontrast',AY.kontrast);b.classList.toggle('az-hareket',!AY.hareket);
 $('snow').style.display=AY.kar&&AY.hareket?'':'none';d.querySelectorAll('video').forEach(v=>v.volume=AY.video);
 if(typeof M!=='undefined'&&M)M.gain.value=sesA?AY.ses:0;if(typeof RZ!=='undefined'&&RZ)RZ.gain.value=.06*AY.ruzgar*2;if(window.kaliteUygula)kaliteUygula();kaydet()}
// ----- Sesli anlatım -----
let kuyruk=[],ki=0,durdu=true;
function metin(el){const c=el.cloneNode(true);c.querySelectorAll('button,canvas,small,.kay').forEach(x=>x.remove());c.querySelectorAll(AY.duzey==='basit'?'.ay':'.bs').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ').trim()}
function oku(t,bit){if(!KONUS)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),vs=speechSynthesis.getVoices();u.lang='tr-TR';u.rate=AY.hiz;u.volume=AY.anlatim;
 const v=vs.find(x=>x.name===AY.sesAd)||vs.find(x=>x.lang.toLowerCase().startsWith('tr'));if(v)u.voice=v;u.onend=bit||null;speechSynthesis.speak(u)}
function sirada(){if(durdu||ki>=kuyruk.length){durdu=true;return}const e=kuyruk[ki++];e.scrollIntoView({block:'center',behavior:AY.hareket?'smooth':'auto'});oku(metin(e),sirada)}
function rehber(){kuyruk=[...document.querySelectorAll('#mt section,#rit li,#kor li')];ki=0;durdu=false;sirada()}
function sus(){durdu=true;KONUS&&speechSynthesis.cancel()}
document.querySelectorAll('#mt section,#rit li,#kor li').forEach(e=>e.insertAdjacentHTML('beforeend','<button class="btn dinle" data-d aria-label="Bu bölümü sesli dinle">🔊 Dinle</button>'));
document.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){durdu=true;oku(metin(b.parentElement))}});
// ----- Video listesi (data.js içindeki VIDEO) -----
$('vd').innerHTML=VIDEO.length?VIDEO.map(v=>`<figure class="cam"><video controls preload="none" playsinline poster="${v.poster||''}" aria-label="${v.b}"><source src="${v.dosya}">${v.altyazi?`<track kind="captions" srclang="tr" label="Türkçe" src="${v.altyazi}" default>`:''}</video><figcaption><b>${v.b}</b><br><small>${v.kaynak}</small></figcaption></figure>`).join(''):'<p class="cam">Henüz video eklenmedi. .mp4 dosyalarını assets/videos klasörüne koyup data.js içindeki VIDEO listesine ekleyin; oynatıcı, altyazı ve ses ayarı hazırdır.</p>';
// ----- Ayarlar paneli -----
const sat=(ad,id,mn,mx,st)=>`<label class="ayr"><span>${ad}</span><input type="range" id="a_${id}" min="${mn}" max="${mx}" step="${st}" value="${AY[id]}"></label>`;
const kt=(ad,id)=>`<label class="ayr"><span>${ad}</span><input type="checkbox" id="a_${id}" ${AY[id]?'checked':''}></label>`;
document.body.insertAdjacentHTML('beforeend',`<dialog id="ay" aria-labelledby="ayb"><h2 id="ayb">Ayarlar</h2>
<h3>Anlatım</h3><label class="ayr"><span>Tema</span><select id="a_tema"><option value="sicak">Sıcak akşam (aydınlık)</option><option value="gece">Karanlık gece</option></select></label><label class="ayr"><span>Anlatım düzeyi</span><select id="a_duzey"><option value="basit">Basit (herkes için)</option><option value="ayrintili">Ayrıntılı</option></select></label>
${sat('Yazı boyutu %','yazi',85,150,5)}${kt('Yüksek kontrast','kontrast')}
<h3>Sesli anlatım</h3>${KONUS?`<label class="ayr"><span>Ses seçimi</span><select id="a_sesAd"></select></label>${sat('Anlatım sesi','anlatim',0,1,.05)}${sat('Konuşma hızı','hiz',.5,1.5,.05)}<button class="btn" id="deneme">Sesi dene</button>`:'<p class="kay">Bu tarayıcı sesli anlatımı desteklemiyor.</p>'}
<h3>Ses seviyeleri</h3>${sat('Ana ses (oyun)','ses',0,1,.05)}${sat('Efektler','efekt',0,1,.05)}${sat('Rüzgâr','ruzgar',0,1,.05)}${sat('Video sesi','video',0,1,.05)}
<h3>Görünüm ve performans</h3>${kt('Hareketler ve kar','hareket')}${kt('Hero kar yağışı','kar')}<label class="ayr"><span>3D kalite</span><select id="a_kalite"><option value="yüksek">Yüksek</option><option value="düşük">Düşük (yavaş telefonlar)</option></select></label>
<button class="btn" id="sifir">Varsayılana dön</button> <button class="btn dolu" onclick="ay.close()">Kapat</button></dialog>`);
const ay=$('ay');ay.querySelectorAll('input,select').forEach(i=>{const k=i.id.slice(2);if(i.tagName==='SELECT')i.value=AY[k];i.oninput=()=>{AY[k]=i.type==='checkbox'?i.checked:i.type==='range'?+i.value:i.value;uygula()}});
function sesDoldur(){if(!KONUS)return;const s=$('a_sesAd'),vs=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('tr'));s.innerHTML=(vs.length?vs:speechSynthesis.getVoices()).map(v=>`<option ${v.name===AY.sesAd?'selected':''}>${v.name}</option>`).join('')||'<option>Varsayılan</option>'}
if(KONUS){sesDoldur();speechSynthesis.onvoiceschanged=sesDoldur;$('deneme').onclick=()=>oku('Merhaba, ben sesli rehberim. Kalandar gecesine hoş geldin.')}
$('sifir').onclick=()=>{AY=Object.assign({},AYV);ay.querySelectorAll('input,select').forEach(i=>{const k=i.id.slice(2);if(i.type==='checkbox')i.checked=AY[k];else i.value=AY[k]});uygula()};
// ----- Sabit düğme çubuğu (mobilde altta, masaüstünde sağda) -----
document.body.insertAdjacentHTML('beforeend',`<div id="dok" role="toolbar" aria-label="Hızlı kontroller">${KONUS?'<button id="dr" aria-label="Sesli rehberi başlat" title="Sesli rehber">▶</button><button id="ds" aria-label="Sesli anlatımı durdur" title="Durdur">■</button>':''}<button id="da" aria-label="Ayarlar" title="Ayarlar">⚙</button><button id="dy" aria-label="Sayfa başına dön" title="Yukarı">▲</button></div>`);
$('da').onclick=()=>ay.showModal();$('dy').onclick=()=>scrollTo({top:0,behavior:AY.hareket?'smooth':'auto'});if(KONUS){$('dr').onclick=rehber;$('ds').onclick=sus}
uygula();addEventListener('load',uygula);
