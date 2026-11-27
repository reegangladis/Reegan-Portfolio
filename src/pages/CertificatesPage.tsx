import React, { useState, useMemo } from 'react';
import { SEO } from '../components/common/SEO';
import { SectionWrapper } from '../components/common/SectionWrapper';
import { PageHeader } from '../components/common/PageHeader';
import { Button } from '../components/common/Button';
import { CERTIFICATES_DATA, CERTIFICATE_CATEGORIES } from '../data/certificatesData';
import { Certificate, CertificateCategory } from '../types';
import { CertificateCard } from '../components/certificates/CertificateCard';
import { CertificateModal } from '../components/certificates/CertificateModal';
import { Search, Filter, Award, ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';
import clsx from 'clsx';

export const CertificatesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);

  // Filter certificates
  const filteredCertificates = useMemo(() => {
    return CERTIFICATES_DATA.filter((cert) => {
      const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === '' ||
        cert.title.toLowerCase().includes(query) ||
        cert.issuer.toLowerCase().includes(query) ||
        cert.description.toLowerCase().includes(query) ||
        (cert.credentialCode && cert.credentialCode.toLowerCase().includes(query)) ||
        cert.skills.some((s) => s.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Modal Next/Prev navigation across filtered list
  const activeIndex = activeCertificate
    ? filteredCertificates.findIndex((c) => c.id === activeCertificate.id)
    : -1;

  const handleNext = () => {
    if (activeIndex >= 0 && activeIndex < filteredCertificates.length - 1) {
      setActiveCertificate(filteredCertificates[activeIndex + 1]);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveCertificate(filteredCertificates[activeIndex - 1]);
    }
  };

  return (
    <>
      <SEO
        title="Verified Certifications & Credentials — Reegan Gladis P"
        description="Authentic certificate documents, industry internships, and workshop credentials verified for Reegan Gladis P across AI/ML, Data Science, Cloud, Web Engineering, and Power BI."
        keywords="Certificates, AWS Practitioner, AI Skills Passport, Data Analytics, Machine Learning, Prinston Smart Engineers, Anudip Foundation, Imarticus Learning"
      />

      <SectionWrapper className="pt-28 sm:pt-36 pb-20">
        <PageHeader
          tag="// AUTHENTIC CREDENTIAL ARCHIVE"
          title="Verified Professional"
          titleHighlight="Certifications"
          subtitle="Direct high-resolution gallery of accredited industry internships, AI workshops, cloud certifications, and computer science courses."
        />

        {/* Audit Guarantee Banner */}
        <div className="mb-10 p-4 rounded-xl bg-surface border border-surface-border hud-bracket flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-surface-elevated border border-emerald-500/30 text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-heading font-bold text-text-primary block text-sm">
                Authenticity & High-Resolution Archive
              </span>
              <span className="text-text-secondary">
                Every card displays a high-clarity full-frame preview of the original issued document with instant zoom inspection and PDF/image download.
              </span>
            </div>
          </div>
          <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shrink-0">
            {CERTIFICATES_DATA.length} Verified Certificates
          </span>
        </div>

        {/* Filter and Search Bar */}
        <div className="space-y-4 mb-10">
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, issuer, skill, or credential ID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface border border-surface-border focus:border-primary/50 text-xs text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-text-muted hover:text-text-primary"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            <Filter className="w-3.5 h-3.5 text-text-muted shrink-0 mr-1" />
            <button
              onClick={() => setSelectedCategory('All')}
              className={clsx(
                'px-3.5 py-1.5 rounded-lg font-mono text-xs whitespace-nowrap transition-all border',
                selectedCategory === 'All'
                  ? 'bg-primary text-[#07090E] border-primary font-bold shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                  : 'bg-surface border-surface-border text-text-secondary hover:text-text-primary hover:border-surface-border/80'
              )}
            >
              All Records ({CERTIFICATES_DATA.length})
            </button>

            {CERTIFICATE_CATEGORIES.map((cat) => {
              const count = CERTIFICATES_DATA.filter((c) => c.category === cat).length;
              if (count === 0) return null;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={clsx(
                    'px-3.5 py-1.5 rounded-lg font-mono text-xs whitespace-nowrap transition-all border',
                    selectedCategory === cat
                      ? 'bg-primary text-[#07090E] border-primary font-bold shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                      : 'bg-surface border-surface-border text-text-secondary hover:text-text-primary hover:border-surface-border/80'
                  )}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        {filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map((cert) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                onSelect={(selected) => setActiveCertificate(selected)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-surface/40 rounded-2xl border border-surface-border p-8">
            <Award className="w-10 h-10 text-text-muted mx-auto mb-3 opacity-60" />
            <h4 className="font-heading font-bold text-base text-text-primary mb-1">
              No matching certificate records found
            </h4>
            <p className="text-xs text-text-muted mb-4">
              Try adjusting your search criteria or reset category filters.
            </p>
            <Button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              variant="secondary"
              size="sm"
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            >
              Reset Filters
            </Button>
          </div>
        )}

        {/* Footer Navigation CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-surface border border-surface-border hud-bracket flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-heading font-bold text-lg text-text-primary mb-1">
              Want to inspect applied software & AI architectures?
            </h4>
            <p className="text-xs text-text-secondary">
              Explore deployed case studies and public GitHub repositories built using these verified competencies.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button to="/projects" variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Explore Projects
            </Button>
            <Button to="/skills" variant="secondary" size="md">
              Technology Radar
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* Modal Document Viewer */}
      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
        onNext={handleNext}
        onPrev={handlePrev}
        hasNext={activeIndex >= 0 && activeIndex < filteredCertificates.length - 1}
        hasPrev={activeIndex > 0}
      />
    </>
  );
};
