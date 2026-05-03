import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryItems, galleryFilters } from '../data/gallery';

function PlaceholderTile({ item, onClick }) {
  const heightClass = item.size === 'tall' ? 'row-span-2' : '';
  const colClass    = item.size === 'wide' ? 'col-span-2 sm:col-span-1 lg:col-span-2' : '';

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative group cursor-pointer overflow-hidden rounded-xl ${heightClass} ${colClass}`}
      style={{ minHeight: item.size === 'tall' ? '360px' : '180px' }}
      onClick={() => onClick(item)}
    >
      {/* Background */}
      <div className="absolute inset-0" style={{
        background: `linear-gradient(135deg, hsl(${210 + item.id * 15}, 30%, 15%) 0%, hsl(${200 + item.id * 10}, 25%, 22%) 100%)`,
      }} />
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`gp-${item.id}`} x="0" y="0" width="60" height="30" patternUnits="userSpaceOnUse">
            <rect x="1" y="1" width="56" height="13" rx="1" fill="white" />
            <rect x="31" y="16" width="28" height="13" rx="1" fill="white" />
            <rect x="1" y="16" width="26" height="13" rx="1" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#gp-${item.id})`} />
      </svg>

      {/* Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-250"
        style={{ background: 'rgba(30,122,194,0.65)' }}>
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
        </svg>
        <span className="text-white text-xs font-head font-semibold">View</span>
      </div>

      {/* Label */}
      <div className="absolute bottom-0 left-0 right-0 p-3"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)' }}>
        <p className="text-white text-xs font-head font-semibold">{item.title}</p>
        <p className="text-xs capitalize mt-0.5" style={{ color: 'rgba(255,255,255,0.55)' }}>{item.category}</p>
      </div>
    </motion.div>
  );
}

function Lightbox({ item, items, onClose, onPrev, onNext }) {
  if (!item) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.9)' }}
      onClick={onClose}
    >
      <button
        onClick={e => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
      >
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <motion.div
        key={item.id}
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative max-w-2xl w-full mx-14"
        onClick={e => e.stopPropagation()}
      >
        {/* Placeholder */}
        <div className="rounded-2xl overflow-hidden" style={{
          aspectRatio: '16/9',
          background: `linear-gradient(135deg, hsl(${210 + item.id * 15}, 30%, 12%) 0%, hsl(${200 + item.id * 10}, 25%, 18%) 100%)`,
        }}>
          <svg className="w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="lb-bricks" x="0" y="0" width="80" height="40" patternUnits="userSpaceOnUse">
                <rect x="1" y="1" width="76" height="18" rx="1" fill="white" />
                <rect x="41" y="21" width="38" height="18" rx="1" fill="white" />
                <rect x="1" y="21" width="36" height="18" rx="1" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#lb-bricks)" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909" />
            </svg>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Photo coming soon</p>
          </div>
        </div>
        <div className="text-center mt-4">
          <p className="font-head font-semibold text-white">{item.title}</p>
          <p className="text-xs capitalize mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.category}</p>
        </div>
      </motion.div>

      <button
        onClick={e => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
      >
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
      >
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </motion.div>
  );
}

export default function Gallery() {
  const [filter, setFilter]     = useState('all');
  const [selected, setSelected] = useState(null);

  const visible = filter === 'all' ? galleryItems : galleryItems.filter(i => i.category === filter);
  const selectedIdx = selected ? visible.findIndex(i => i.id === selected.id) : -1;

  const goPrev = () => {
    const idx = (selectedIdx - 1 + visible.length) % visible.length;
    setSelected(visible[idx]);
  };
  const goNext = () => {
    const idx = (selectedIdx + 1) % visible.length;
    setSelected(visible[idx]);
  };

  return (
    <section id="gallery" style={{ background: 'var(--dark)' }}>
      <div className="container-custom py-20 md:py-28">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold font-head uppercase tracking-widest px-3 py-1 rounded-full mb-3"
            style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}>
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-head text-white mb-3">
            See it for yourself
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Our manufacturing process, facility, and finished products.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {galleryFilters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="px-5 py-2 rounded-full text-sm font-head font-semibold transition-all duration-200"
              style={filter === f.key
                ? { background: 'var(--blue)', color: '#fff' }
                : { background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)' }
              }
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-[180px]">
          {visible.map(item => (
            <PlaceholderTile key={item.id} item={item} onClick={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <Lightbox
            item={selected}
            items={visible}
            onClose={() => setSelected(null)}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
