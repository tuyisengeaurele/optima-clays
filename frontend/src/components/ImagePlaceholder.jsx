const BrickPattern = () => (
  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="bricks" x="0" y="0" width="60" height="30" patternUnits="userSpaceOnUse">
        <rect x="0"  y="0"  width="58" height="13" rx="1" fill="rgba(255,255,255,0.06)" />
        <rect x="30" y="16" width="28" height="13" rx="1" fill="rgba(255,255,255,0.06)" />
        <rect x="0"  y="16" width="26" height="13" rx="1" fill="rgba(255,255,255,0.06)" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#bricks)" />
  </svg>
);

export default function ImagePlaceholder({ label = 'Image coming soon', className = '', aspectRatio = 'aspect-video' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl flex flex-col items-center justify-center ${aspectRatio} ${className}`}
      style={{ background: 'linear-gradient(135deg, #1A1A2E 0%, #2D2D44 100%)' }}
    >
      <BrickPattern />
      <div className="relative z-10 text-center px-4">
        <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ background: 'rgba(30,122,194,0.2)', border: '1.5px solid rgba(30,122,194,0.4)' }}>
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="rgba(79,160,216,0.9)" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 19.5h18M3 4.5h18" />
          </svg>
        </div>
        <p className="text-xs font-head font-medium tracking-wide" style={{ color: 'rgba(255,255,255,0.45)' }}>
          {label}
        </p>
      </div>
    </div>
  );
}
