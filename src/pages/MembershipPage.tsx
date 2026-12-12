import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowDown, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/business';
import { MEMBERSHIP_TIERS } from '../data/membership';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EnquiryForm } from '../components/ui/EnquiryForm';

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Facility Tour & Goal Mapping',
    detail: 'Walk the Amravati training floor, experience the equipment bays, and discuss your current baseline.',
  },
  {
    step: '02',
    title: 'Plan Selection & Orientation',
    detail: 'Choose an access or coached tier aligned with your schedule—pricing confirmed transparently at the desk.',
  },
  {
    step: '03',
    title: 'First Guided Session',
    detail: 'Step onto the floor with clear movement cues on racks, cables, and free weights from day one.',
  },
];

export function MembershipPage() {
  const [selectedTier, setSelectedTier] = useState('Guided Vault Membership');

  const handleSelectTier = (tierName: string) => {
    setSelectedTier(`${tierName} Membership`);
    const el = document.getElementById('membership-enquiry');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={`Membership • ${BRAND.fullLocation}`}
          title="Invest In Disciplined Consistency."
          description="Transparent membership pathways built around how you train. Official fee schedules and seasonal packages are provided directly via enquiry so every figure stays accurate."
        />

        {/* Pricing Placeholder Cards */}
        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {MEMBERSHIP_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col justify-between rounded-3xl border p-7 sm:p-8 ${
                tier.highlighted
                  ? 'border-[#FF6A22]/80 bg-gradient-to-b from-[#FF6A22]/12 via-[#111621] to-[#0b0e14] shadow-[0_24px_70px_-28px_rgba(255,106,34,0.45)]'
                  : 'border-[#BFC5CC]/15 bg-[#0e121a]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6A22]">
                    {tier.code}
                  </span>
                  <span className="rounded-full border border-[#BFC5CC]/20 bg-[#090B10]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#BFC5CC]">
                    {tier.badge}
                  </span>
                </div>

                <h2 className="font-display-vault mt-4 text-3xl font-bold uppercase text-white">
                  {tier.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#BFC5CC]/75">
                  {tier.summary}
                </p>

                {/* Explicit Placeholder Pricing Block */}
                <div className="mt-6 rounded-2xl border border-[#BFC5CC]/12 bg-[#090B10]/75 p-4">
                  <p className="font-display-vault text-2xl font-bold uppercase text-white">
                    {tier.pricePlaceholder}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#BFC5CC]/60">
                    {tier.billingPlaceholder}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#BFC5CC]/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A22]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectTier(tier.name)}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] transition ${
                    tier.highlighted
                      ? 'bg-[#FF6A22] text-[#090B10] hover:bg-[#ff7f42]'
                      : 'border border-[#BFC5CC]/25 bg-[#121722] text-white hover:border-[#FF6A22]'
                  }`}
                >
                  <span>Enquire About {tier.name}</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BRAND.name} Amravati, please share pricing and availability for ${tier.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#BFC5CC]/12 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#BFC5CC]/75 transition hover:border-[#FF6A22] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#FF6A22]" />
                  <span>Ask Fee Details on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Onboarding Pathway */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {ONBOARDING_STEPS.map((s) => (
            <div key={s.step} className="vault-glass rounded-2xl p-6">
              <span className="font-mono text-xs text-[#FF6A22]">Step {s.step}</span>
              <h3 className="font-display-vault mt-2 text-2xl font-bold uppercase text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-[#BFC5CC]/75">{s.detail}</p>
            </div>
          ))}
        </div>

        {/* Functional Membership Enquiry Form */}
        <div id="membership-enquiry" className="mt-20">
          <EnquiryForm
            key={selectedTier}
            defaultInterest={selectedTier}
            heading="Membership Enquiry"
            subheading="Confirm current fee plans, batch timings, and floor orientation availability at IRONVAULT FITNESS Amravati."
          />
        </div>
      </div>
    </div>
  );
}
