import { useEffect, useRef, useState } from 'react';
import { heroTiles, projects, stats, capabilities, steps } from '../data.js';
import { finePointer, reducedMotion, useMagnetic, useReveal } from '../hooks.js';
import { MagneticButton } from './Chrome.jsx';

const wrap = 'mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-16';
const eyebrow = 'mb-5 text-[.76rem] font-bold uppercase tracking-[.22em] text-lime2';

export function Hero() {
  const megaRef = useRef(null);
  const stripRef = useRef(null);

  /* Hero type drifts/fades on scroll */
  useEffect(() => {
    if (reducedMotion()) return;
    let tick = false;
    const onScroll = () => {
      const el = megaRef.current;
      if (el && window.scrollY < window.innerHeight) {
        el.style.transform = `translateY(${window.scrollY * 0.14}px)`;
        el.style.opacity = Math.max(0.15, 1 - window.scrollY / (window.innerHeight * 0.95));
      }
      tick = false;
    };
    const handler = () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  /* Tile parallax on mouse move */
  const onStripMove = (e) => {
    if (!finePointer() || reducedMotion()) return;
    const strip = stripRef.current;
    const r = strip.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    [...strip.children].forEach((t, i) => { t.style.translate = `${x * (i % 2 ? -10 : 10)}px 0`; });
  };
  const onStripLeave = () => {
    [...stripRef.current.children].forEach((t) => { t.style.translate = ''; });
  };

  return (
    <section className={`${wrap} pt-10 sm:pt-16 lg:pt-24`}>
      <p className="fade-up mb-6 text-[.78rem] uppercase tracking-[.24em] text-muted" style={{ animationDelay: '.05s' }}>
        Independent design studio — est. 2019
      </p>
      <h1 ref={megaRef} className="mega-type font-display font-black uppercase will-change-transform">
        <span className="mega-line"><span>WE MAKE</span></span>
        <span className="mega-line"><span className="text-outline">BRANDS</span></span>
        <span className="mega-line">
          <span>MOVE<em className="not-italic text-lime2">.</em></span>
          <span className="hero-badge ml-8 hidden align-middle font-body text-base font-bold normal-case tracking-[.08em] text-lime2 md:inline-block">
            <span className="inline-block rounded-full border-[1.5px] border-lime2 px-6 py-3">▶ Showreel ’26</span>
          </span>
        </span>
      </h1>
      <div className="fade-up mb-12 mt-10 flex flex-wrap items-end justify-between gap-8" style={{ animationDelay: '.55s' }}>
        <p className="max-w-xl text-lg text-muted sm:text-xl">
          Identities, films and interactive experiences with a pulse. We choreograph type, image and code so your brand is impossible to scroll past.
        </p>
        <div className="flex flex-wrap gap-3">
          <MagneticButton href="#work">Featured work ↓</MagneticButton>
          <MagneticButton href="#capabilities" variant="ghost">What we do</MagneticButton>
        </div>
      </div>
      <div ref={stripRef} onMouseMove={onStripMove} onMouseLeave={onStripLeave}
           className="grid grid-cols-2 gap-3 pb-12 sm:gap-4 lg:grid-cols-[1.2fr_.8fr_1.2fr_.8fr] lg:pb-14">
        {heroTiles.map((tile, i) => (
          <div key={tile.src}
               className="photo-card photo-shade fade-up relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-2xl p-4 font-bold tracking-wide transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-[.5deg] sm:min-h-[170px] sm:rounded-[20px] sm:p-6 lg:min-h-[190px]"
               style={{ animationDelay: `${0.68 + i * 0.1}s`, background: '#1c1c22' }}>
            <img src={tile.src} alt={tile.alt} width="1400" height="933"
                 className="absolute inset-0 h-full w-full object-cover" />
            {tile.aa ? (
              <span aria-hidden="true" className="relative z-[2] m-auto font-display text-6xl font-black leading-none text-white [text-shadow:0_4px_30px_rgba(0,0,0,.5)] sm:text-[5.5rem]">Aa</span>
            ) : (
              <span className={`relative z-[2] whitespace-pre-line [text-shadow:0_2px_18px_rgba(0,0,0,.55)] ${tile.big ? 'font-display text-lg font-black leading-[1.05] sm:text-[1.6rem]' : 'text-[.82rem] sm:text-base'}`}>
                {tile.label}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Marquee() {
  const phrase = 'MOTION ✦ BRANDING ✦ FILM ✦ INTERACTIVE ✦ TYPE ✦ 3D ✦ ';
  return (
    <div className="marquee -rotate-[1.2deg] scale-[1.02] overflow-hidden bg-lime2 py-4 text-[#111]" aria-hidden="true">
      <div className="marquee-track flex w-max whitespace-nowrap font-display text-xl font-black tracking-[.04em] sm:text-2xl">
        <span>{phrase.repeat(4)}</span>
        <span>{phrase.repeat(4)}</span>
      </div>
    </div>
  );
}

const filters = [['all', 'All work'], ['branding', 'Branding'], ['motion', 'Motion'], ['digital', 'Digital']];

export function Work() {
  const [filter, setFilter] = useState('all');
  const ref = useReveal([filter]);
  const shown = projects.filter((p) => filter === 'all' || p.cat === filter);
  return (
    <section id="work" ref={ref} className={`${wrap} py-16 sm:py-24 lg:py-32`}>
      <div className="group/head reveal">
        <p className={eyebrow}>( 01 ) — Selected projects 2023–2026</p>
        <h2 className="section-type mb-10 font-display font-black uppercase">
          FEATURED<br /><span className="text-outline">WORK</span>
        </h2>
      </div>
      <div className="mb-9 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
        {filters.map(([value, label]) => (
          <button key={value} onClick={() => setFilter(value)}
                  className={`min-h-[44px] rounded-full border-[1.5px] px-5 py-2.5 text-[.9rem] font-bold transition active:scale-95 sm:px-6 ${
                    filter === value
                      ? 'border-lime2 bg-lime2 text-[#111]'
                      : 'border-line text-ink hover:border-lime2 hover:text-lime2'}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-7 md:grid-cols-2">
        {shown.map((p, i) => (
          <article key={`${filter}-${p.id}`} className="project pop" style={{ animationDelay: `${i * 70}ms` }}>
            <a href="#work" className="block" onClick={(e) => e.preventDefault()}>
              <div className={`thumb photo-card photo-shade relative flex items-center justify-center overflow-hidden rounded-[18px] transition-transform duration-300 hover:scale-[.985] sm:rounded-3xl ${p.wide ? 'min-h-[260px] sm:min-h-[400px]' : 'min-h-[240px] sm:min-h-[340px]'}`}
                   style={{ background: 'linear-gradient(150deg,#232329,#121215)' }}>
                <img src={p.src} alt={p.alt} width="1400" height="933" loading="lazy"
                     className="absolute inset-0 h-full w-full object-cover" />
                <span className={`thumb-word relative z-[2] max-w-full px-4 text-center text-[clamp(2rem,11vw,2.8rem)] font-black tracking-tight text-white sm:text-[clamp(2.6rem,6vw,5rem)] ${p.serif ? 'font-serif font-normal italic' : 'font-display'}`}>
                  {p.word}
                </span>
                {p.play && (
                  <span className="absolute bottom-5 right-5 z-[2] grid h-[58px] w-[58px] place-items-center rounded-full border-[1.5px] border-white/60 bg-black/45 text-white transition group-hover:bg-lime2">
                    ▶
                  </span>
                )}
              </div>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="min-w-0 font-display text-[1.35rem] font-bold">{p.title}</h3>
                <span className="whitespace-nowrap text-[.85rem] font-bold uppercase tracking-[.08em] text-lime2">{p.meta}</span>
              </div>
              <p className="mt-1.5 max-w-xl text-muted">{p.text}</p>
            </a>
          </article>
        ))}
      </div>
      {shown.length === 0 && (
        <p className="py-12 text-center text-muted">No projects in this category yet — try another filter.</p>
      )}
    </section>
  );
}

function Counter({ target, suffix }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      if (reducedMotion()) { setValue(target); return; }
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1500, 1);
        setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return (
    <strong ref={ref} className="block font-display text-[clamp(2.6rem,5.5vw,4.4rem)] font-black leading-none text-lime2">
      <span className="counter">{value}</span>{suffix}
    </strong>
  );
}

export function Studio() {
  const ref = useReveal();
  return (
    <section id="studio" ref={ref} className="border-y border-line bg-panel">
      <div className={`${wrap} py-16 sm:py-24 lg:py-32`}>
        <div className="reveal">
          <p className={eyebrow}>( 02 ) — The studio</p>
          <h2 className="section-type mb-10 font-display font-black uppercase">
            SMALL TEAM.<br /><span className="text-lime2">LOUD</span> OUTPUT.
          </h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <p className="reveal text-[clamp(1.4rem,2.6vw,2rem)] font-medium leading-[1.4]">
            KOVA is twelve designers, animators and creative developers who believe a brand is not a logo — it is how it{' '}
            <em className="italic text-lime2">moves</em>, sounds and behaves in the half-second someone gives it.
          </p>
          <div className="reveal grid content-start gap-5 text-[1.05rem] text-muted">
            <p>We work directly with founders and marketing teams, no account-manager telephone game. Strategy, design and build happen in one room, so the idea you approve is the thing that ships.</p>
            <p>From a festival title sequence to a full identity system, every project gets the same obsession: type with intent, motion with meaning, and craft you can feel.</p>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-line pt-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="reveal">
              <Counter target={s.target} suffix={s.suffix} />
              <span className="text-[.92rem] text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Capabilities() {
  const [open, setOpen] = useState(-1);
  const ref = useReveal();
  return (
    <section id="capabilities" ref={ref} className={`${wrap} py-16 sm:py-24 lg:py-32`}>
      <div className="group/head reveal">
        <p className={eyebrow}>( 03 ) — Capabilities</p>
        <h2 className="section-type mb-10 font-display font-black uppercase">
          WHAT WE<br /><span className="text-outline">DO BEST</span>
        </h2>
      </div>
      <div className="border-t border-line">
        {capabilities.map((cap, i) => {
          const isOpen = open === i;
          return (
            <div key={cap.title} className="reveal border-b border-line">
              <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group flex w-full items-center gap-4 px-1 py-6 text-left sm:gap-10 sm:py-7">
                <span className="font-bold text-lime2">0{i + 1}</span>
                <span className="min-w-0 flex-1 break-words font-display text-[clamp(1.55rem,4.5vw,3.2rem)] font-black uppercase leading-tight tracking-tight transition duration-300 group-hover:translate-x-3 group-hover:text-lime2">
                  {cap.title}
                </span>
                <span className={`text-[2rem] font-light leading-none text-lime2 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
                   style={{ maxHeight: isOpen ? '320px' : '0' }}>
                <p className="max-w-2xl px-1 pb-4 text-muted">{cap.text}</p>
                <ul className="flex flex-wrap gap-2.5 px-1 pb-8">
                  {cap.chips.map((chip) => (
                    <li key={chip} className="rounded-full border border-line px-4 py-1.5 text-[.85rem] font-medium">{chip}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Process() {
  const ref = useReveal();
  return (
    <section ref={ref} className={`${wrap} pb-16 sm:pb-24 lg:pb-32`}>
      <p className={`${eyebrow} reveal`}>( 04 ) — How it works</p>
      <div className="mt-2 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <div key={step.n} className="group reveal rounded-[22px] border border-line bg-panel p-6 transition duration-300 hover:-translate-y-1.5 hover:border-lime2 sm:p-8">
            <span className="mb-4 block font-display text-[2.2rem] font-black leading-none text-transparent transition duration-300 group-hover:-translate-y-[3px] group-hover:text-lime2 [-webkit-text-stroke:1.5px_#c8f04a]">
              {step.n}
            </span>
            <h3 className="mb-2 font-display text-[1.3rem] font-bold">{step.title}</h3>
            <p className="text-[.95rem] text-muted">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Cta() {
  const ref = useReveal();
  const megaRef = useMagnetic(0.06);
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [msg, setMsg] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setMsg({ ok: false, text: 'Please enter a valid email so we can reply.' });
      return;
    }
    setMsg({ ok: true, text: `Got it — we’ll write to ${value} within two working days to set up your intro call.` });
    setEmail(''); setBudget('');
  };

  const field = 'min-h-[52px] w-full rounded-full border-[1.5px] border-line bg-panel px-6 py-3.5 font-medium text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-lime2 sm:w-auto sm:min-w-[280px]';
  return (
    <section id="contact" ref={ref}
             className="border-t border-line bg-[radial-gradient(800px_400px_at_50%_0%,rgba(200,240,74,.12),transparent)] px-5 py-16 text-center sm:px-8 sm:py-24 lg:py-32">
      <p className={`${eyebrow} reveal !mb-2`}>Got something brewing?</p>
      <h2 className="cta-type reveal font-display font-black uppercase">
        <a ref={megaRef} href="mailto:hello@kova-studio.example"
           className="magnetic inline-block transition-transform duration-300 hover:-rotate-1 hover:scale-[1.03]">
          LET’S TALK<span className="text-lime2">↗</span>
        </a>
      </h2>
      <form onSubmit={submit} noValidate
            className="reveal mx-auto mt-12 flex max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
        <input name="email" type="email" placeholder="your@email.com" aria-label="Your email" required
               value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
        <select name="budget" aria-label="Project budget" value={budget}
                onChange={(e) => setBudget(e.target.value)} className={field}>
          <option value="">Budget range</option>
          <option>Under $5k</option>
          <option>$5k – $15k</option>
          <option>$15k – $40k</option>
          <option>$40k+</option>
        </select>
        <button type="submit"
                className="magnetic min-h-[52px] rounded-full border-[1.5px] border-lime2 bg-lime2 px-7 py-3.5 font-bold text-[#111] transition hover:border-ink hover:bg-ink">
          Request intro call
        </button>
      </form>
      <p role="status" className={`mt-5 min-h-[1.5em] font-semibold ${msg ? (msg.ok ? 'text-lime2' : 'text-[#ff9d7a]') : ''}`}>
        {msg?.text ?? ''}
      </p>
    </section>
  );
}
