import { motion } from 'framer-motion';
import ImagePlaceholder from './ImagePlaceholder';

const pillars = [
  {
    title: 'Our Mission',
    desc: 'Supply Rwanda\'s construction industry with consistently high-quality, affordable kiln-fired clay bricks — on time, every time.',
    color: 'var(--blue)',
  },
  {
    title: 'Our Vision',
    desc: 'To be Rwanda\'s most trusted name in clay brick manufacturing, known for quality, reliability, and sustainable practices.',
    color: 'var(--orange)',
  },
  {
    title: 'Our Values',
    desc: 'Quality without compromise. Integrity in every deal. Community at our core.',
    color: 'var(--earth)',
  },
];

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--cream)' }}>
      <div className="container-custom py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — image + contact card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
            className="relative"
          >
            <ImagePlaceholder label="Factory — Nyamabuye" aspectRatio="aspect-[4/3]" className="w-full shadow-2xl" />

            {/* Location badge */}
            <div
              className="absolute -bottom-5 -right-4 md:-right-8 flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-xl"
              style={{ border: '1px solid rgba(0,0,0,0.06)' }}
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(30,122,194,0.1)' }}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="var(--blue)" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-head font-bold" style={{ color: 'var(--dark)' }}>Nyamabuye, Rwanda</p>
                <p className="text-xs" style={{ color: 'var(--gray, #6B7280)' }}>WQ78+8VQ</p>
              </div>
            </div>
          </motion.div>

          {/* Right — story + pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
          >
            <span className="section-tag">About Us</span>
            <h2 className="section-title mb-5">
              Built on Rwandan soil.<br />
              <span style={{ color: 'var(--blue)' }}>Made to build Rwanda.</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-3" style={{ color: '#5a5a70' }}>
              Optima Clays Ltd is a Rwandan-owned brick manufacturer based in Nyamabuye. We combine traditional clay craftsmanship with modern kiln-firing technology to produce bricks that meet the demands of today's construction projects.
            </p>
            <p className="text-sm md:text-base leading-relaxed mb-8" style={{ color: '#5a5a70' }}>
              From single homes to large commercial developments, our products are trusted by contractors and developers who demand reliability and consistency on every delivery.
            </p>

            {/* Pillars */}
            <div className="flex flex-col gap-4">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white"
                  style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.04)' }}
                >
                  <div className="w-1 self-stretch rounded-full shrink-0" style={{ background: p.color }} />
                  <div>
                    <h4 className="font-head font-bold text-sm mb-1" style={{ color: 'var(--dark)' }}>{p.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: '#6B7280' }}>{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map link */}
            <a
              href="https://maps.google.com/?q=WQ78%2B8VQ+Nyamabuye+Rwanda"
              target="_blank"
              rel="noreferrer"
              className="btn-blue mt-8 inline-flex text-sm"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20.25l-3.75-3.75m0 0L9 12.75m-3.75 3.75H21M15 3.75l3.75 3.75m0 0L15 11.25m3.75-3.75H3" />
              </svg>
              View on Map
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
