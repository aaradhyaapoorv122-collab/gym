import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, ArrowUpRight, Clock } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../config/business';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello IRONVAULT FITNESS Amravati, I would like to enquire about membership and training.'
  );

  return (
    <footer className="relative border-t border-[#BFC5CC]/12 bg-[#07090d]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block">
              <span className="font-display-vault text-2xl font-bold tracking-[0.14em] text-white">
                {BRAND.name}
              </span>
            </Link>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF6A22]">
              {BRAND.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#BFC5CC]/75">
              {BRAND.heroSupporting} Designed as an intentional strength and conditioning architecture in Amravati.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About & Story', to: '/about' },
                { label: '3D Equipment Lab', to: '/equipment' },
                { label: 'Membership', to: '/membership' },
                { label: 'Trainers', to: '/trainers' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-[#BFC5CC]/80 transition hover:text-[#FF6A22]"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-white">Location & Hours</h3>
            <div className="mt-4 space-y-3 text-sm text-[#BFC5CC]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A22]" />
                <span>{BRAND.addressPlaceholder}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A22]" />
                <div className="space-y-1">
                  {BRAND.openingHours.map((slot) => (
                    <p key={slot.day} className="text-xs">
                      <span className="text-white">{slot.day}:</span> {slot.hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Direct Enquiry */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-white">Direct Concierge</h3>
            <p className="mt-4 text-sm text-[#BFC5CC]/75">
              Speak directly with our Amravati onboarding desk for floor tours, coaching consults, and plan details.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6A22] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090B10] transition hover:bg-[#ff7f42]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BFC5CC]/20 bg-[#11151d] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#FF6A22]"
              >
                <span>Open Enquiry Form</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#BFC5CC]/10 pt-8 text-xs text-[#BFC5CC]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BRAND.name}. {BRAND.fullLocation}.</p>
          <p className="font-mono uppercase tracking-[0.18em]">
            {BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
