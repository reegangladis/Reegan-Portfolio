import React from 'react';
import { Certificate } from '../../types';
import { Eye, Download, Award, Calendar, CheckCircle2, ZoomIn } from 'lucide-react';
import { Button } from '../common/Button';

interface CertificateCardProps {
  certificate: Certificate;
  onSelect: (cert: Certificate) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ certificate, onSelect }) => {
  return (
    <div className="group relative flex flex-col justify-between rounded-xl bg-surface border border-surface-border p-5 hover:border-primary/40 interactive-card hud-bracket shadow-subtle-card">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 rounded bg-surface-elevated text-primary border border-primary/20 truncate max-w-[75%]">
            {certificate.category}
          </span>
          <span className="flex items-center gap-1 font-mono text-[10px] text-emerald-400 shrink-0">
            <CheckCircle2 className="w-3 h-3" /> Verified
          </span>
        </div>

        {/* High-Resolution Certificate Frame (Uncropped object-contain) */}
        <div
          onClick={() => onSelect(certificate)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(certificate);
            }
          }}
          aria-label={`Inspect ${certificate.title} certificate`}
          className="relative h-52 rounded-lg overflow-hidden bg-[#05070A] border border-surface-border p-2 mb-4 cursor-pointer group-hover:border-primary/40 transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <img
            src={certificate.previewUrl}
            alt={certificate.title}
            className="max-w-full max-h-full w-auto h-auto object-contain rounded shadow-md group-hover:scale-[1.03] transition-transform duration-500 cert-image-crisp"
            loading="lazy"
          />

          {/* Hover overlay badge */}
          <div className="absolute inset-0 bg-[#07090E]/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary text-[#07090E] font-heading font-bold text-xs shadow-lg">
              <ZoomIn className="w-3.5 h-3.5" /> Inspect High-Res
            </span>
          </div>
        </div>

        {/* Title and Issuer */}
        <h3
          onClick={() => onSelect(certificate)}
          className="font-heading font-bold text-base text-text-primary group-hover:text-primary transition-colors cursor-pointer line-clamp-1 mb-1"
        >
          {certificate.title}
        </h3>

        <p className="text-xs text-text-secondary font-medium mb-3 flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="truncate">{certificate.issuer}</span>
        </p>

        {/* Date and details */}
        <div className="space-y-1 mb-3 text-[11px] font-mono text-text-muted">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3 h-3 text-secondary shrink-0" />
            <span className="truncate">{certificate.date}</span>
          </div>
          {certificate.credentialCode && (
            <div className="truncate text-text-muted">
              ID: <span className="text-text-primary">{certificate.credentialCode}</span>
            </div>
          )}
        </div>

        {/* Description snippet */}
        <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed mb-4">
          {certificate.description}
        </p>
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t border-surface-border/60 flex items-center gap-2">
        <Button
          onClick={() => onSelect(certificate)}
          variant="secondary"
          size="sm"
          leftIcon={<Eye className="w-3.5 h-3.5" />}
          className="flex-1"
        >
          View
        </Button>

        <a
          href={certificate.fileUrl}
          download
          className="shrink-0"
          aria-label={`Download ${certificate.title}`}
        >
          <Button
            variant="ghost"
            size="sm"
            className="px-2.5 hover:text-primary hover:border-primary/30"
          >
            <Download className="w-3.5 h-3.5" />
          </Button>
        </a>
      </div>
    </div>
  );
};
