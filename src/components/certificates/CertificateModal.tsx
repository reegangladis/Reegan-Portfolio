import React, { useEffect, useState } from 'react';
import { Certificate } from '../../types';
import {
  X,
  Download,
  ExternalLink,
  Award,
  Calendar,
  Hash,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';
import { Button } from '../common/Button';
import clsx from 'clsx';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  hasNext?: boolean;
  hasPrev?: boolean;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  onClose,
  onNext,
  onPrev,
  hasNext = false,
  hasPrev = false,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'hd-image' | 'original-pdf'>('hd-image');

  // Reset zoom and view mode on certificate change
  useEffect(() => {
    setZoom(1);
    setViewMode('hd-image');
  }, [certificate?.id]);

  // Keyboard navigation (ESC, ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasNext && onNext) onNext();
      if (e.key === 'ArrowLeft' && hasPrev && onPrev) onPrev();
    };
    if (certificate) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [certificate, onClose, onNext, onPrev, hasNext, hasPrev]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-cert-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#07090E]/92 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Window */}
      <div className="relative z-10 w-full max-w-5xl max-h-[94vh] flex flex-col rounded-2xl bg-surface border border-surface-border shadow-2xl overflow-hidden hud-bracket">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-surface-border bg-surface-elevated/90">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-surface border border-primary/30 text-primary shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                  {certificate.category}
                </span>
                <span className="flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" /> Verified Original
                </span>
              </div>
              <h3 id="modal-cert-title" className="font-heading font-bold text-base sm:text-lg text-text-primary">
                {certificate.title}
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                {certificate.issuer}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-2">
            {/* Previous / Next Certificate Controls */}
            {onPrev && (
              <button
                onClick={onPrev}
                disabled={!hasPrev}
                className="p-2 rounded-lg bg-surface border border-surface-border text-text-secondary hover:text-primary hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            {onNext && (
              <button
                onClick={onNext}
                disabled={!hasNext}
                className="p-2 rounded-lg bg-surface border border-surface-border text-text-secondary hover:text-primary hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                aria-label="Next certificate"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-surface text-text-muted hover:text-text-primary hover:border-primary/40 border border-surface-border transition-colors"
              aria-label="Close certificate viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Toolbar (Zoom + Format Toggle) */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2.5 bg-[#05070A] border-b border-surface-border text-xs font-mono">
          {/* Format switch for PDF certificates */}
          <div className="flex items-center gap-2">
            {certificate.fileType === 'pdf' ? (
              <div className="flex items-center rounded-lg bg-surface p-0.5 border border-surface-border">
                <button
                  onClick={() => setViewMode('hd-image')}
                  className={clsx(
                    'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] transition-colors',
                    viewMode === 'hd-image'
                      ? 'bg-primary text-[#07090E] font-bold'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  <ImageIcon className="w-3 h-3" /> HD Preview
                </button>
                <button
                  onClick={() => setViewMode('original-pdf')}
                  className={clsx(
                    'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] transition-colors',
                    viewMode === 'original-pdf'
                      ? 'bg-primary text-[#07090E] font-bold'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  <FileText className="w-3 h-3" /> Native PDF
                </button>
              </div>
            ) : (
              <span className="text-[11px] text-text-muted flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-primary" /> High-Resolution Original Scan
              </span>
            )}
          </div>

          {/* Zoom Controls (available in HD Image mode) */}
          {viewMode === 'hd-image' && (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setZoom((z) => Math.max(1, z - 0.25))}
                disabled={zoom <= 1}
                className="p-1.5 rounded bg-surface border border-surface-border text-text-secondary hover:text-primary disabled:opacity-40 transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-[11px] text-text-primary min-w-[48px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom((z) => Math.min(2.25, z + 0.25))}
                disabled={zoom >= 2.25}
                className="p-1.5 rounded bg-surface border border-surface-border text-text-secondary hover:text-primary disabled:opacity-40 transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Document Viewer Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#05070A]/60">
          {/* Metadata pill strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 font-mono text-xs">
            <div className="p-2.5 rounded-lg bg-surface border border-surface-border flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="text-text-muted">Issue:</span>
              <span className="text-text-primary font-medium truncate">{certificate.date}</span>
            </div>
            {certificate.period && (
              <div className="p-2.5 rounded-lg bg-surface border border-surface-border flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span className="text-text-muted">Period:</span>
                <span className="text-text-primary font-medium truncate">{certificate.period}</span>
              </div>
            )}
            {certificate.credentialCode && (
              <div className="p-2.5 rounded-lg bg-surface border border-surface-border flex items-center gap-2 sm:col-span-2 md:col-span-1">
                <Hash className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="text-text-muted">ID:</span>
                <span className="text-text-primary font-medium truncate">{certificate.credentialCode}</span>
              </div>
            )}
          </div>

          {/* Document Canvas */}
          <div className="relative rounded-xl border border-surface-border overflow-auto bg-[#07090E] flex items-center justify-center p-3 sm:p-5 min-h-[340px] sm:min-h-[480px]">
            {viewMode === 'hd-image' || certificate.fileType === 'image' ? (
              <div
                className="transition-transform duration-200 origin-center"
                style={{ transform: `scale(${zoom})` }}
              >
                <img
                  src={certificate.previewUrl}
                  alt={certificate.title}
                  className="max-h-[62vh] w-auto object-contain mx-auto rounded shadow-2xl cert-image-crisp"
                />
              </div>
            ) : (
              <iframe
                src={`${certificate.fileUrl}#toolbar=0&navpanes=0`}
                title={certificate.title}
                className="w-full h-[62vh] rounded border-0 bg-white"
              />
            )}
          </div>

          {/* Description + Associated Skills */}
          <div className="p-4 rounded-xl bg-surface/60 border border-surface-border space-y-3">
            <p className="text-xs text-text-secondary leading-relaxed">
              {certificate.description}
            </p>
            {certificate.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {certificate.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-surface-elevated border border-surface-border text-text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 sm:p-5 border-t border-surface-border bg-surface-elevated/90">
          <div className="text-[11px] font-mono text-text-muted">
            Tip: Use ← / → arrow keys to browse certificates • Original untouched file guaranteed
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={certificate.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial"
            >
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<ExternalLink className="w-3.5 h-3.5" />}
                className="w-full sm:w-auto"
              >
                Open Original
              </Button>
            </a>

            <a
              href={certificate.fileUrl}
              download
              className="flex-1 sm:flex-initial"
            >
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Download className="w-3.5 h-3.5" />}
                className="w-full sm:w-auto"
              >
                Download Document
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
