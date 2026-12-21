// ===== mani.js: Mani köşesi: ezgili okuma (Konuşma Sentezi + hafif ritim) =====
// Not: Tarayıcı sesi şarkı söylemez. Ezgi hissi için hız yavaşlatılır, ton dizeye göre değiştirilir ve isteğe bağlı ritim eklenir.
(function(){
 if(!document.getElementById('mani'))return;
 const sel=$('msec'),ta=$('mkendi'),kl=$('mkl'),box=$('mlines'),KONUS='speechSynthesis' in window;
 const liste=MANI.concat([{id:'kendi',b:'Kendi manim (aşağıya yaz)',metin:'',not:'Kendi metniniz; kaynak ve anlatıcıyı belirtmeyi unutmayın.'}]);
 sel.innerHTML=liste.map((m,i)=>`<option value="${i}">${m.b}</option>`).join('');
 let cal=false,AC=null,tim=null,sayac=0;
 const satirlar=()=>{const m=liste[sel.value];return(m.id==='kendi'?ta.value:m.metin).split(/\n+/).map(s=>s.trim()).filter(Boolean)};
 function goster(){const m=liste[sel.value];kl.hidden=m.id!=='kendi';const L=satirlar();
  box.innerHTML=L.length?L.map((s,i)=>`<p class="ml" data-i="${i}"></p>`).join(''):'<p class="kay">Yukarıdaki kutuya bir mani yaz.</p>';
  box.querySelectorAll('.ml').forEach((p,i)=>p.textContent=L[i]);$('mnot').textContent=m.not||''}
 function isaretle(i){box.querySelectorAll('.ml').forEach((p,j)=>p.classList.toggle('a',j===i))}
 function vurus(){if(!$('mrit').checked)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),acc=sayac++%4===0;
  o.type='triangle';o.frequency.value=acc?392:262;g.gain.setValueAtTime(.2*AY.efekt,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.26)}catch(e){}}
 function dur(){cal=false;clearInterval(tim);if(KONUS)speechSynthesis.cancel();isaretle(-1)}
 function soyle(L,i){if(!cal)return;if(i>=L.length){dur();return}isaretle(i);
  const u=new SpeechSynthesisUtterance(L[i]),vs=speechSynthesis.getVoices(),v=vs.find(x=>x.name===AY.sesAd)||vs.find(x=>x.lang.toLowerCase().startsWith('tr'));
  u.lang='tr-TR';if(v)u.voice=v;u.rate=Math.max(.5,AY.hiz*.78);u.pitch=[1.35,1.2,1.35,.95][i%4];u.volume=AY.anlatim;
  u.onend=()=>setTimeout(()=>soyle(L,i+1),260);u.onerror=()=>dur();speechSynthesis.speak(u)}
 $('moku').onclick=()=>{const L=satirlar();if(!L.length)return;if(!KONUS){$('mnot').textContent='Bu tarayıcı sesli okumayı desteklemiyor.';return}
  dur();cal=true;sayac=0;clearInterval(tim);tim=setInterval(vurus,520);soyle(L,0)};
 $('mdur').onclick=dur;sel.onchange=()=>{dur();goster()};ta.oninput=()=>{dur();goster()};goster();
})();
