const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const src=i=>window.PHOTOS?PHOTOS[i]:`images/${String(i+1).padStart(2,'0')}.jpg`;
const caps=['أحلى صدفة في حياتي.','ناس دخلت حياتي بالصدفة وبقت جزء منها.','ضحك من القلب وذكريات ملهاش بديل.','الجامعة كانت أحلى بيكم.','أيام بسيطة بس ناسها غالية.','فاكرين اليوم ده؟ 😂','كل صورة وراها حكاية.','أحلى ناس وأحلى أيام.','يا رب نعيش ذكريات أحلى من دي.','لو رجع بيا الزمن، هختار أعرفكم تاني.'];
$$('[data-p]').forEach(e=>e.src=src(e.dataset.p-1));
SIZES.forEach(([w,h],i)=>{
  const f=document.createElement('figure');f.tabIndex=0;
  f.innerHTML=`<img src="${src(i)}" width="${w}" height="${h}" loading="lazy" alt="ذكرى رقم ${i+1}"><figcaption>${caps[i%10]}</figcaption>`;
  f.onclick=()=>{show(i);box.showModal()};
  f.onkeydown=e=>{if(e.key==='Enter')f.click()};
  $('#gallery').append(f);
});
const box=$('#box');let cur=0;
function show(i){cur=(i+36)%36;box.querySelector('img').src=src(cur);box.querySelector('p').textContent=caps[cur%10]}
box.onclick=e=>{const d=e.target.dataset.d;if(d==='0'||e.target===box)box.close();else if(d)show(cur+ +d)};
box.onkeydown=e=>{if(e.key==='ArrowLeft')show(cur+1);if(e.key==='ArrowRight')show(cur-1)};
let x0;box.ontouchstart=e=>x0=e.touches[0].clientX;
box.ontouchend=e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d>0?1:-1))};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}}),{threshold:.1});
$$('.rv,#gallery figure,#end').forEach(e=>io.observe(e));
$$('.env button').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.parentNode.classList.toggle('on')));
function fx(x,y,c){const s=document.createElement('span');s.className='fx';s.textContent=c;s.style.cssText=`left:${x}px;top:${y}px;animation-duration:${2+Math.random()*3}s`;document.body.append(s);setTimeout(()=>s.remove(),5000)}
setInterval(()=>{if(!document.hidden)fx(Math.random()*innerWidth,innerHeight*(.3+Math.random()*.7),'♥✦♡★'[Math.random()*4|0])},700);
addEventListener('click',e=>{if(e.target.closest('button,figure'))for(let i=0;i<4;i++)if(!box.open)fx(e.clientX+Math.random()*50-25,e.clientY,'💗')});
/* موسيقى هادية متولدة بالمتصفح. لو عايزة أغنية: حطي ملف mp3 وشغليه بدالها */
let ac,timer,n=0;const notes=[523,659,784,988,784,659,440,523,659,784,659,523,349,440,523,659,523,440,392,494,587,784,587,494];
function note(){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=notes[n++%notes.length];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+1.8);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.8)}
$('#music').onclick=()=>{ac=ac||new AudioContext();if(timer){clearInterval(timer);timer=0}else{ac.resume();note();timer=setInterval(note,520)}$('#music').textContent=timer?'🎵':'🔇'};
$('#start').onclick=()=>{$('#open').classList.add('gone');document.body.classList.remove('lock')};
$('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('#again').onclick=()=>{scrollTo({top:0,behavior:'instant'});$$('.env').forEach(e=>e.classList.remove('on'));$('#open').classList.remove('gone');document.body.classList.add('lock')};
const ready=()=>$('#loader').classList.add('done');setTimeout(ready,1400);
