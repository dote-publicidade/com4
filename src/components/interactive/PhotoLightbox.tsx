import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../../data/infrastructure';
import './PhotoLightbox.css';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const photo = photos[activeIndex];

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onClick={onClose}
    >
      <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__topbar">
          <span className="mono-label mono-label--dark tabular">
            {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')} ·{' '}
            {photo.tag}
          </span>
          <button
            type="button"
            className="lightbox__icon-btn"
            onClick={onClose}
            aria-label="Fechar visualização"
          >
            <X size={20} />
          </button>
        </div>

        <div className="lightbox__media">
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Foto anterior"
          >
            <ChevronLeft size={22} />
          </button>

          <img src={photo.src} alt={photo.alt} className="lightbox__img" />

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
            aria-label="Próxima foto"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <p className="lightbox__caption">{photo.caption}</p>
      </div>
    </div>
  );
}
