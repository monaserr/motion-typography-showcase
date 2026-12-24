// KOVA® — motion & interaction layer
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Mobile menu */
const menuBtn = $('#menuBtn'), nav = $('#mainNav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
$$('#mainNav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
}));

/* Seamless marquee: duplicate content until it covers 2× viewport */
const track = $('#marqueeTrack');
while (track.scrollWidth < window.innerWidth * 2) track.innerHTML += track.innerHTML;
track.innerHTML += track.innerHTML;

/* Scroll reveal */
const io = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty('--rd', Math.min(i, 5) * 80 + 'ms');
    e.target.classList.add('visible'); io.unobserve(e.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach(el => io.observe(el));

/* Animated counters */
const animateCounter = el => {
  const target = +el.dataset.target;
  if (reducedMotion) { el.textContent = target; return; }
  const dur = 1500, start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const cio = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { animateCounter(e.target); cio.unobserve(e.target); }
}), { threshold: 0.5 });
$$('.counter').forEach(el => cio.observe(el));

/* Work filter */
const projects = $$('.project'), empty = $('#workEmpty');
$$('.filter').forEach(btn => btn.addEventListener('click', () => {
  $$('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  let shown = 0;
  projects.forEach(p => {
    const match = f === 'all' || p.dataset.cat === f;
    p.classList.toggle('hide', !match);
    if (match) {
      p.classList.add('visible');
      if (!reducedMotion) {
        p.classList.remove('pop'); void p.offsetWidth;
        p.style.animationDelay = shown * 70 + 'ms'; p.classList.add('pop');
      }
      shown++;
    }
  });
  empty.hidden = shown > 0;
}));

/* Capabilities accordion */
$$('.cap').forEach(cap => {
  const btn = $('.cap-btn', cap), body = $('.cap-body', cap);
  btn.addEventListener('click', () => {
    const open = cap.classList.contains('open');
    $$('.cap.open').forEach(c => { c.classList.remove('open'); $('.cap-body', c).style.maxHeight = '0'; $('.cap-btn', c).setAttribute('aria-expanded', 'false'); });
    if (!open) { cap.classList.add('open'); body.style.maxHeight = body.scrollHeight + 'px'; btn.setAttribute('aria-expanded', 'true'); }
  });
});

/* Magnetic buttons + custom cursor (fine pointers, motion allowed only) */
if (finePointer && !reducedMotion) {
  $$('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.28}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
  const cursor = $('#cursor');
  let cx = -50, cy = -50, tx = -50, ty = -50;
  window.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
  (function loop() {
    cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
  $$('a, button, .thumb').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
  });
}

/* Hero parallax on tiles */
if (finePointer && !reducedMotion) {
  const strip = $('.hero-strip');
  strip.addEventListener('mousemove', e => {
    const r = strip.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    $$('.tile', strip).forEach((t, i) => { t.style.translate = `${x * (i % 2 ? -10 : 10)}px 0`; });
  });
  strip.addEventListener('mouseleave', () => $$('.tile', strip).forEach(t => { t.style.translate = ''; }));
}

/* CTA form validation */
$('#ctaForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, msg = $('#formMsg');
  const email = f.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'Please enter a valid email so we can reply.';
    msg.className = 'form-msg err'; return;
  }
  msg.textContent = `Got it — we’ll write to ${email} within two working days to set up your intro call.`;
  msg.className = 'form-msg ok';
  f.reset();
});

$('#year').textContent = new Date().getFullYear();
$('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

/* Scroll progress bar + hero type drift/fade on scroll (rAF-throttled) */
const progress = document.createElement('div');
progress.className = 'scroll-progress'; progress.setAttribute('aria-hidden', 'true');
document.body.appendChild(progress);
const mega = $('.mega');
let scrollTick = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  if (!reducedMotion && window.scrollY < window.innerHeight) {
    mega.style.transform = `translateY(${window.scrollY * 0.14}px)`;
    mega.style.opacity = Math.max(0.15, 1 - window.scrollY / (window.innerHeight * 0.95));
  }
  scrollTick = false;
}
window.addEventListener('scroll', () => {
  if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

/* Magnetic pull on the giant CTA text */
if (finePointer && !reducedMotion) {
  const ctaText = $('.magnetic-text');
  ctaText.addEventListener('mousemove', e => {
    const r = ctaText.getBoundingClientRect();
    ctaText.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.06}px, ${(e.clientY - r.top - r.height / 2) * 0.12}px)`;
  });
  ctaText.addEventListener('mouseleave', () => { ctaText.style.transform = ''; });
}
