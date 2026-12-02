import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Info } from 'lucide-react';
import { DesignArtifact } from '../types/index.ts';

interface MediaViewerModalProps {
  artifact?: DesignArtifact | null;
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
    if (!artifact && !imageSrc) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [artifact, imageSrc, onClose]);

  if (!artifact && !imageSrc) return null;
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#0B0B0C]/92 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-viewer-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#141416] border border-white/20 text-[#FAFAFA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/15 bg-[#111111]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="micro-label text-[#C9241B] font-bold shrink-0">
              {artifact?.phase ? `PHASE: ${artifact.phase}` : 'VISUAL DOCUMENTATION'}
            </span>
            <h3 id="media-viewer-title" className="font-sans text-base font-bold truncate">
              {artifact?.title || imageAlt || 'Artifact Inspection'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[#FAFAFA] hover:text-[#C9241B] micro-label cursor-pointer transition-colors shrink-0"
            aria-label="Close media viewer"
          >
            <span>CLOSE</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 bg-[#0B0B0C] flex flex-col items-center justify-center">
          {imageSrc && (
            <div className="max-h-[62vh] overflow-hidden border border-white/15 bg-[#111111]">
              <img
                src={imageSrc}
                alt={imageAlt || 'Expanded artifact specimen'}
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>
          )}

          {artifact && (
            <div className="w-full mt-6 p-4 bg-[#141416] border border-white/15 text-sm text-[#A1A1AA] leading-relaxed">
              <p className="mb-3 text-[#FAFAFA]">{artifact.description}</p>
              <div className="pt-3 border-t border-white/15 flex items-start gap-2 micro-label text-[#A1A1AA]">
                <Info className="w-4 h-4 text-[#C9241B] shrink-0" />
                <span>
                  <strong className="text-[#FAFAFA]">TAKEAWAY:</strong> {artifact.keyTakeaway}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
