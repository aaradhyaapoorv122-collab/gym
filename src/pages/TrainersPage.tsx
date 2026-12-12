import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, Shield, ArrowDown } from 'lucide-react';
import { TRAINER_PROFILES } from '../data/trainers';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EnquiryForm } from '../components/ui/EnquiryForm';

export function TrainersPage() {
  const [selectedFocus, setSelectedFocus] = useState('Personal Training Assessment');

  const requestCoaching = (coachRole: string) => {
    setSelectedFocus(`Personal Training Assessment`);
    const el = document.getElementById('trainer-enquiry');
    el?.scrollIntoView({ behavior: 'smooth' });
    void coachRole;
  };

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Coaching Roster"
          title="Guidance Over Ego."
          description="At IRONVAULT FITNESS, coaches do not stand on the sidelines—they teach movement mechanics, spot safely, and build lasting beginner confidence."
        />

        {/* Trainer Profiles */}
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {TRAINER_PROFILES.map((trainer, idx) => (
            <motion.article
              key={trainer.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="vault-glass vault-glass-hover flex flex-col justify-between overflow-hidden rounded-3xl"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#090B10]">
                  <img
                    src={trainer.image}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = trainer.fallbackImage;
                    }}
                    alt={`${trainer.role} coaching inside IronVault Fitness`}
                    className="h-full w-full object-cover object-[62%_20%]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090B10] to-transparent" />
                </div>

                <div className="p-6 sm:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                    {trainer.role}
                  </p>
                  <h2 className="font-display-vault mt-1.5 text-2xl font-bold uppercase text-white">
                    {trainer.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#BFC5CC]/90">
                    {trainer.focus}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#BFC5CC]/75">
                    {trainer.bio}
                  </p>

                  {/* Explicit Credential Placeholders */}
                  <div className="mt-5 space-y-2 rounded-2xl border border-[#BFC5CC]/12 bg-[#090B10]/70 p-4 text-xs text-[#BFC5CC]/75">
                    <div className="flex items-start gap-2">
                      <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6A22]" />
                      <span>{trainer.credentialsPlaceholder}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6A22]" />
                      <span>{trainer.experiencePlaceholder}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6A22]" />
                      <span>{trainer.availabilityPlaceholder}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {trainer.pillars.map((p) => (
                      <span
                        key={p}
                        className="rounded-full border border-[#BFC5CC]/15 bg-[#090B10] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#BFC5CC]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                <button
                  type="button"
                  onClick={() => requestCoaching(trainer.role)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#FF6A22]/60 bg-[#FF6A22]/10 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#FF6A22] hover:text-[#090B10]"
                >
                  <span>Enquire Personal Training</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Personal Training Enquiry */}
        <div id="trainer-enquiry" className="mt-20">
          <EnquiryForm
            defaultInterest={selectedFocus}
            heading="Personal Training Consultation"
            subheading="Match with an IronVault coach in Amravati for beginner movement foundations, form correction, or structured strength programming."
          />
        </div>
      </div>
    </div>
  );
}
