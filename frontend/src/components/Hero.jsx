import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: 10, suffix: '+', label: 'Products' },
  { value: 100, suffix: '%', label: 'Quality Assured' },
  { label: 'Rwanda Based', icon: true },
];

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const step = target / 50;
      const timer = setInterval(() => {
        start += step;
        if (start >= target) { setCount(target); clearInterval(timer); }
        else setCount(Math.floor(start));
      }, 30);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current || window.innerWidth < 768) return;
      containerRef.current.style.transform = `translateY(${window.scrollY * 0.35}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div ref={containerRef} className="absolute inset-0 will-change-transform">
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, #0a0f1e 0%, #1A1A2E 45%, #1a3a5c 100%)',
        }} />
        {/* Subtle brick texture overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-bricks" x="0" y="0" width="80" height="40" patternUnits="userSpaceOnUse">
              <rect x="1" y="1" width="76" height="18" rx="1" fill="white" />
              <rect x="41" y="21" width="38" height="18" rx="1" fill="white" />
              <rect x="1"  y="21" width="36" height="18" rx="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-bricks)" />
        </svg>
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: 'var(--blue)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: 'var(--orange)' }} />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-head font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(30,122,194,0.2)', border: '1px solid rgba(79,160,216,0.3)', color: 'rgba(255,255,255,0.85)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-slow" style={{ background: 'var(--orange)' }} />
            Rwanda's Premier Brick Manufacturer
          </motion.span>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-head font-extrabold leading-[1.1] text-white mb-6">
            Quality Bricks,{' '}
            <span
              className="inline-block"
              style={{ background: 'linear-gradient(135deg, var(--orange-light), var(--orange))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              Built to Last.
            </span>
          </h1>

          <p className="text-base md:text-lg mb-10 max-w-xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Kiln-fired clay bricks from Nyamabuye, Rwanda. Trusted by builders, contractors, and developers across the country.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-14">
            <button onClick={() => handleNav('products')} className="btn-primary">
              View Products
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button onClick={() => handleNav('contact')} className="btn-outline">
              Get a Quote
            </button>
            <a
              href="https://wa.me/250788640901"
              target="_blank"
              rel="noreferrer"
              className="btn-outline flex items-center gap-2"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.134.557 4.135 1.535 5.876L.057 23.629a.5.5 0 00.614.614l5.753-1.478A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 sm:gap-10">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex flex-col"
              >
                <span className="text-2xl md:text-3xl font-head font-extrabold" style={{ color: 'var(--orange-light)' }}>
                  {s.icon ? (
                    <span className="flex items-center gap-1.5">
                      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      RW
                    </span>
                  ) : (
                    <Counter target={s.value} suffix={s.suffix} />
                  )}
                </span>
                <span className="text-xs font-head tracking-wide mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-xs font-head tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-0.5 h-6 rounded-full"
          style={{ background: 'rgba(255,255,255,0.25)' }}
        />
      </motion.div>
    </section>
  );
}
