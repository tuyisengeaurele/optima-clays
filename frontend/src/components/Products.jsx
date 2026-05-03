import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, productFilters } from '../data/products';
import ImagePlaceholder from './ImagePlaceholder';

const badgeStyles = {
  orange: { background: 'var(--orange)', color: '#fff' },
  blue:   { background: 'var(--blue)',   color: '#fff' },
  earth:  { background: 'var(--earth)',  color: '#fff' },
};

function ProductCard({ product, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="card cursor-pointer group"
      onClick={() => onClick(product)}
    >
      {/* Image */}
      <div className="relative">
        <ImagePlaceholder label={product.name} aspectRatio="aspect-[4/3]" className="rounded-b-none" />
        <span
          className="absolute top-3 left-3 text-xs font-head font-bold px-2.5 py-1 rounded-full"
          style={badgeStyles[product.badgeColor]}
        >
          {product.badge}
        </span>
        <div
          className="absolute inset-0 rounded-t-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ background: 'rgba(30,122,194,0.75)' }}
        >
          <span className="text-white font-head font-semibold text-sm flex items-center gap-2">
            View Details
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-head font-bold text-base mb-1" style={{ color: 'var(--dark)' }}>{product.name}</h3>
        <p className="text-xs mb-3 leading-relaxed" style={{ color: '#6B7280' }}>{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-head font-semibold px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(30,122,194,0.08)', color: 'var(--blue)' }}>
            {product.dimensions}
          </span>
          <span className="text-xs capitalize font-medium" style={{ color: '#9CA3AF' }}>{product.category}</span>
        </div>
      </div>
    </motion.div>
  );
}

function Modal({ product, onClose }) {
  if (!product) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
          className="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          <div className="relative">
            <ImagePlaceholder label={product.name} aspectRatio="aspect-[16/7]" className="rounded-b-none" />
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md transition-colors hover:bg-gray-100"
            >
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#333" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <span
              className="absolute top-3 left-3 text-xs font-head font-bold px-2.5 py-1 rounded-full"
              style={badgeStyles[product.badgeColor]}
            >
              {product.badge}
            </span>
          </div>

          <div className="p-6">
            <h3 className="font-head font-bold text-xl mb-2" style={{ color: 'var(--dark)' }}>{product.name}</h3>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#6B7280' }}>{product.description}</p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-2 mb-5">
              {product.specs.map((s, i) => (
                <div key={i} className="rounded-lg p-3" style={{ background: 'var(--cream)' }}>
                  <p className="text-xs font-head font-semibold mb-0.5" style={{ color: 'var(--blue)' }}>{s.label}</p>
                  <p className="text-sm font-medium" style={{ color: 'var(--dark)' }}>{s.value}</p>
                </div>
              ))}
            </div>

            {/* Uses */}
            <p className="text-xs font-head font-semibold uppercase tracking-wide mb-2" style={{ color: '#9CA3AF' }}>
              Common Uses
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {product.uses.map((u, i) => (
                <span key={i} className="text-xs px-3 py-1.5 rounded-full font-medium"
                  style={{ background: 'rgba(30,122,194,0.08)', color: 'var(--blue)' }}>
                  {u}
                </span>
              ))}
            </div>

            <a
              href={`https://wa.me/250788640901?text=Hi, I'm interested in ${encodeURIComponent(product.name)}. Can you provide more info?`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full justify-center"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.134.557 4.135 1.535 5.876L.057 23.629a.5.5 0 00.614.614l5.753-1.478A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
              </svg>
              Enquire on WhatsApp
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Products() {
  const [filter, setFilter]   = useState('all');
  const [selected, setSelected] = useState(null);

  const visible = filter === 'all' ? products : products.filter(p => p.category === filter);

  return (
    <section id="products" className="bg-white">
      <div className="container-custom py-20 md:py-28">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-tag">Our Products</span>
          <h2 className="section-title mb-3">
            Bricks for every <span style={{ color: 'var(--blue)' }}>project</span>
          </h2>
          <p className="text-sm md:text-base max-w-lg mx-auto" style={{ color: '#6B7280' }}>
            From standard load-bearing bricks to specialty landscape blocks — all kiln-fired, all quality-tested.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {productFilters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="px-5 py-2 rounded-full text-sm font-head font-semibold transition-all duration-200"
              style={filter === f.key
                ? { background: 'var(--blue)', color: '#fff', boxShadow: '0 4px 12px rgba(30,122,194,0.3)' }
                : { background: 'var(--cream)', color: 'var(--dark)' }
              }
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map(p => (
            <ProductCard key={p.id} product={p} onClick={setSelected} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <p className="text-sm mb-4" style={{ color: '#6B7280' }}>Need a large quantity? We offer competitive bulk pricing.</p>
          <a
            href="https://wa.me/250788640901?text=Hi, I'd like to request a bulk quote."
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Request Bulk Quote
          </a>
        </div>
      </div>

      <Modal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
