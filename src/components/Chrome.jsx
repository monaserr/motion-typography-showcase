import { useEffect, useRef, useState } from 'react';
import { finePointer, reducedMotion, useMagnetic } from '../hooks.js';

export function MagneticButton({ href, children, variant = 'lime', className = '' }) {
  const ref = useMagnetic(0.28);
  const styles = variant === 'lime'
    ? 'bg-lime2 border-lime2 text-[#111] hover:bg-ink hover:border-ink'
    : 'border-ink text-ink hover:bg-ink hover:text-[#111]';
  return (
    <a ref={ref} href={href}
       className={`magnetic inline-block rounded-full border-[1.5px] px-7 py-3.5 font-bold text-[.95rem] ${styles} ${className}`}>
      {children}
    </a>
  );
}

export function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || reducedMotion()) return;
    let cx = -60, cy = -60, tx = -60, ty = -60, raf;
    const move = (e) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const over = (e) => { if (e.target.closest('a, button, .thumb')) el.classList.add('grow'); };
    const out = (e) => { if (e.target.closest('a, button, .thumb')) el.classList.remove('grow'); };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseout', out);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="cursor-dot" aria-hidden="true" style={{ transform: 'translate3d(-60px,-60px,0)' }} />;
}

export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let tick = false;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      tick = false;
    };
    const handler = () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } };
    window.addEventListener('scroll', handler, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const links = [['#work', 'Work'], ['#studio', 'Studio'], ['#capabilities', 'Capabilities']];
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-16">
        <a href="#top" className="font-display text-[1.7rem] font-black tracking-tight">
          KOVA<sup className="text-[.55em] text-lime2">®</sup>
        </a>
        <p className="hidden text-[.75rem] uppercase leading-relaxed tracking-[.18em] text-muted lg:block">
          Motion · Brand · Digital<br />Cairo — Worldwide
        </p>
        <button className="grid min-h-[44px] min-w-[44px] place-items-center md:hidden"
                aria-expanded={open} aria-controls="mainNav" aria-label="Toggle menu"
                onClick={() => setOpen(!open)}>
          <span className="block">
            <span className="mb-[7px] block h-[2px] w-7 bg-ink" />
            <span className="block h-[2px] w-7 bg-ink" />
          </span>
        </button>
        <nav id="mainNav" className="hidden items-center gap-9 font-medium md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="nav-link py-1">{label}</a>
          ))}
          <MagneticButton href="#contact">Start a project ↗</MagneticButton>
        </nav>
      </div>
      {open && (
        <nav className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-panel px-5 pb-8 pt-4 md:hidden">
          <div className="flex flex-col items-start gap-2 font-medium">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="py-2.5 text-lg" onClick={() => setOpen(false)}>{label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}
               className="mt-3 inline-block rounded-full border-[1.5px] border-lime2 bg-lime2 px-7 py-3.5 font-bold text-[#111]">
              Start a project ↗
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1500px] flex-col items-start gap-4 px-5 py-8 text-[.9rem] text-muted sm:px-8 md:flex-row md:flex-wrap md:items-center md:justify-between lg:px-16">
        <a href="#top" className="font-display text-[1.7rem] font-black tracking-tight text-ink">
          KOVA<sup className="text-[.55em] text-lime2">®</sup>
        </a>
        <nav className="flex flex-wrap gap-x-7 gap-y-2 font-medium text-ink">
          <a className="hover:text-lime2" href="#work">Work</a>
          <a className="hover:text-lime2" href="#studio">Studio</a>
          <a className="hover:text-lime2" href="#capabilities">Capabilities</a>
          <a className="hover:text-lime2" href="#contact">Contact</a>
        </nav>
        <p>© {new Date().getFullYear()} KOVA Studio — Cairo / Remote worldwide</p>
        <p className="text-[.72rem] font-bold uppercase tracking-[.28em]">
          Powered by{' '}
          <a href="https://www.linkedin.com/in/mohamed-nasser-9588a533b" target="_blank" rel="noopener noreferrer"
             className="ml-1 tracking-[.34em] text-lime2 underline-offset-4 hover:underline">
            MNX
          </a>
        </p>
        <button aria-label="Back to top"
                onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })}
                className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-line text-lg text-ink transition hover:border-lime2 hover:bg-lime2 hover:text-[#111]">
          ↑
        </button>
      </div>
    </footer>
  );
}
