import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  Terminal,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ShieldCheck,
  MessageSquare,
  Phone,
  MessageCircle,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { SectionWrapper } from '../components/common/SectionWrapper';
import { PageHeader } from '../components/common/PageHeader';
import { Button } from '../components/common/Button';

const WHATSAPP_NUMBER = '918073385708';
const CONTACT_EMAIL = 'reegangladis@gmail.com';

// Strict Zod validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface DispatchResult {
  whatsappUrl: string;
  mailtoUrl: string;
  formattedSummary: string;
  emailRelayStatus: 'sent' | 'fallback';
  whatsappPopupOpened: boolean;
}

export const ContactPage: React.FC = () => {
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'dispatched'>('idle');
  const [dispatchResult, setDispatchResult] = useState<DispatchResult | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionStatus('submitting');

    const formattedSummary = `Hello Reegan,\n\n*New Portfolio Inquiry*\n*Name:* ${data.name}\n*Email:* ${data.email}\n*Subject:* ${data.subject}\n\n*Message:*\n${data.message}\n\n---\nSent via Reegan Gladis P Portfolio`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedSummary)}`;

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${data.subject} - from ${data.name}`
    )}&body=${encodeURIComponent(
      `Sender Name: ${data.name}\nReply-To Email: ${data.email}\n\nMessage:\n${data.message}\n\n---\nSent via Reegan Gladis P Portfolio`
    )}`;

    // 1. Open WhatsApp immediately in a new tab inside the submit gesture
    let whatsappPopupOpened = false;
    try {
      const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      whatsappPopupOpened = Boolean(popup && !popup.closed);
    } catch {
      whatsappPopupOpened = false;
    }

    // 2. Attempt direct background email relay via FormSubmit AJAX endpoint
    let emailRelayStatus: 'sent' | 'fallback' = 'fallback';
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          _subject: `[Portfolio Inquiry] ${data.subject} — from ${data.name}`,
          _replyto: data.email,
          _template: 'table',
          subject: data.subject,
          message: data.message,
        }),
      });

      if (response.ok) {
        const json = await response.json().catch(() => null);
        if (json && (json.success === 'true' || json.success === true)) {
          emailRelayStatus = 'sent';
        }
      }
    } catch {
      emailRelayStatus = 'fallback';
    }

    // If background email relay wasn't confirmed (e.g. offline/adblock/pending activation),
    // automatically offer & invoke mailto client dispatch cleanly
    if (emailRelayStatus === 'fallback') {
      try {
        const mailAnchor = document.createElement('a');
        mailAnchor.href = mailtoUrl;
        mailAnchor.style.display = 'none';
        document.body.appendChild(mailAnchor);
        mailAnchor.click();
        document.body.removeChild(mailAnchor);
      } catch {
        // Fallback button remains rendered inside dispatched state
      }
    }

    setDispatchResult({
      whatsappUrl,
      mailtoUrl,
      formattedSummary,
      emailRelayStatus,
      whatsappPopupOpened,
    });
    setSubmissionStatus('dispatched');
    reset();
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const copySummaryToClipboard = () => {
    if (!dispatchResult) return;
    navigator.clipboard.writeText(dispatchResult.formattedSummary);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <>
      <SEO
        title="Direct Contact (Email & WhatsApp) — Reegan Gladis P"
        description="Connect with Reegan Gladis P directly via both Email (reegangladis@gmail.com) and WhatsApp (+91 8073385708) for AI/ML, Full Stack, and Salesforce engineering roles."
      />

      <SectionWrapper spacing="lg" withGlow withGrid className="pt-28 md:pt-36">
        <PageHeader
          tag="// 06 DUAL-CHANNEL TRANSMISSION"
          title="Direct Contact"
          titleHighlight="Email & WhatsApp"
          subtitle="Send a unified inquiry delivered simultaneously to both my Email inbox and WhatsApp for fast engineering responses."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Coordinates & Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border hud-bracket shadow-subtle-card">
              <h2 className="text-base font-heading font-bold text-text-primary mb-6 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                <span>Verified Direct Channels</span>
              </h2>

              <ul className="space-y-5 text-sm">
                {/* Email with 1-click copy */}
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-surface-elevated border border-surface-border flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] font-mono text-text-muted">DIRECT EMAIL INBOX</div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-text-primary hover:text-primary transition-colors font-mono text-xs sm:text-sm font-semibold break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <div className="mt-1">
                      <button
                        onClick={copyEmailToClipboard}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-primary hover:underline cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied to clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy email address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </li>

                {/* Direct WhatsApp Channel */}
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-surface-elevated border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] font-mono text-text-muted">DIRECT WHATSAPP</div>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        'Hello Reegan, I visited your portfolio and would like to connect regarding an opportunity.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-primary hover:text-emerald-400 transition-colors font-mono text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
                    >
                      <span>+91 8073385708</span>
                      <ExternalLink className="w-3 h-3 text-emerald-400" />
                    </a>
                    <p className="text-[11px] font-mono text-emerald-400/90 mt-0.5">
                      Instant WhatsApp Chat Available
                    </p>
                  </div>
                </li>

                {/* Phone */}
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-surface-elevated border border-surface-border flex items-center justify-center text-secondary shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-text-muted">PHONE</div>
                    <a
                      href={`tel:+${WHATSAPP_NUMBER}`}
                      className="text-text-primary hover:text-primary transition-colors font-mono text-xs sm:text-sm font-semibold"
                    >
                      +91 8073385708
                    </a>
                  </div>
                </li>

                {/* Base Location */}
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-surface-elevated border border-surface-border flex items-center justify-center text-secondary shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-text-muted">PRIMARY LOCATION</div>
                    <span className="text-text-primary font-mono text-xs sm:text-sm font-medium">
                      Bengaluru, Karnataka, India
                    </span>
                    <p className="text-[11px] font-mono text-text-muted mt-0.5">
                      Open to Bengaluru on-site, hybrid, and global remote roles
                    </p>
                  </div>
                </li>

                {/* GitHub */}
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-surface-elevated border border-surface-border flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-text-muted">GITHUB REPOSITORIES</div>
                    <a
                      href="https://github.com/reegangladis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-primary hover:text-primary transition-colors font-mono text-xs sm:text-sm font-medium"
                    >
                      github.com/reegangladis
                    </a>
                  </div>
                </li>

                {/* LinkedIn */}
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-surface-elevated border border-surface-border flex items-center justify-center text-secondary shrink-0 mt-0.5">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-text-muted">LINKEDIN NETWORK</div>
                    <a
                      href="https://linkedin.com/in/reegangladis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-primary hover:text-primary transition-colors font-mono text-xs sm:text-sm font-medium"
                    >
                      linkedin.com/in/reegangladis
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Dual Delivery Architecture Note */}
            <div className="p-5 rounded-2xl bg-surface-elevated border border-surface-border text-xs text-text-secondary leading-relaxed">
              <div className="flex items-center gap-2 mb-2 font-mono text-text-primary font-semibold text-[11px]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>DUAL EMAIL + WHATSAPP ROUTING</span>
              </div>
              <p>
                Submitting this form simultaneously routes your validated message to <strong>{CONTACT_EMAIL}</strong> via email relay (with mail-app fallback) and opens a pre-composed <strong>WhatsApp</strong> message addressed to <strong>+91 8073385708</strong>.
              </p>
            </div>
          </div>

          {/* Right Column: Validated Dual-Dispatch Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border shadow-subtle-card hud-bracket">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h2 className="text-xl font-heading font-bold text-text-primary flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <span>Send to Email & WhatsApp</span>
                </h2>
                <span className="text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  DUAL DISPATCH READY
                </span>
              </div>

              <p className="text-xs text-text-secondary mb-6 leading-relaxed">
                Complete the fields below. One submission triggers both Email delivery and a pre-filled WhatsApp message window.
              </p>

              {/* Dispatched Confirmation State with Fallback Triggers */}
              {submissionStatus === 'dispatched' && dispatchResult ? (
                <div className="space-y-5 p-6 rounded-xl bg-surface-elevated border border-primary/30 animate-fade-in">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading font-bold text-base text-text-primary">
                        Dual-Channel Inquiry Prepared & Dispatched
                      </h3>
                      <p className="text-xs text-text-secondary mt-1">
                        Your message has been routed for both Email and WhatsApp delivery:
                      </p>
                    </div>
                  </div>

                  {/* Per-Channel Status */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                    <div className="p-3.5 rounded-lg bg-surface border border-surface-border space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-primary font-bold flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5" /> Email Channel
                        </span>
                        <span className="text-emerald-400 text-[10px]">
                          {dispatchResult.emailRelayStatus === 'sent' ? 'Sent via Relay' : 'Client Triggered'}
                        </span>
                      </div>
                      <a
                        href={dispatchResult.mailtoUrl}
                        className="inline-flex items-center gap-1.5 text-[11px] text-text-primary hover:text-primary underline"
                      >
                        <ExternalLink className="w-3 h-3" /> Open Email App ({CONTACT_EMAIL})
                      </a>
                    </div>

                    <div className="p-3.5 rounded-lg bg-surface border border-emerald-500/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Channel
                        </span>
                        <span className="text-[10px] text-text-secondary">
                          {dispatchResult.whatsappPopupOpened ? 'Tab Opened' : 'Click to Send'}
                        </span>
                      </div>
                      <a
                        href={dispatchResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 hover:underline font-semibold"
                      >
                        <ExternalLink className="w-3 h-3" /> Launch WhatsApp (+91 8073385708)
                      </a>
                    </div>
                  </div>

                  {/* Direct Action Row */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={dispatchResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<MessageCircle className="w-4 h-4" />}
                      >
                        Send via WhatsApp Now
                      </Button>
                    </a>

                    <a href={dispatchResult.mailtoUrl}>
                      <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={<Mail className="w-4 h-4" />}
                      >
                        Send via Email App
                      </Button>
                    </a>

                    <Button
                      onClick={copySummaryToClipboard}
                      variant="ghost"
                      size="sm"
                      leftIcon={copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    >
                      {copiedSummary ? 'Copied!' : 'Copy Message'}
                    </Button>

                    <Button
                      onClick={() => {
                        setSubmissionStatus('idle');
                        setDispatchResult(null);
                      }}
                      variant="ghost"
                      size="sm"
                      leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                    >
                      New Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input */}
                    <div>
                      <label className="block text-xs font-mono text-text-muted mb-1.5 uppercase">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        {...register('name')}
                        placeholder="e.g. Jane Doe"
                        className="w-full bg-surface-elevated border border-surface-border rounded-lg px-3.5 py-2.5 text-xs font-mono text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1 text-[11px] font-mono text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div>
                      <label className="block text-xs font-mono text-text-muted mb-1.5 uppercase">
                        Your Email Address *
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        placeholder="e.g. jane@company.com"
                        className="w-full bg-surface-elevated border border-surface-border rounded-lg px-3.5 py-2.5 text-xs font-mono text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[11px] font-mono text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label className="block text-xs font-mono text-text-muted mb-1.5 uppercase">
                      Inquiry Subject *
                    </label>
                    <input
                      type="text"
                      {...register('subject')}
                      placeholder="e.g. AI/ML or Full Stack Opportunity"
                      className="w-full bg-surface-elevated border border-surface-border rounded-lg px-3.5 py-2.5 text-xs font-mono text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-[11px] font-mono text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="block text-xs font-mono text-text-muted mb-1.5 uppercase">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      {...register('message')}
                      placeholder="Outline your engineering role, project specifications, or inquiry..."
                      className="w-full bg-surface-elevated border border-surface-border rounded-lg px-3.5 py-2.5 text-xs font-mono text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-[11px] font-mono text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submissionStatus === 'submitting'}
                      leftIcon={<Send className="w-4 h-4" />}
                      className="w-full"
                    >
                      {submissionStatus === 'submitting'
                        ? 'Dispatching to Email & WhatsApp...'
                        : 'Send to Email & WhatsApp'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};
