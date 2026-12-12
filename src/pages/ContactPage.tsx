import { MapPin, Clock, Phone, Mail, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/business';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EnquiryForm } from '../components/ui/EnquiryForm';

export function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name} (${BRAND.fullLocation}), I would like to schedule a gym tour and enquire about membership.`
  );

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={`Contact • ${BRAND.fullLocation}`}
          title="Enter The Vault."
          description="Reach our Amravati concierge desk to arrange a facility walkthrough, confirm opening hours, or speak directly with our coaching team."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left: Location, Hours, WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="vault-glass rounded-2xl p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6A22]/15 text-[#FF6A22]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                    Location
                  </p>
                  <h2 className="font-display-vault mt-1 text-2xl font-bold uppercase text-white">
                    {BRAND.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#BFC5CC]/80">
                    {BRAND.addressPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#BFC5CC]/10 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6A22]/15 text-[#FF6A22]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                    Opening Hours
                  </p>
                  <div className="mt-2 space-y-1.5 text-sm text-[#BFC5CC]/85">
                    {BRAND.openingHours.map((slot) => (
                      <p key={slot.day}>
                        <span className="font-medium text-white">{slot.day}:</span> {slot.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#BFC5CC]/10 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6A22]/15 text-[#FF6A22]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                    Direct Desk
                  </p>
                  <p className="mt-1 text-sm text-white">{BRAND.phoneDisplay}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-[#BFC5CC]/75">
                    <Mail className="h-3.5 w-3.5 text-[#FF6A22]" />
                    <span>{BRAND.contactEmail}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Integration Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#FF6A22]/45 bg-gradient-to-br from-[#FF6A22]/15 via-[#12161f] to-[#090B10] p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6A22]">
                Instant Messaging
              </p>
              <h3 className="font-display-vault mt-1.5 text-2xl font-bold uppercase text-white">
                WhatsApp Concierge
              </h3>
              <p className="mt-2 text-sm text-[#BFC5CC]/80">
                Prefer messaging directly? Start a pre-filled WhatsApp conversation for membership details, tour slots, or personal training enquiries.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6A22] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#090B10] transition hover:bg-[#ff7f42]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <p className="mt-3 font-mono text-[10px] text-[#BFC5CC]/60">
                Configurable in src/config/business.ts (`whatsappNumber`).
              </p>
            </div>
          </div>

          {/* Right: Functional Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              defaultInterest="Facility Tour (Amravati)"
              heading="Send Us A Message"
              subheading="Whether you are stepping into a gym for the first time or looking for structured strength coaching in Amravati, tell us how we can help."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
