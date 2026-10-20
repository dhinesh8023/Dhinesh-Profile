/* ============================= NAV: scroll spy + smooth scroll + mobile ============================= */
const sectionIds = ['home','about','skills','tools','achievements','projects','mini-projects','journey','education','certificates','services','contact'];
const dockBtns = document.querySelectorAll('.dock button');
dockBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.getElementById(btn.dataset.target).scrollIntoView({behavior:'smooth'});
  });
});
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
menuBtn.addEventListener('click',()=>{
  menuBtn.classList.toggle('open');
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  menuBtn.classList.remove('open');mobileNav.classList.remove('open');
}));

const spyObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      dockBtns.forEach(b=>b.classList.toggle('active', b.dataset.target===entry.target.id));
    }
  });
},{rootMargin:'-45% 0px -45% 0px'});
sectionIds.forEach(id=>{
  const el = document.getElementById(id);
  if(el) spyObserver.observe(el);
});

/* ============================= HERO: canvas particle grid ============================= */
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let w,h,pts=[];
function sizeCanvas(){
  const hero = document.getElementById('home');
  w = canvas.width = hero.offsetWidth;
  h = canvas.height = hero.offsetHeight;
  const gap = 46;
  pts = [];
  for(let x=0;x<w+gap;x+=gap){
    for(let y=0;y<h+gap;y+=gap){
      pts.push({x,y,ox:x,oy:y});
    }
  }
}
let mouse = {x:-9999,y:-9999};
window.addEventListener('mousemove',(e)=>{
  const r = document.getElementById('home').getBoundingClientRect();
  mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
});
function drawParticles(){
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle = 'rgba(238,234,223,0.35)';
  pts.forEach(p=>{
    const dx = mouse.x-p.ox, dy = mouse.y-p.oy;
    const dist = Math.sqrt(dx*dx+dy*dy);
    const force = Math.max(0, 1 - dist/140);
    p.x = p.ox - dx*force*0.25;
    p.y = p.oy - dy*force*0.25;
    ctx.beginPath();
    ctx.arc(p.x,p.y, force>0.05 ? 2.2 : 1.3, 0, Math.PI*2);
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
sizeCanvas();
window.addEventListener('resize', sizeCanvas);
drawParticles();

/* ============================= HERO: typewriter ============================= */
const roles = [
  'IT Fresher & Software Engineer',
  'Full Stack Web Developer',
  'React.js & Frontend Specialist',
  'Python & JavaScript Programmer',
  'Fast Learner & Problem Solver'
];
const typedEl = document.getElementById('typedRole');
let ri=0, ci=0, deleting=false;
function typeLoop(){
  const word = roles[ri];
  if(!deleting){
    ci++;
    typedEl.textContent = word.slice(0,ci);
    if(ci===word.length){ deleting=true; setTimeout(typeLoop,1200); return; }
  } else {
    ci--;
    typedEl.textContent = word.slice(0,ci);
    if(ci===0){ deleting=false; ri=(ri+1)%roles.length; }
  }
  setTimeout(typeLoop, deleting?45:90);
}
typeLoop();

/* ============================= GENERIC REVEAL-ON-SCROLL ============================= */
function onView(selector, cls, threshold=0.25){
  document.querySelectorAll(selector).forEach(el=>{
    el.classList.add(cls);
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target);} });
    },{threshold});
    obs.observe(el);
  });
}
onView('.reveal-io','reveal-io');
onView('.fade-up','fade-up');

/* ============================= SCROLL PROGRESS BAR + BACK TO TOP ============================= */
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const backToTopBar = backToTop.querySelector('.ring .bar');
const ringCircumference = 2 * Math.PI * 19;
backToTopBar.style.strokeDasharray = ringCircumference;
function updateScrollUI(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = pct + '%';
  backToTopBar.style.strokeDashoffset = ringCircumference - (pct/100) * ringCircumference;
  backToTop.classList.toggle('show', scrollTop > 480);
}
window.addEventListener('scroll', updateScrollUI, {passive:true});
updateScrollUI();
backToTop.addEventListener('click', ()=>{
  window.scrollTo({top:0, behavior:'smooth'});
});

/* ============================= ACHIEVEMENTS: number count-up ============================= */
document.querySelectorAll('.stat-num').forEach(el=>{
  const target = parseInt(el.dataset.count, 10) || 0;
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        let cur = 0;
        const step = Math.max(1, target/40);
        const tick = ()=>{
          cur += step;
          if(cur >= target){ cur = target; }
          el.textContent = Math.round(cur);
          if(cur < target) requestAnimationFrame(tick);
        };
        tick();
        obs.unobserve(el);
      }
    });
  },{threshold:0.5});
  obs.observe(el);
});

/* ============================= BUTTONS: subtle magnetic hover ============================= */
document.querySelectorAll('.btn').forEach(btn=>{
  btn.addEventListener('mousemove',(e)=>{
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${x*0.18}px, ${y*0.35}px)`;
  });
  btn.addEventListener('mouseleave',()=>{
    btn.style.transform = '';
  });
});

/* ============================= SKILLS: radial count-up ============================= */
document.querySelectorAll('.skill-card').forEach(card=>{
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const pct = parseInt(card.dataset.pct,10);
        const bar = card.querySelector('.bar');
        const label = card.querySelector('.pct');
        const circumference = 2*Math.PI*16;
        bar.style.strokeDasharray = circumference+" "+circumference;
        bar.style.strokeDashoffset = circumference;
        requestAnimationFrame(()=>{
          bar.style.strokeDashoffset = circumference - (pct/100)*circumference;
        });
        let cur=0;
        const step = ()=>{
          cur += Math.max(1, pct/40);
          if(cur>=pct){cur=pct;}
          label.textContent = Math.round(cur)+'%';
          if(cur<pct) requestAnimationFrame(step);
        };
        step();
        obs.unobserve(card);
      }
    });
  },{threshold:0.4});
  obs.observe(card);
});

/* ============================= PROJECTS: 3D tilt ============================= */
document.querySelectorAll('.tilt-card').forEach(card=>{
  card.addEventListener('mousemove',(e)=>{
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = ((y/r.height)-0.5) * -10;
    const ry = ((x/r.width)-0.5) * 10;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    card.style.setProperty('--mx', x+'px');
    card.style.setProperty('--my', y+'px');
  });
  card.addEventListener('mouseleave',()=>{ card.style.transform = 'perspective(800px) rotateX(0) rotateY(0)'; });
});

/* ============================= MINI PROJECTS: page-fold + timer ============================= */
document.querySelectorAll('.fold-card').forEach(card=>{
  const front = card.querySelector('.fold-front');
  const bar = card.querySelector('.t-bar');
  const duration = parseInt(card.dataset.duration,10) || 1000;
  const circumference = 2*Math.PI*13;
  bar.style.strokeDasharray = circumference;
  bar.style.strokeDashoffset = circumference;
  front.style.transitionDuration = duration+'ms';

  front.addEventListener('click', ()=>{
    if(card.classList.contains('open') || card.classList.contains('folding')) return;
    card.classList.add('folding');
    const start = performance.now();
    function tick(now){
      const t = Math.min(1,(now-start)/duration);
      bar.style.strokeDashoffset = circumference*(1-t);
      if(t<1) requestAnimationFrame(tick);
      else { card.classList.add('open'); card.classList.remove('folding'); }
    }
    requestAnimationFrame(tick);
  });

  card.querySelector('.fold-close').addEventListener('click', (ev)=>{
    ev.stopPropagation();
    card.classList.remove('open');
    bar.style.strokeDashoffset = circumference;
  });
});

/* ============================= JOURNEY: draw line + item reveal ============================= */
const journeyItems = document.querySelectorAll('.jitem');
const journeyProgress = document.getElementById('journeyProgress');
function setLineLength(){
  const wrap = document.querySelector('.journey-line-wrap');
  const len = wrap.offsetHeight;
  journeyProgress.style.strokeDasharray = len;
  journeyProgress.style.strokeDashoffset = len;
}
setLineLength();
window.addEventListener('resize', setLineLength);
const jObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      const wrap = document.querySelector('.journey-line-wrap');
      const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
      const itemBottom = e.target.getBoundingClientRect().top + window.scrollY - wrapTop + 20;
      const len = wrap.offsetHeight;
      const offset = Math.max(0, len - itemBottom);
      journeyProgress.style.strokeDashoffset = offset;
    }
  });
},{threshold:0.5});
journeyItems.forEach(i=>jObs.observe(i));

/* ============================= EDUCATION: slide reveal ============================= */
const eduObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); eduObs.unobserve(e.target);} });
},{threshold:0.3});
document.querySelectorAll('.edu-card').forEach(c=>eduObs.observe(c));

/* ============================= CERTIFICATES: filter + lightbox ============================= */
const certFilters = document.querySelectorAll('.cert-filters button');
const certCards = document.querySelectorAll('.cert-card');
certFilters.forEach(btn=>{
  btn.addEventListener('click',()=>{
    certFilters.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    certCards.forEach(card=>{
      const show = f==='all' || card.dataset.cat===f;
      card.style.opacity = show ? '1':'0';
      card.classList.toggle('hide', !show);
    });
  });
});
const lightbox = document.getElementById('lightbox');
const lbThumb = document.getElementById('lbThumb');
const lbTag = document.getElementById('lbTag');
const lbTitle = document.getElementById('lbTitle');
const lbOrg = document.getElementById('lbOrg');
function closeLightbox(){
  lightbox.classList.remove('open');
  document.body.classList.remove('no-scroll');
}
certCards.forEach(card=>{
  card.addEventListener('click',()=>{
    lbThumb.innerHTML = card.querySelector('.cert-thumb').innerHTML;
    lbTag.textContent = card.querySelector('.cert-tag').textContent;
    lbTitle.textContent = card.querySelector('h4').textContent;
    lbOrg.textContent = card.querySelector('.cert-org').textContent;
    lightbox.classList.add('open');
    document.body.classList.add('no-scroll');
  });
});
document.getElementById('lbClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click',(e)=>{ if(e.target===lightbox) closeLightbox(); });
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});

/* ============================= SERVICES: accordion ============================= */
document.querySelectorAll('.svc-item').forEach(item=>{
  const body = item.querySelector('.svc-body');
  if(item.classList.contains('open')) body.style.maxHeight = body.scrollHeight+'px';
  item.querySelector('.svc-head').addEventListener('click',()=>{
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.svc-item').forEach(i=>{
      i.classList.remove('open');
      i.querySelector('.svc-body').style.maxHeight = null;
    });
    if(!isOpen){
      item.classList.add('open');
      body.style.maxHeight = body.scrollHeight+'px';
    }
  });
});

/* ============================= CONTACT: Submission & Direct Mail Fallback ============================= */
const form = document.getElementById('contactForm');
const submitBtn = form.querySelector('.submit-btn');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  submitBtn.classList.add('loading');
  formMsg.className = 'form-msg';

  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const msg = document.getElementById('cf-message').value.trim();

  // If Formspree placeholder is present, gracefully trigger mailto
  if(form.action.includes('YOUR_FORM_ID')){
    setTimeout(()=>{
      submitBtn.classList.remove('loading');
      formMsg.textContent = "Thank you! Opening your email client to send directly to dhineshjayavel35@gmail.com...";
      formMsg.classList.add('show','ok');
      const mailtoUrl = `mailto:dhineshjayavel35@gmail.com?subject=${encodeURIComponent('Portfolio Contact from ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + msg)}`;
      window.location.href = mailtoUrl;
    }, 400);
    return;
  }

  try{
    const res = await fetch(form.action, {
      method:'POST',
      body: new FormData(form),
      headers:{ 'Accept':'application/json' }
    });
    submitBtn.classList.remove('loading');
    if(res.ok){
      formMsg.textContent = "Thanks! Your message has been sent — I'll reply soon.";
      formMsg.classList.add('show','ok');
      form.reset();
    } else {
      formMsg.textContent = "Opening email fallback to ensure your message is delivered...";
      formMsg.classList.add('show','ok');
      window.location.href = `mailto:dhineshjayavel35@gmail.com?subject=Portfolio Inquiry&body=${encodeURIComponent(msg)}`;
    }
  } catch(err){
    submitBtn.classList.remove('loading');
    formMsg.textContent = "Opening email fallback directly to dhineshjayavel35@gmail.com...";
    formMsg.classList.add('show','ok');
    window.location.href = `mailto:dhineshjayavel35@gmail.com?subject=Portfolio Inquiry&body=${encodeURIComponent(msg)}`;
  }
});

/* =====================================================================
   ROUND 2 — EXTRA ANIMATIONS
   ===================================================================== */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Section heading: split into words for reveal ---------- */
document.querySelectorAll('.section-head h2, #about .about-copy > h2, #contact h2').forEach(h=>{
  if(h.dataset.split) return;
  h.dataset.split = '1';
  h.classList.add('split');
  const words = h.textContent.trim().split(/\s+/);
  h.innerHTML = words.map((wd,i)=>`<span class="w"><span style="--i:${i}">${wd}</span></span>`).join(' ');
  if(!h.closest('.fade-up')){
    const o = new IntersectionObserver((es)=>{
      es.forEach(e=>{ if(e.isIntersecting){ h.classList.add('in'); o.disconnect(); } });
    },{threshold:0.4});
    o.observe(h);
  }
});

/* ---------- Scroll-in variants with per-group stagger ---------- */
function animateGroup(selector, variant, step=90, altVariants){
  const groups = new Map();
  document.querySelectorAll(selector).forEach(el=>{
    const p = el.parentElement;
    if(!groups.has(p)) groups.set(p, []);
    groups.get(p).push(el);
  });
  groups.forEach(list=>{
    list.forEach((el,i)=>{
      const v = altVariants ? altVariants[i % altVariants.length] : variant;
      el.classList.add('anim','a-'+v);
      el.style.setProperty('--d', (i*step)+'ms');
      const o = new IntersectionObserver((es)=>{
        es.forEach(e=>{ if(e.isIntersecting){ el.classList.add('in'); o.unobserve(el); } });
      },{threshold:0.15, rootMargin:'0px 0px -40px 0px'});
      o.observe(el);
    });
  });
}
animateGroup('.about-copy > p, .about-copy > h3', 'up', 120);
animateGroup('.skill-card', 'zoom', 90);
animateGroup('.projects-grid .tilt-card', null, 140, ['left','up','right']);
animateGroup('.fold-card', null, 150, ['drop','blur','drop']);
animateGroup('.cert-card', 'zoom', 70);
animateGroup('.svc-item', 'left', 90);
animateGroup('.contact-info-item', 'left', 120);
animateGroup('#contactForm .field', 'right', 110);

/* ---------- Floating background orbs + parallax ---------- */
const orbs = [];
['home','achievements','services','contact'].forEach(id=>{
  const sec = document.getElementById(id);
  if(!sec) return;
  [['o1',0.12],['o2',-0.09]].forEach(([cls,speed])=>{
    const o = document.createElement('div');
    o.className = 'orb '+cls;
    sec.prepend(o);
    orbs.push({el:o, sec, speed});
  });
});
let ticking = false;
function parallax(){
  orbs.forEach(({el,sec,speed})=>{
    const r = sec.getBoundingClientRect();
    if(r.bottom < -200 || r.top > innerHeight + 200) return;
    const off = (r.top + r.height/2) - innerHeight/2;
    el.style.translate = `0 ${(-off*speed).toFixed(1)}px`;
  });
  ticking = false;
}
if(!reduceMotion){
  window.addEventListener('scroll',()=>{ if(!ticking){ ticking = true; requestAnimationFrame(parallax); } },{passive:true});
  parallax();
}

/* ---------- Cursor spotlight (smooth follow) ---------- */
if(!reduceMotion && window.matchMedia('(hover:hover)').matches){
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);
  let gx = innerWidth/2, gy = innerHeight/2, tx = gx, ty = gy;
  window.addEventListener('mousemove',(e)=>{ tx = e.clientX; ty = e.clientY; glow.classList.add('on'); });
  document.addEventListener('mouseleave',()=>glow.classList.remove('on'));
  (function follow(){
    gx += (tx-gx)*0.12; gy += (ty-gy)*0.12;
    glow.style.transform = `translate3d(${gx}px,${gy}px,0)`;
    requestAnimationFrame(follow);
  })();
}

/* ---------- Hero card: 3D tilt following the pointer ---------- */
const heroVisual = document.querySelector('.hero-visual');
const heroCard = document.querySelector('.hero-card');
if(heroVisual && heroCard && !reduceMotion){
  heroVisual.addEventListener('mousemove',(e)=>{
    const r = heroCard.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - 0.5;
    const y = (e.clientY - r.top)/r.height - 0.5;
    heroCard.style.transform = `perspective(900px) rotateY(${x*16}deg) rotateX(${-y*16}deg)`;
  });
  heroVisual.addEventListener('mouseleave',()=>{ heroCard.style.transform = ''; });
}

/* ---------- Button click ripple ---------- */
document.querySelectorAll('.btn').forEach(btn=>{
  btn.addEventListener('click',(e)=>{
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.width = s.style.height = size+'px';
    s.style.left = (e.clientX - r.left - size/2)+'px';
    s.style.top = (e.clientY - r.top - size/2)+'px';
    btn.appendChild(s);
    setTimeout(()=>s.remove(), 650);
  });
});


/* =====================================================================
   ROUND 3 — IMAGE VIEWER + MORE ANIMATIONS
   ===================================================================== */

/* ---------- Loader ---------- */
(function(){
  const loader = document.getElementById('loader');
  let finished = false;
  function hideLoader(){
    if(finished) return; finished = true;
    loader.classList.add('done');
    document.body.classList.remove('loading');
    setTimeout(()=>loader.remove(), 1100);
  }
  window.addEventListener('load', ()=>setTimeout(hideLoader, 1000));
  setTimeout(hideLoader, 3500);
})();

/* ---------- Mini projects: full-view image viewer ---------- */
(function(){
  const box = document.getElementById('shotBox');
  const fig = document.getElementById('sbFig');
  const media = document.getElementById('sbMedia');
  const numEl = document.getElementById('sbNum');
  const titleEl = document.getElementById('sbTitle');
  const linksEl = document.getElementById('sbLinks');
  const cards = Array.from(document.querySelectorAll('.fold-card'));
  let current = 0;

  function render(i, dir){
    current = (i + cards.length) % cards.length;
    const card = cards[current];
    const title = card.querySelector('.fold-front h3').textContent;
    const img = card.querySelector('.mini-shot img');
    media.innerHTML = '';
    if(img){
      const big = document.createElement('img');
      big.src = img.src; big.alt = img.alt;
      media.appendChild(big);
    } else {
      media.innerHTML = `<div class="sb-ph"><b>${title}</b><small>Output image not added yet</small></div>`;
    }
    numEl.textContent = card.querySelector('.fold-front .mini-num').textContent;
    titleEl.textContent = title;
    linksEl.innerHTML = '';
    card.querySelectorAll('.fold-back .card-links a').forEach(a=>{
      const c = a.cloneNode(true);
      linksEl.appendChild(c);
    });
    fig.classList.remove('swap-next','swap-prev');
    if(dir){ void fig.offsetWidth; fig.classList.add(dir>0 ? 'swap-next' : 'swap-prev'); }
  }
  function open(i){
    render(i, 0);
    box.classList.add('open');
    box.setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
  }
  function close(){
    box.classList.remove('open');
    box.setAttribute('aria-hidden','true');
    document.body.classList.remove('no-scroll');
  }

  cards.forEach((card,i)=>{
    const shot = card.querySelector('.mini-shot');
    if(!shot) return;
    shot.setAttribute('role','button');
    shot.setAttribute('tabindex','0');
    shot.setAttribute('aria-label','View full output image');
    shot.addEventListener('click',(e)=>{ e.stopPropagation(); open(i); });
    shot.addEventListener('keydown',(e)=>{
      if(e.key==='Enter' || e.key===' '){ e.preventDefault(); e.stopPropagation(); open(i); }
    });
  });
  document.getElementById('sbClose').addEventListener('click', close);
  document.getElementById('sbPrev').addEventListener('click',()=>render(current-1,-1));
  document.getElementById('sbNext').addEventListener('click',()=>render(current+1,1));
  box.addEventListener('click',(e)=>{ if(e.target===box) close(); });
  document.addEventListener('keydown',(e)=>{
    if(!box.classList.contains('open')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowLeft') render(current-1,-1);
    if(e.key==='ArrowRight') render(current+1,1);
  });
})();

/* ---------- Hero name: per-letter hover wave ---------- */
(function(){
  const h1 = document.querySelector('.hero-copy h1');
  if(!h1) return;
  const node = h1.firstChild;
  if(node && node.nodeType===3){
    const frag = document.createDocumentFragment();
    node.textContent.split('').forEach(ch=>{
      const s = document.createElement('span');
      s.className = 'ltr';
      s.textContent = ch===' ' ? '\u00A0' : ch;
      frag.appendChild(s);
    });
    h1.replaceChild(frag, node);
  }
})();

/* ---------- Section separator lines ---------- */
(function(){
  const o = new IntersectionObserver((es)=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('seen'); o.unobserve(e.target); } });
  },{threshold:0.08});
  document.querySelectorAll('section').forEach(s=>o.observe(s));
})();

/* ---------- About photo: pointer tilt ---------- */
(function(){
  const wrap = document.querySelector('.about-photo-wrap');
  const photo = document.querySelector('.about-photo');
  if(!wrap || !photo || reduceMotion) return;
  wrap.addEventListener('mousemove',(e)=>{
    const r = photo.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - 0.5;
    const y = (e.clientY - r.top)/r.height - 0.5;
    photo.style.transform = `perspective(900px) rotateY(${x*12}deg) rotateX(${-y*12}deg) scale(1.02)`;
  });
  wrap.addEventListener('mouseleave',()=>{ photo.style.transform=''; });
})();

/* ---------- Stat numbers: pop when count finishes ---------- */
document.querySelectorAll('.stat-num').forEach(el=>{
  const target = el.dataset.count;
  const watch = setInterval(()=>{
    if(el.textContent === target && target !== '0'){
      el.classList.add('done'); clearInterval(watch);
    }
  }, 200);
});

/* ---------- Footer reveal ---------- */
animateGroup('footer .footer-row > *', 'up', 120);

/* ---------- Certificates: re-pop cards after filtering ---------- */
document.querySelectorAll('.cert-filters button').forEach(btn=>{
  btn.addEventListener('click',()=>{
    setTimeout(()=>{
      let i = 0;
      document.querySelectorAll('.cert-card:not(.hide)').forEach(c=>{
        c.classList.remove('pop');
        c.style.animationDelay = (i++*60)+'ms';
        void c.offsetWidth;
        c.classList.add('pop');
        setTimeout(()=>{ c.classList.remove('pop'); c.style.animationDelay=''; }, 900);
      });
    }, 30);
  });
});
