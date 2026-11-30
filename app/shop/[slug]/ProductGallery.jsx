'use client';
import { useState } from 'react';

// Cover plus sample pages from the printable. Click a thumbnail to view it larger.
export default function ProductGallery({ name, images }) {
  const [i, setI] = useState(0);
  const labels = ['Cover', 'Sample page 1', 'Sample page 2', 'Sample page 3'];
  return (
    <div className="stack" style={{ gap: 14 }}>
      <div className="img-ph" style={{ aspectRatio: '4 / 5', padding: 28 }}>
        <img
          src={images[i]}
          alt={`${name}: ${labels[i] || `image ${i + 1}`}`}
          style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 10px 20px rgba(42,41,36,.2))', background: 'transparent' }}
        />
      </div>
      {images.length > 1 && (
        <div className="grid" style={{ gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))`, gap: 12 }}>
          {images.map((src, n) => (
            <button
              key={src}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show ${labels[n] || `image ${n + 1}`}`}
              aria-pressed={n === i}
              style={{ aspectRatio: '1', padding: 8, background: 'var(--linen)', border: n === i ? '2px solid var(--green)' : '1px solid var(--line)', cursor: 'pointer' }}
            >
              <img src={src} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </button>
          ))}
        </div>
      )}
      {images.length > 1 && <p className="small">Includes sample pages from the printable.</p>}
    </div>
  );
}
