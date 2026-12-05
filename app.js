const cases={
transport:{label:"UCLA TRANSPORTATION · DATA ANALYTICS",title:"Fleet safety analytics",intro:"Three systems. One reliable weekly report.",metrics:[["3","Data platforms"],["10","Top records tracked"],["7+","Weekly reports audited"]],parts:[["What I did","Consolidated fleet data, verified records, and built a weekly Top 10 report using Excel PivotTables, XLOOKUP and SUMIF."]]},
bond:{label:"BOND CREATIVE MGMT / FIFA 1904 · STRATEGY",title:"Business strategy & planning",intro:"Financial modeling, business development and AI workflows.",metrics:[["8+","Events analyzed"],["40%","Approx. workflow time reduction"]],parts:[["What I did","Analyzed sales, margins and ROI; researched 50+ partnership leads; reached 30+ decision-makers; integrated AI across 4+ workflows."]]},
lewkin:{label:"LEWKIN · SEOUL · SUMMER 2025",title:"Fashion & digital marketing",intro:"Consumer research. Content creation. Performance insights.",metrics:[["8+","Content assets weekly"],["7M+","Views contributed to"],["Seoul","International experience"]],parts:[["What I did","Researched competitor trends, developed social content and refined ideas using performance metrics."]]},
mbti:{label:"PERSONAL PROJECT · PYTHON",title:"MBTI Guesser",intro:"Four questions. Sixteen possible types.",metrics:[["4","Questions"],["16","Possible outcomes"],["Python","Original language"]],parts:[["How it works","Conditional logic combines I/E, S/N, T/F, and J/P preferences. Try the simplified web adaptation below."]],quiz:true},
tablepal:{label:"TABLEPAL · CONSULTING & CUSTOMER INSIGHTS",title:"Research-led marketing",intro:"A customer-informed strategy for an AI startup.",metrics:[["~190","Survey responses"],["3","Month campaign"],["Figma","Visual presentation"]],parts:[["What I did","Led with survey research: our team gathered roughly 190 responses through Google Forms, campus QR codes and social media, then built a three-month integrated campaign."]]}
};
const dialog=document.getElementById('project-dialog'),quiz=document.getElementById('quiz');
let lastTrigger=null;
function openProject(key,trigger){
 const item=cases[key];if(!item)return;
 lastTrigger=trigger;
 document.getElementById('dialog-label').textContent=item.label;
 document.getElementById('dialog-title').textContent=item.title;
 document.getElementById('dialog-intro').textContent=item.intro;
 document.getElementById('dialog-details').innerHTML='<div class="case-metrics" style="--metric-count:'+item.metrics.length+'">'+item.metrics.map(([n,label])=>'<div><strong>'+n+'</strong><span>'+label+'</span></div>').join('')+'</div>'+item.parts.map(([heading,content])=>'<section class="case-part"><h3>'+heading+'</h3><p>'+content+'</p></section>').join('');
 if(key==='bond')document.getElementById('dialog-details').insertAdjacentHTML('beforeend',`<section class="case-part bond-work"><p class="eyebrow">BOND CREATIVE MGMT · 2026</p><h3>Selected strategy deliverables</h3><p>Two strategy presentations developed for BOND.</p><div class="case-doc-grid"><div class="case-doc"><span class="doc-kicker">01 / MARKET RESEARCH</span><span class="doc-title">Business Development Strategy</span><p>Market research and strategic planning to support business development.</p></div><div class="case-doc"><span class="doc-kicker">02 / STRATEGY FRAMEWORK</span><span class="doc-title">Talent Research Methodology</span><p>Research and framework development for evaluating creative talent.</p></div></div><p class="archive-label">Full internal materials are not included in this public portfolio.</p></section>`);
 if(key==='bond')document.getElementById('dialog-details').insertAdjacentHTML('beforeend','<section class="case-part"><h3>Photo archive · BOND &amp; FIFA 1904</h3><p>Supplied photographs from the BOND and FIFA 1904 spaces.</p><div class="case-photo-grid"><figure><img src="assets/sarah-bond.webp" alt="Sarah outside BOND Creative MGMT"><figcaption>BOND Creative MGMT</figcaption></figure><figure><img src="assets/fifa-entrance.webp" alt="FIFA 1904 showroom entrance"><figcaption>FIFA 1904 entrance</figcaption></figure><figure><img src="assets/fifa-display.webp" alt="FIFA 1904 apparel display"><figcaption>Product display</figcaption></figure><figure><img src="assets/fifa-showroom.webp" alt="FIFA 1904 showroom interior"><figcaption>Showroom interior</figcaption></figure></div></section>');
 if(key==='lewkin')document.getElementById('dialog-details').insertAdjacentHTML('beforeend','<section class="case-part lewkin-archive"><h3>Campaign &amp; behind the scenes</h3><div class="case-photo-grid lewkin-gallery"><figure><img src="assets/lewkin-0.webp" alt="Café fashion shoot"><figcaption>Café editorial</figcaption></figure><figure><img src="assets/lewkin-1.webp" alt="Behind the scenes of a phone shoot"><figcaption>Behind the scenes</figcaption></figure><figure><img src="assets/lewkin-2.webp" alt="Lewkin 101 classroom set"><figcaption>LEWKIN 101</figcaption></figure><figure><img src="assets/lewkin-3.webp" alt="Lewkin 101 campaign photo"><figcaption>Campaign shoot</figcaption></figure><figure class="site-capture"><img src="assets/lewkin-4.webp" alt="Supplied screenshot of Lewkin\'s website featuring the fashion campaign"><figcaption>Brand website campaign</figcaption></figure></div><p><a class="inline-link" href="https://www.instagram.com/lewkinofficial/" target="_blank" rel="noopener">Explore @lewkinofficial on Instagram</a></p><p class="archive-label">Official brand reference from July 2025: <a href="https://www.instagram.com/p/DLjcADbsKPX/" target="_blank" rel="noopener">Street-style campaign post</a>. Brand reference, not claimed as my individual work.</p></section>');
 if(key==='tablepal')document.getElementById('dialog-details').insertAdjacentHTML('beforeend','<section class="case-part tablepal-archive"><h3>Original team deliverables</h3><div class="case-doc-grid"><a class="case-doc" href="https://www.figma.com/proto/cEi1o5CRjD4pjMb1l4SSZ9/IMC-Sigma-2024-PSE?node-id=0-1&amp;t=kuUqANJsbFFzYLRd-1" target="_blank" rel="noopener noreferrer"><span class="doc-kicker">01 / SLIDE DECK</span><span class="doc-title">IMC Presentation</span><span class="doc-open">OPEN IN FIGMA <span aria-hidden="true">↗</span></span></a><a class="case-doc" href="https://www.figma.com/proto/8vc2HYDKvFT20PhG327w1n/IMC-Sigma-2024-PSE-Report?node-id=2-11&amp;t=wuujnIkLONhHBAg6-1" target="_blank" rel="noopener noreferrer"><span class="doc-kicker">02 / WRITTEN REPORT</span><span class="doc-title">IMC Report</span><span class="doc-open">OPEN IN FIGMA <span aria-hidden="true">↗</span></span></a></div></section>');
 quiz.hidden=!item.quiz;
 if(item.quiz)resetQuiz();else quiz.innerHTML='';
 dialog.showModal();
 dialog.scrollTop=0;
 document.body.style.overflow='hidden';
}
document.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',()=>openProject(el.dataset.project,el)));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{document.body.style.overflow='';lastTrigger?.focus()});
document.querySelectorAll('.filter').forEach(el=>el.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(btn=>{const active=btn===el;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',active)});
 document.querySelectorAll('.project').forEach(card=>{card.hidden=el.dataset.filter!=='all'&&!card.dataset.category.split(' ').includes(el.dataset.filter)});
}));
const questions=[
 {q:"After a stressful week, would you rather…",options:[["Recharge alone","I"],["Spend time with other people","E"]]},
 {q:"At a startup, would you thrive more in…",options:[["Daily operations and practical details","S"],["Long-term vision and strategy","N"]]},
 {q:"When a friend shares a problem, do you first offer…",options:[["A practical solution","T"],["Emotional validation","F"]]},
 {q:"On a trip, would you rather…",options:[["Plan a detailed itinerary","J"],["Explore and see what happens","P"]]}
];
let answers=[];
function resetQuiz(){answers=[];renderQuiz()}
function renderQuiz(){
 const index=answers.length;
 if(index===questions.length){
 quiz.innerHTML='<div class="quiz-box"><p class="eyebrow">YOUR SIMPLIFIED RESULT</p><div class="quiz-result">'+answers.join('')+'</div><p>This is a playful prediction based on your four choices, not a formal MBTI assessment.</p><button class="outline-button" id="restart">Try again</button></div>';
 quiz.querySelector('#restart').addEventListener('click',resetQuiz);quiz.querySelector('#restart').focus();return;
 }
 const q=questions[index];
 quiz.innerHTML='<div class="quiz-box"><p class="eyebrow">MBTI GUESSER · QUESTION '+(index+1)+' OF 4</p><div class="quiz-progress"><i style="width:'+index*25+'%"></i></div><h3>'+q.q+'</h3><div class="quiz-options">'+q.options.map(([label,letter])=>'<button class="outline-button" data-letter="'+letter+'">'+label+'</button>').join('')+'</div>'+(index?'<button class="quiz-back">Back to previous question</button>':'')+'</div>';
 quiz.querySelectorAll('[data-letter]').forEach(btn=>btn.addEventListener('click',()=>{answers.push(btn.dataset.letter);renderQuiz();quiz.querySelector('[data-letter]')?.focus()}));
 quiz.querySelector('.quiz-back')?.addEventListener('click',()=>{answers.pop();renderQuiz();quiz.querySelector('[data-letter]')?.focus()});
}
const theme=document.getElementById('theme');
function updateTheme(dark){document.body.classList.toggle('dark',dark);theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');theme.innerHTML=dark?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M21 13.1A9 9 0 1 1 10.9 3 7 7 0 0 0 21 13.1Z"/></svg>'}
let initialDark=false;try{initialDark=localStorage.getItem('sp-theme')==='dark'}catch{}
updateTheme(initialDark);
theme.addEventListener('click',()=>{const dark=!document.body.classList.contains('dark');updateTheme(dark);try{localStorage.setItem('sp-theme',dark?'dark':'light')}catch{}});
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Close menu':'Open menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.getElementById('copy-email').addEventListener('click',async()=>{
 const status=document.getElementById('copy-status');
 try{await navigator.clipboard.writeText('sparkbruin@g.ucla.edu');status.textContent='Email copied!'}catch{status.textContent='Email: sparkbruin@g.ucla.edu'}
});
if('IntersectionObserver'in window){
 const navLinks=[...nav.querySelectorAll('a')];
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('current',link.hash==='#'+entry.target.id))}},{rootMargin:'-15% 0px -60% 0px'});
 document.querySelectorAll('#home,#work,#experience,#about,#academics,#skills,#personal,#contact').forEach(section=>observer.observe(section));
}

document.getElementById('copy-beli').addEventListener('click', async () => {
 const status=document.getElementById('beli-status');
 try { await navigator.clipboard.writeText('@park.sarah'); status.textContent='Copied!'; }
 catch { status.textContent='Search @park.sarah in Beli.'; }
});

// A scroll-linked preview of all sixteen personality types; the quiz itself is unchanged.
(() => {
  const card = document.querySelector('.visual-code');
  const output = document.getElementById('mbti-scroll-type');
  if (!card || !output) return;
  const types = ['ENFJ','ENFP','ENTP','ENTJ','ESFJ','ESFP','ESTP','ESTJ','INFJ','INFP','INTP','INTJ','ISFJ','ISFP','ISTP','ISTJ'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function updateType() {
    frame = 0;
    if (reduceMotion.matches) { output.textContent = types[0]; return; }
    const rect = card.getBoundingClientRect();
    const height = window.innerHeight;
    if (!rect.height || rect.bottom < 0 || rect.top > height) return;
    const progress = Math.max(0, Math.min(0.999999, (height - rect.top) / (height + rect.height)));
    const type = types[Math.floor(progress * types.length)];
    if (output.textContent !== type) {
      output.textContent = type;
      if (output.animate) {
        output.getAnimations().forEach(animation => animation.cancel());
        output.animate([{opacity:.28,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:160,easing:'ease-out'});
      }
    }
  }
  function queueUpdate() { if (!frame) frame = requestAnimationFrame(updateType); }
  window.addEventListener('scroll', queueUpdate, {passive:true});
  window.addEventListener('resize', queueUpdate, {passive:true});
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change',queueUpdate);
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click',queueUpdate));
  queueUpdate();
})();

// Keyboard, mouse and touch exploration of the academic intersection.
{
 const graphic = document.querySelector('.major-graphic');
 if (graphic) {
  const topics = {
   computing: ['Computing', 'Python, C++ and AI integration — turning information into useful tools.'],
   economics: ['Economics', 'Microeconomic theory — understanding incentives, markets and decision-making.'],
   accounting: ['Accounting', 'Reconciliation, auditing and financial reporting — understanding how businesses operate.'],
   math: ['Mathematics', 'Calculus, probability, statistics and real analysis — rigorous quantitative reasoning.'],
   finmath: ['Financial mathematics', 'Interest theory and the time value of money — connecting mathematical models to finance.']
  };
  const controls = [...graphic.querySelectorAll('[data-discipline]')];
  const title = graphic.querySelector('.discipline-detail-title');
  const detail = graphic.querySelector('.discipline-detail-text');
  let selected = null;
  const show = key => {
   if (key) {
    graphic.dataset.active = key;
    title.textContent = topics[key][0];
    detail.textContent = topics[key][1];
   } else {
    delete graphic.dataset.active;
    title.textContent = 'Explore the intersection';
    detail.textContent = 'Hover or tap a discipline to see how it connects to my major.';
   }
   controls.forEach(control => {
    control.classList.toggle('is-active', control.dataset.discipline === key);
    control.setAttribute('aria-pressed', String(control.dataset.discipline === selected));
   });
  };
  controls.forEach(control => {
   const key = control.dataset.discipline;
   control.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') show(key); });
   control.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch') show(selected); });
   control.addEventListener('focus', () => show(key));
   control.addEventListener('blur', () => show(selected));
   control.addEventListener('click', () => { selected = selected === key ? null : key; show(selected); });
   control.addEventListener('keydown', event => {
    if (event.key === 'Escape') { selected = null; show(null); }
   });
  });
 }
}

// Round-trip flight: scroll down to Seoul, then back to Los Angeles.
(() => {
  const ticket = document.querySelector('.study-ticket');
  const track = document.getElementById('flight-track');
  const trail = document.getElementById('flight-trail');
  const plane = document.getElementById('flight-aircraft');
  const status = document.getElementById('flight-status');
  const replay = document.getElementById('flight-replay');
  const progressBar = document.querySelector('.reading-progress');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!ticket || !track || !plane) return;
  const length = track.getTotalLength();
  let frame = 0, replayFrame = 0, replaying = false;
  const clamp = value => Math.max(0, Math.min(1, value));
  function draw(progress) {
    const outward = progress <= .5;
    const fraction = outward ? progress * 2 : (1-progress)*2;
    const at = length * clamp(fraction);
    const point = track.getPointAtLength(at);
    const a = track.getPointAtLength(Math.max(0,at-1));
    const b = track.getPointAtLength(Math.min(length,at+1));
    const rotation = Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI + (outward?0:180);
    plane.setAttribute('transform', 'translate('+point.x+' '+point.y+') rotate('+rotation+')');
    trail.style.strokeDasharray = length+' '+length;
    trail.style.strokeDashoffset = String(length-at);
    status.textContent = progress >= .997 ? 'BACK IN LA ♡' : Math.abs(progress-.5)<.018 ? 'HELLO, SEOUL ♡' : outward ? 'LA → SEL' : 'SEL → LA';
  }
  function update() {
    frame = 0;
    const height = window.innerHeight;
    const scrollMax = document.documentElement.scrollHeight - height;
    progressBar?.style.setProperty('--page-progress', String(scrollMax>0?clamp(window.scrollY/scrollMax):0));
    if (replaying) return;
    if(reduced.matches) {draw(.25);return;}
    const rect = track.ownerSVGElement.getBoundingClientRect();
    const progress = clamp((height*.87-rect.top)/(height*.67));
    draw(progress);
  }
  function queue() { if(!frame) frame=requestAnimationFrame(update); }
  function stopReplay() { if(replaying){cancelAnimationFrame(replayFrame);replaying=false;}queue();}
  window.addEventListener('scroll',stopReplay,{passive:true});
  window.addEventListener('resize',queue,{passive:true});
  reduced.addEventListener?.('change',stopReplay);
  replay.addEventListener('click',()=>{
    if(reduced.matches)return;
    cancelAnimationFrame(replayFrame);replaying=true;
    const start=performance.now();
    const tick=now=>{
      const progress=clamp((now-start)/3900);
      draw(progress);
      if(progress<1) replayFrame=requestAnimationFrame(tick);
      else replaying=false;
    };
    replayFrame=requestAnimationFrame(tick);
  });
  update();
})();

// One soft arrival transition per visible section, never hiding content.
(() => {
  if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      observer.unobserve(entry.target);
      entry.target.animate?.([{transform:'translateY(9px)',opacity:.78},{transform:'translateY(0)',opacity:1}],{duration:460,easing:'cubic-bezier(.2,.7,.3,1)'});
    }
  },{threshold:.12});
  document.querySelectorAll('.work-heading,.academic-intro,.major-graphic,.study-ticket,.personal-heading,.personal-tile,.about-copy').forEach(el=>observer.observe(el));
})();
