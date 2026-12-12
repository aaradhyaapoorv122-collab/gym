import { FormEvent, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../config/business';

interface EnquiryFormProps {
  defaultInterest?: string;
  compact?: boolean;
  heading?: string;
  subheading?: string;
}

const INTEREST_OPTIONS = [
  'Foundation Access Membership',
  'Guided Vault Membership',
  '1-on-1 Coaching Vault',
  'Personal Training Assessment',
  'Facility Tour (Amravati)',
];

export function EnquiryForm({
  defaultInterest = 'Guided Vault Membership',
  compact = false,
  heading = 'Request Onboarding & Membership Details',
  subheading = 'Share your training goals. Our Amravati coaching desk responds with plan details and tour scheduling.',
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [experience, setExperience] = useState('Beginner — Starting fresh');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your full name and phone or WhatsApp number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappText = [
    `Hello ${BRAND.name} (${BRAND.city}),`,
    `Name: ${name || '[Your Name]'}`,
    `Phone: ${phone || '[Your Phone]'}`,
    `Interest: ${interest}`,
    `Experience: ${experience}`,
    message ? `Notes: ${message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  if (submitted) {
    return (
      <div className="vault-glass rounded-2xl p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF6A22]/15 text-[#FF6A22]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF6A22]">
              Enquiry Logged
            </p>
            <h3 className="font-display-vault mt-1 text-2xl font-bold uppercase text-white">
              Welcome to the Threshold, {name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#BFC5CC]/80">
              Your request for <span className="text-white font-medium">{interest}</span> is ready. To connect
              immediately with our Amravati desk while online, continue via WhatsApp below or submit another note.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF6A22] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090B10] transition hover:bg-[#ff7f42]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="rounded-xl border border-[#BFC5CC]/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#BFC5CC] transition hover:border-[#FF6A22] hover:text-white"
              >
                Edit Details
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="vault-glass rounded-2xl p-6 sm:p-8" noValidate>
      <div className="mb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF6A22]">
          Amravati Concierge
        </p>
        <h3 className="font-display-vault mt-1.5 text-2xl font-bold uppercase text-white sm:text-3xl">
          {heading}
        </h3>
        {!compact && (
          <p className="mt-2 text-sm text-[#BFC5CC]/75">{subheading}</p>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-[#FF6A22]/50 bg-[#FF6A22]/10 px-4 py-3 text-xs text-white"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#BFC5CC]/80">
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#BFC5CC]/18 bg-[#090B10]/85 px-4 py-3 text-sm text-white placeholder-[#BFC5CC]/40 outline-none transition focus:border-[#FF6A22]"
          />
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#BFC5CC]/80">
            Phone / WhatsApp *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full rounded-xl border border-[#BFC5CC]/18 bg-[#090B10]/85 px-4 py-3 text-sm text-white placeholder-[#BFC5CC]/40 outline-none transition focus:border-[#FF6A22]"
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#BFC5CC]/80">
            Email (Optional)
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#BFC5CC]/18 bg-[#090B10]/85 px-4 py-3 text-sm text-white placeholder-[#BFC5CC]/40 outline-none transition focus:border-[#FF6A22]"
          />
        </div>

        <div>
          <label htmlFor="enquiry-interest" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#BFC5CC]/80">
            Enquiry Focus
          </label>
          <select
            id="enquiry-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full rounded-xl border border-[#BFC5CC]/18 bg-[#090B10]/85 px-4 py-3 text-sm text-white outline-none transition focus:border-[#FF6A22]"
          >
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#090B10]">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="enquiry-exp" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#BFC5CC]/80">
          Training Background
        </label>
        <select
          id="enquiry-exp"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="w-full rounded-xl border border-[#BFC5CC]/18 bg-[#090B10]/85 px-4 py-3 text-sm text-white outline-none transition focus:border-[#FF6A22]"
        >
          <option value="Beginner — Starting fresh" className="bg-[#090B10]">
            Beginner — Starting fresh
          </option>
          <option value="Returning after a break" className="bg-[#090B10]">
            Returning after a break
          </option>
          <option value="Consistent lifter seeking structured coaching" className="bg-[#090B10]">
            Consistent lifter seeking structured coaching
          </option>
        </select>
      </div>

      {!compact && (
        <div className="mt-4">
          <label htmlFor="enquiry-notes" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#BFC5CC]/80">
            Goals or Preferred Visit Time
          </label>
          <textarea
            id="enquiry-notes"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what you want to learn, preferred morning/evening batch, or coaching questions..."
            className="w-full rounded-xl border border-[#BFC5CC]/18 bg-[#090B10]/85 px-4 py-3 text-sm text-white placeholder-[#BFC5CC]/40 outline-none transition focus:border-[#FF6A22]"
          />
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6A22] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#090B10] transition hover:bg-[#ff7f42]"
        >
          <Send className="h-4 w-4" />
          <span>Submit Enquiry</span>
        </button>

        <a
          href={buildWhatsAppUrl(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BFC5CC]/20 bg-[#12161f] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#FF6A22]"
        >
          <MessageCircle className="h-4 w-4 text-[#FF6A22]" />
          <span>Direct WhatsApp</span>
        </a>
      </div>

      <p className="mt-3 font-mono text-[10px] text-[#BFC5CC]/55">
        {BRAND.whatsappConfigured
          ? 'Connects directly to IRONVAULT FITNESS Amravati.'
          : 'Note: WhatsApp destination uses a configurable placeholder number in src/config/business.ts.'}
      </p>
    </form>
  );
}
