import React, { useRef, useState, lazy, Suspense } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  MapPin,
  Download,
  Github,
  Code2,
  Cpu,
  Workflow,
  Award,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { SectionWrapper } from '../components/common/SectionWrapper';
import { Button } from '../components/common/Button';
import { PageHeader } from '../components/common/PageHeader';
import { ResumeModal } from '../components/common/ResumeModal';
import { CertificateModal } from '../components/certificates/CertificateModal';
import { PROJECTS_DATA } from '../data/projectsData';
import { EXPERIENCES_DATA } from '../data/experienceData';
import { EDUCATION_DATA } from '../data/educationData';
import { CERTIFICATES_DATA } from '../data/certificatesData';
import { Certificate } from '../types';
import { isReducedMotion } from '../utils/animations';

// Lazy-load 3D Hero Canvas for high performance
const HeroCanvas = lazy(() =>
  import('../components/3d/HeroCanvas').then((m) => ({ default: m.HeroCanvas }))
);

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const HomePage: React.FC = () => {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  // Animation Refs
  const heroRef = useRef<HTMLDivElement>(null);
  const introPillRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);

  // Featured 3 flagship projects (Learnova AI, VertexERP AI, ExcelR Track360)
  const featuredProjects = PROJECTS_DATA.filter((p) =>
    ['learnova-ai', 'vertexerp-ai', 'excelr-track360'].includes(p.slug)
  );

  // Featured highlight certificates (high-impact showcase on homepage)
  const highlightedCertificates = CERTIFICATES_DATA.slice(0, 3);

  // Hero Entrance Animations
  useGSAP(
    () => {
      if (isReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(introPillRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.55,
        delay: 0.15,
      })
        .from(
          headingRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.85,
          },
          '-=0.3'
        )
        .from(
          roleRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.65,
          },
          '-=0.45'
        )
        .from(
          bioRef.current,
          {
            opacity: 0,
            y: 18,
            duration: 0.6,
          },
          '-=0.4'
        )
        .from(
          ctaGroupRef.current,
          {
            opacity: 0,
            y: 18,
            duration: 0.55,
          },
          '-=0.35'
        )
        .from(
          metricsRef.current,
          {
            opacity: 0,
            y: 18,
            duration: 0.55,
          },
          '-=0.3'
        )
        .from(
          canvasWrapperRef.current,
          {
            opacity: 0,
            scale: 0.94,
            duration: 1.0,
            ease: 'power2.out',
          },
          '-=0.75'
        );
    },
    { scope: heroRef }
  );

  return (
    <>
      <SEO
        title="Reegan Gladis P — AI/ML Engineer, Full Stack Developer & Salesforce Administrator"
        description="Portfolio of Reegan Gladis P — AI/ML Engineer, Full Stack Developer & Salesforce Administrator in Bengaluru, India. Building RAG AI copilots, FastAPI microservices, React apps, and CRM automation."
      />

      {/* Curriculum Vitae Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* Quick Certificate Viewer Modal */}
      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />

      {/* =========================================================================
          1. 3D CYBERNETIC HERO SECTION (CONCISE INTRO + ROLE ORDERING)
      ========================================================================= */}
      <div
        ref={heroRef}
        className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-background"
      >
        {/* Ambient atmospheric lighting */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left">
              {/* Location & Status Pill */}
              <div
                ref={introPillRef}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-surface-border mb-6 max-w-fit shadow-subtle-card"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-mono text-xs text-text-secondary flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  Bengaluru, India • Available for Engineering Roles
                </span>
              </div>

              {/* Identity & Headings */}
              <div className="space-y-2 mb-4">
                <span className="font-mono text-xs tracking-widest text-primary uppercase block">
                  HELLO, I'M
                </span>

                <h1
                  ref={headingRef}
                  className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl text-text-primary tracking-tight leading-[1.05]"
                >
                  REEGAN GLADIS P
                </h1>
              </div>

              {/* Professional Role Order: AI/ML Engineer -> Full Stack Developer -> Salesforce Administrator */}
              <div ref={roleRef} className="space-y-2.5 mb-5">
                <div className="text-xl sm:text-2xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#55F7FF] to-secondary">
                  AI/ML Engineer • Full Stack Developer • Salesforce Administrator
                </div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/25 font-semibold">
                    01 / AI & ML Systems
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-secondary/10 text-secondary border border-secondary/25 font-semibold">
                    02 / Full Stack Engineering
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-surface-elevated text-text-secondary border border-surface-border">
                    03 / Salesforce CRM
                  </span>
                </div>
              </div>

              {/* Small Concise Introduction */}
              <p
                ref={bioRef}
                className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl mb-8"
              >
                Pursuing MCA at JAIN University, Bengaluru (BCA CGPA 8.77). Crafting RAG pipelines, deep learning vision models, async FastAPI microservices, scalable React web apps, and automated Salesforce CRM workflows.
              </p>

              {/* Action Buttons */}
              <div
                ref={ctaGroupRef}
                className="flex flex-wrap items-center gap-3.5 mb-10"
              >
                <Button
                  to="/projects"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowUpRight className="w-4 h-4" />}
                  magnetic
                >
                  Explore My Work
                </Button>

                <Button
                  onClick={() => setResumeModalOpen(true)}
                  variant="secondary"
                  size="lg"
                  leftIcon={<Download className="w-4 h-4" />}
                  magnetic
                >
                  View Resume Summary
                </Button>

                <Button
                  to="/about"
                  variant="ghost"
                  size="lg"
                  leftIcon={<UserCheck className="w-4 h-4 text-primary" />}
                >
                  About Me
                </Button>
              </div>

              {/* Verified Impact Metrics */}
              <div
                ref={metricsRef}
                className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-surface-border/60 font-mono text-xs text-text-secondary"
              >
                <div className="space-y-1">
                  <div className="text-lg font-bold font-heading text-primary">
                    90%+ Accuracy
                  </div>
                  <div className="text-[11px] text-text-muted">
                    ML & CNN Diagnostic Models
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-lg font-bold font-heading text-text-primary">
                    50–80+ APIs
                  </div>
                  <div className="text-[11px] text-text-muted">
                    FastAPI Microservices & RAG
                  </div>
                </div>

                <div className="space-y-1 col-span-2 sm:col-span-1">
                  <div className="text-lg font-bold font-heading text-text-primary">
                    69,000+
                  </div>
                  <div className="text-[11px] text-text-muted">
                    CRM & Learner Records
                  </div>
                </div>
              </div>
            </div>

            {/* Right 3D Interactive WebGL Canvas (Stable: zero mouse state re-renders) */}
            <div
              ref={canvasWrapperRef}
              className="lg:col-span-5 relative flex items-center justify-center"
            >
              <Suspense
                fallback={
                  <div className="w-full h-[380px] sm:h-[460px] md:h-[520px] lg:h-[560px] flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
                  </div>
                }
              >
                <HeroCanvas />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. THREE STRATEGIC CAPABILITY PILLARS (ORDERED: AI/ML -> FULL STACK -> SALESFORCE)
      ========================================================================= */}
      <SectionWrapper spacing="lg" withGlow className="border-t border-surface-border/50">
        <PageHeader
          tag="// 01 ENGINEERING FOCUS"
          title="Three Core"
          titleHighlight="Capabilities"
          subtitle="Unified expertise led by applied AI & machine learning, backed by production full-stack engineering and CRM operational automation."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
          {/* Pillar 1: AI/ML Engineer (FIRST) */}
          <div className="p-6 sm:p-7 rounded-2xl bg-surface border border-surface-border hover:border-primary/50 interactive-card hud-bracket flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-primary/30 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20 inline-block mb-2">
                01 • Primary Focus
              </span>
              <h3 className="font-heading font-bold text-lg text-text-primary mb-2 group-hover:text-primary transition-colors">
                AI / ML Engineer
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                Architecting RAG study & ERP copilots using LangChain and FAISS (1,000+ chunks), CNN deep learning medical classifiers with TensorFlow/OpenCV, and voice AI assistants powered by Ollama & Whisper.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['Python', 'LangChain', 'RAG', 'FAISS', 'TensorFlow', 'OpenCV'].map((tech) => (
                  <span key={tech} className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-elevated border border-surface-border text-text-muted">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-surface-border/60 flex items-center justify-between">
              <Button to="/projects" variant="ghost" size="sm" rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}>
                Inspect AI Projects
              </Button>
            </div>
          </div>

          {/* Pillar 2: Full Stack Developer (SECOND) */}
          <div className="p-6 sm:p-7 rounded-2xl bg-surface border border-surface-border hover:border-secondary/50 interactive-card hud-bracket flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-secondary/30 flex items-center justify-center text-secondary mb-4 group-hover:scale-110 transition-transform">
                <Code2 className="w-6 h-6" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-secondary px-2 py-0.5 rounded bg-secondary/10 border border-secondary/20 inline-block mb-2">
                02 • Core Stack
              </span>
              <h3 className="font-heading font-bold text-lg text-text-primary mb-2 group-hover:text-secondary transition-colors">
                Full Stack Developer
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                Delivering responsive React 18 & strict TypeScript interfaces coupled with async FastAPI microservices, SQLAlchemy/Alembic schemas, PostgreSQL databases, Redis caching, and Docker CI/CD.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['React.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'].map((tech) => (
                  <span key={tech} className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-elevated border border-surface-border text-text-muted">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-surface-border/60 flex items-center justify-between">
              <Button to="/projects" variant="ghost" size="sm" rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}>
                Inspect Web Systems
              </Button>
            </div>
          </div>

          {/* Pillar 3: Salesforce Administrator (THIRD) */}
          <div className="p-6 sm:p-7 rounded-2xl bg-surface border border-surface-border hover:border-primary/50 interactive-card hud-bracket flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-primary/30 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <Workflow className="w-6 h-6" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20 inline-block mb-2">
                03 • Enterprise CRM
              </span>
              <h3 className="font-heading font-bold text-lg text-text-primary mb-2 group-hover:text-primary transition-colors">
                Salesforce Administrator
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                Configuring CRM pipelines, lead management rules, custom objects & schema layouts, permission governance, analytical dashboards, declarative Salesforce Flow automation, and Data Loader ops.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {['Salesforce CRM', 'Flows', 'Lead Mgmt', 'Dashboards', 'Data Loader', 'n8n'].map((tech) => (
                  <span key={tech} className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-elevated border border-surface-border text-text-muted">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-surface-border/60 flex items-center justify-between">
              <Button to="/experience" variant="ghost" size="sm" rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}>
                Review CRM Experience
              </Button>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* =========================================================================
          3. FEATURED PROJECTS & DEPLOYMENTS
      ========================================================================= */}
      <SectionWrapper id="featured-projects" spacing="lg" withGrid className="border-t border-surface-border/50">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <PageHeader
            tag="// 02 FLAGSHIP WORK"
            title="Featured Engineering"
            titleHighlight="Projects"
            subtitle="Production systems blending RAG AI copilots, high-throughput FastAPI backends, and interactive React experiences."
            className="mb-0"
          />

          <Button
            to="/projects"
            variant="secondary"
            size="md"
            rightIcon={<ArrowUpRight className="w-4 h-4" />}
            className="shrink-0 self-start md:self-auto"
          >
            All 10 Projects & GitHub Repos
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl bg-surface border border-surface-border hover:border-primary/40 interactive-card p-6 sm:p-7 hud-bracket shadow-subtle-card"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 text-xs font-mono rounded-full bg-surface-elevated text-primary border border-primary/20">
                    {project.category}
                  </span>
                  {project.liveUrl ? (
                    <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live on Vercel
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-text-muted">
                      Verified Source
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-heading font-bold text-text-primary group-hover:text-primary transition-colors mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-secondary mb-4">
                  {project.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-5">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {project.highlights.slice(0, 2).map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-surface-elevated text-primary border border-surface-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-surface-border/60 flex items-center justify-between gap-2">
                <Button
                  to={`/projects/${project.slug}`}
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
                >
                  Case Study
                </Button>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 rounded-lg bg-secondary/10 border border-secondary/30 text-secondary hover:bg-secondary/20 transition-colors text-xs font-mono flex items-center gap-1 font-semibold"
                    >
                      Live <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-surface-elevated border border-surface-border text-text-muted hover:text-primary hover:border-primary/40 transition-colors"
                      aria-label={`GitHub Repository for ${project.title}`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Ecosystem Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border hud-bracket flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-primary/30 flex items-center justify-center text-primary shrink-0">
              <Github className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[10px] text-primary uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                  Live GitHub API Sync
                </span>
                <span className="text-xs font-mono text-text-muted">10 Public Repositories</span>
              </div>
              <h4 className="font-heading font-bold text-base sm:text-lg text-text-primary">
                Explore All Open-Source & Research Repositories
              </h4>
              <p className="text-xs text-text-secondary mt-0.5 max-w-xl">
                Includes AI Medical Diagnosis (7 diseases + Grad-CAM), Leo AI Desktop Assistant, Cybersecurity Threat Detection, Blinkit & Car Price BI Dashboards.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
            <Button to="/projects" variant="primary" size="md" rightIcon={<ArrowUpRight className="w-4 h-4" />}>
              View All 10 Repos
            </Button>
            <Button
              href="https://github.com/reegangladis"
              variant="secondary"
              size="md"
              external
              leftIcon={<Github className="w-4 h-4" />}
            >
              GitHub
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* =========================================================================
          4. TECHNICAL SKILLS SNAPSHOT
      ========================================================================= */}
      <SectionWrapper spacing="lg" withGlow className="border-t border-surface-border/50">
        <PageHeader
          tag="// 03 CAPABILITIES MATRIX"
          title="Core Technical"
          titleHighlight="Competencies"
          subtitle="Snapshot of AI/ML frameworks, full-stack web tools, workflow automation, and CRM platforms."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { name: 'LangChain & RAG', role: 'FAISS / AI Copilots' },
            { name: 'Python & ML', role: 'TensorFlow / Scikit' },
            { name: 'React & TS', role: 'Modern UI / Tailwind' },
            { name: 'FastAPI', role: 'Async APIs / Alembic' },
            { name: 'PostgreSQL / Redis', role: 'ACID / RLS / Cache' },
            { name: 'Salesforce & n8n', role: 'CRM / Flow / Agents' },
          ].map((item) => (
            <div
              key={item.name}
              className="p-4 rounded-xl bg-surface border border-surface-border hover:border-primary/40 interactive-card text-center group"
            >
              <div className="font-heading font-bold text-sm sm:text-base text-text-primary group-hover:text-primary transition-colors">
                {item.name}
              </div>
              <div className="font-mono text-[10px] text-text-muted mt-1">
                {item.role}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-surface border border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-heading font-bold text-base text-text-primary">
              Interactive Technology Explorer
            </h4>
            <p className="text-xs text-text-secondary mt-0.5">
              Filter all verified technologies across 9 structured domains with project links.
            </p>
          </div>

          <Button
            to="/skills"
            variant="primary"
            size="md"
            rightIcon={<ArrowUpRight className="w-4 h-4" />}
            className="shrink-0"
          >
            Open Skills Matrix
          </Button>
        </div>
      </SectionWrapper>

      {/* =========================================================================
          5. INDUSTRY EXPERIENCE & EDUCATION SNAPSHOT
      ========================================================================= */}
      <SectionWrapper spacing="lg" className="border-t border-surface-border/50">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <PageHeader
            tag="// 04 INDUSTRY & ACADEMICS"
            title="Experience"
            titleHighlight="& Education"
            subtitle="Enterprise Salesforce CRM administration, machine learning internships, and MCA/BCA foundations."
            className="mb-0"
          />

          <div className="flex gap-3">
            <Button to="/experience" variant="secondary" size="md" rightIcon={<ArrowUpRight className="w-4 h-4" />}>
              Experience
            </Button>
            <Button to="/education" variant="secondary" size="md" rightIcon={<ArrowUpRight className="w-4 h-4" />}>
              Education
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {EXPERIENCES_DATA.map((exp) => (
            <div
              key={exp.id}
              className="p-6 rounded-2xl bg-surface border border-surface-border hover:border-primary/40 interactive-card flex flex-col justify-between hud-bracket"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono font-semibold text-primary uppercase truncate">
                    {exp.period}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-surface-elevated text-text-muted border border-surface-border shrink-0">
                    {exp.status}
                  </span>
                </div>

                <h3 className="text-lg font-heading font-bold text-text-primary">
                  {exp.role}
                </h3>
                <p className="text-xs font-medium text-text-secondary mt-0.5 mb-3">
                  {exp.company}
                </p>

                <p className="text-xs text-text-secondary leading-relaxed line-clamp-3">
                  {exp.responsibilities[0]}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-surface-border/60 flex items-center justify-between text-xs font-mono text-text-muted">
                <span className="flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-secondary shrink-0" />
                  {exp.location}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Education Strip including MCA, BCA CGPA 8.77, 2nd PUC 86% */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_DATA.map((edu) => (
            <div
              key={edu.id}
              className="p-5 rounded-2xl bg-surface border border-surface-border hover:border-secondary/40 transition-colors hud-bracket"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono font-semibold text-secondary">
                  {edu.period}
                </span>
                {edu.score && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
                    {edu.score}
                  </span>
                )}
              </div>
              <h4 className="font-heading font-bold text-base text-text-primary">{edu.degree}</h4>
              <p className="text-xs text-text-secondary mt-0.5">{edu.institution}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* =========================================================================
          6. HIGH-RES VERIFIED CERTIFICATIONS PREVIEW
      ========================================================================= */}
      <SectionWrapper spacing="lg" withGlow className="border-t border-surface-border/50">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <PageHeader
            tag="// 05 CREDENTIAL ARCHIVE"
            title="Verified"
            titleHighlight="Certifications"
            subtitle="High-resolution gallery showcasing 13 authentic certificates from EY & Microsoft, Simplilearn, Prinston, Anudip Foundation, Imarticus Learning, and AWS Cloud Institution."
            className="mb-0"
          />

          <Button
            to="/certificates"
            variant="primary"
            size="md"
            rightIcon={<ArrowUpRight className="w-4 h-4" />}
            className="shrink-0 self-start md:self-auto"
          >
            Explore All {CERTIFICATES_DATA.length} Certificates
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {highlightedCertificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="p-5 rounded-2xl bg-surface border border-surface-border hover:border-primary/40 interactive-card hud-bracket flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 rounded bg-surface-elevated text-primary border border-primary/20 truncate max-w-[72%]">
                    {cert.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                </div>

                {/* High-Resolution Certificate Frame */}
                <div className="h-44 rounded-lg overflow-hidden bg-[#05070A] border border-surface-border mb-4 flex items-center justify-center p-2">
                  <img
                    src={cert.previewUrl}
                    alt={cert.title}
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded group-hover:scale-[1.03] transition-transform duration-300 cert-image-crisp"
                    loading="lazy"
                  />
                </div>

                <h3 className="font-heading font-bold text-base text-text-primary group-hover:text-primary transition-colors mb-1 line-clamp-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-text-secondary font-medium mb-2 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">{cert.issuer}</span>
                </p>
              </div>

              <div className="pt-3 mt-2 border-t border-surface-border/60 flex items-center justify-between text-xs font-mono text-text-muted">
                <span className="truncate">{cert.date}</span>
                <span className="text-primary font-medium group-hover:underline flex items-center gap-1 shrink-0">
                  <Sparkles className="w-3 h-3" /> Inspect
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* =========================================================================
          7. DIRECT TRANSMISSION CONTACT CTA
      ========================================================================= */}
      <SectionWrapper spacing="lg" withGlow className="border-t border-surface-border/50">
        <div className="relative p-8 sm:p-12 lg:p-16 rounded-3xl bg-surface border border-surface-border overflow-hidden hud-bracket text-center max-w-4xl mx-auto shadow-2xl">
          <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-secondary/10 to-transparent blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase bg-surface-elevated border border-primary/30 text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>DIRECT TRANSMISSION CHANNEL</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-text-primary tracking-tight leading-tight">
              Ready to Build{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#55F7FF] to-secondary">
                AI & Full-Stack Systems?
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-text-secondary max-w-xl mx-auto leading-relaxed">
              Open to AI/ML Engineer, Full Stack Developer, and Salesforce Administrator roles in Bengaluru or remote.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
                magnetic
              >
                Send to Email & WhatsApp
              </Button>

              <Button
                href="https://wa.me/918073385708?text=Hello%20Reegan%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
                variant="secondary"
                size="lg"
                external
                rightIcon={<ExternalLink className="w-4 h-4" />}
                magnetic
              >
                WhatsApp Direct
              </Button>

              <Button
                href="https://github.com/reegangladis"
                variant="ghost"
                size="lg"
                external
                leftIcon={<Github className="w-4 h-4" />}
              >
                GitHub
              </Button>
            </div>

            <div className="mt-8 font-mono text-[11px] text-text-muted flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>Mail: <span className="text-primary">reegangladis@gmail.com</span></span>
              <span>•</span>
              <span>Phone: <span className="text-text-primary">+91 8073385708</span></span>
              <span>•</span>
              <span>Bengaluru, India</span>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};
