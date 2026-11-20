import React, { useEffect } from 'react';
import { X, ZoomIn, Info } from 'lucide-react';
import { DesignArtifact } from '../types/index.ts';

interface MediaViewerModalProps {
  artifact: DesignArtifact | null;
  imageSrc?: string;
  imageAlt?: string;
  onClose: () => void;
}

export const MediaViewerModal: React.FC<MediaViewerModalProps> = ({
  artifact,
  imageSrc,
  imageAlt,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!artifact && !imageSrc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-stone-900 border border-stone-800 rounded-lg overflow-hidden shadow-2xl text-stone-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar with Title & Close */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950/50">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-stone-400">
              {artifact?.phase ? `Phase: ${artifact.phase}` : 'Visual Documentation'}
            </span>
            <span className="text-stone-600">·</span>
            <h3 id="modal-title" className="font-serif text-base sm:text-lg font-semibold truncate">
              {artifact?.title || imageAlt || 'Artifact Inspection'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-100 hover:bg-stone-800 rounded-md transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-stone-400"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image / Artifact View */}
        <div className="p-6 sm:p-8 bg-stone-950 flex flex-col items-center justify-center">
          {imageSrc && (
            <div className="relative max-h-[60vh] overflow-hidden rounded border border-stone-800">
              <img
                src={imageSrc}
                alt={imageAlt || 'Expanded artifact specimen'}
                className="max-h-[60vh] w-auto object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
          )}

          {artifact && (
            <div className="w-full mt-6 space-y-4">
              <div className="p-4 bg-stone-900/80 border border-stone-800 rounded text-sm text-stone-300 leading-relaxed">
                <p className="mb-2">{artifact.description}</p>
                <div className="pt-3 border-t border-stone-800 flex items-start gap-2 text-xs font-mono text-stone-200">
                  <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-stone-100">Key Methodological Takeaway:</strong> {artifact.keyTakeaway}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-stone-950 border-t border-stone-800/80 flex items-center justify-between text-xs font-mono text-stone-400">
          <span>Verlaine Design Methodology Archive</span>
          <span>Press ESC or click anywhere outside to close</span>
        </div>
      </div>
    </div>
  );
};
