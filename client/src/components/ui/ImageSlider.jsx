import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

export const ImageSlider = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultiple = images.length > 1;

  if (!images.length) return null;

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border-main bg-bg-elevated">
      <div className="relative aspect-video">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            src={images[currentIndex]}
            alt={title}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        {hasMultiple && (
          <>
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-bg-surface/90 p-2 opacity-0 backdrop-blur transition-all hover:bg-brand-main hover:text-white group-hover:opacity-100"
            >
              <FaArrowLeft className="text-sm text-text-main" />
            </button>
            <button
              type="button"
              aria-label="Siguiente"
              onClick={() => setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-bg-surface/90 p-2 opacity-0 backdrop-blur transition-all hover:bg-brand-main hover:text-white group-hover:opacity-100"
            >
              <FaArrowRight className="text-sm text-text-main" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Ir a imagen ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`rounded-full transition-all ${
                    idx === currentIndex
                      ? 'h-1 w-6 bg-brand-main'
                      : 'h-1.5 w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};