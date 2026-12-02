import React, { useEffect, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { VisualDeliverable } from '../data/projects.ts';

interface AssetLightboxModalProps {
  isOpen: boolean;
  currentIndex: number;
  assets: VisualDeliverable[];
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const AssetLightboxModal: React.FC<AssetLightboxModalProps> = ({
  isOpen,
  currentIndex,
  assets,
  onClose,
  onNavigate,
}) => {
  const [mounted, setMounted] = useState(false);
  const currentAsset = assets[currentIndex] || null;
  const totalCount = assets.length;

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePrev = useCallback(() => {
    if (totalCount <= 1) return;
    onNavigate((currentIndex - 1 + totalCount) % totalCount);
  }, [currentIndex, totalCount, onNavigate]);

  const handleNext = useCallback(() => {
    if (totalCount <= 1) return;
    onNavigate((currentIndex + 1) % totalCount);
  }, [currentIndex, totalCount, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!mounted || typeof document === 'undefined' || !isOpen || !currentAsset) return null;

  const rawCaption = currentAsset.caption || '';
  const hasColon = rawCaption.includes(':');
  const title = hasColon
    ? rawCaption.split(':')[0].trim()
    : currentAsset.type === 'carousel'
    ? 'Carousel Deliverable'
    : 'Visual Asset';
  const description = hasColon ? rawCaption.split(':').slice(1).join(':').trim() : rawCaption;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8 bg-[#0B0B0C]/92 backdrop-blur-sm select-none"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      {/* Top-Right Counter & Close */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[125] flex items-center gap-3">
        {totalCount > 1 && (
          <span className="micro-label px-3 py-2 border border-white/20 bg-[#111111] text-[#FAFAFA]">
            {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="inline-flex items-center gap-1.5 text-[#FAFAFA] hover:text-[#C9241B] micro-label cursor-pointer transition-colors"
          aria-label="Close media viewer"
        >
          <span>CLOSE</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Desktop Prev / Next */}
      {totalCount > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="hidden sm:flex fixed left-6 top-1/2 -translate-y-1/2 z-[125] p-3 border border-white/25 bg-[#111111] text-[#FAFAFA] hover:border-[#C9241B] hover:text-[#C9241B] transition-colors cursor-pointer"
          aria-label="Previous asset"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      {totalCount > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="hidden sm:flex fixed right-6 top-1/2 -translate-y-1/2 z-[125] p-3 border border-white/25 bg-[#111111] text-[#FAFAFA] hover:border-[#C9241B] hover:text-[#C9241B] transition-colors cursor-pointer"
          aria-label="Next asset"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      {/* Main Content */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-[122] max-w-5xl w-full flex flex-col items-center max-h-[90vh]"
      >
        <div className="w-full flex items-center justify-center border border-white/15 bg-[#111111] p-2 sm:p-4 max-h-[72vh] overflow-hidden">
          <img
            src={currentAsset.mediaUrl}
            alt={currentAsset.altText || title}
            className="max-h-[66vh] max-w-full object-contain"
          />
        </div>

        <div className="w-full border-x border-b border-white/15 bg-[#141416] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="micro-label text-[#C9241B] mb-1">
              {currentAsset.type === 'carousel' ? 'CAROUSEL DELIVERABLE' : 'VISUAL ASSET'}
            </div>
            <h4 className="font-display text-base sm:text-lg font-bold text-[#FAFAFA]">
              {title}
            </h4>
            {description && (
              <p className="font-sans text-xs sm:text-sm text-[#A1A1AA] mt-0.5">
                {description}
              </p>
            )}
          </div>

          {totalCount > 1 && (
            <div className="flex sm:hidden items-center gap-3 self-end">
              <button
                type="button"
                onClick={handlePrev}
                className="p-2 border border-white/20 text-[#FAFAFA]"
                aria-label="Previous asset"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="p-2 border border-white/20 text-[#FAFAFA]"
                aria-label="Next asset"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
