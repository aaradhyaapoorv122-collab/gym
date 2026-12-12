import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/business';
import { FACILITY_ZONES } from '../data/equipment';
import { SectionHeader } from '../components/ui/SectionHeader';
import { HeroVaultScene } from '../components/three/HeroVaultScene';
import { TransformationStorySection } from '../components/sections/TransformationStorySection';

export function AboutPage() {
  return (
    <div className="pt-24">
      {/* Architectural Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow={`About • ${BRAND.fullLocation}`}
                title="FORGED THROUGH DISCIPLINE."
                description="IRONVAULT FITNESS was conceived to strip away the chaos and intimidation of ordinary commercial gyms—replacing it with architectural clarity, serious iron, and patient human coaching."
              />
              <div className="mt-8 space-y-4 text-sm leading-relaxed text-[#BFC5CC]/80 sm:text-base">
                <p>
                  In Amravati, Maharashtra, we saw two extremes: overcrowded rooms with neglected equipment, or intimidating spaces where beginners were left guessing on their own.
                </p>
                <p>
                  IRONVAULT bridges that gap. Every line of steel, every amber floor marker, and every coaching cue exists to help ordinary people build extraordinary consistency.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6A22] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#090B10] transition hover:bg-[#ff7f42]"
                >
                  <span>View Membership</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/equipment"
                  className="inline-flex items-center gap-2 rounded-full border border-[#BFC5CC]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#FF6A22]"
                >
                  <span>Inspect 3D Equipment</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-[380px] sm:h-[460px] overflow-hidden rounded-3xl border border-[#BFC5CC]/15" data-cursor="3d">
                <HeroVaultScene scrollProgress={0.35} />
                <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-[#BFC5CC]/15 bg-[#090B10]/85 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6A22]">
                    Interactive 3D Vault Architecture
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gym Environment Gallery */}
      <section className="border-t border-[#BFC5CC]/10 bg-[#0b0e14] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Spatial Architecture"
            title="Inside The IronVault Floor"
            description="Explore the three primary architectural environments that define training inside our Amravati facility."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {FACILITY_ZONES.map((zone, idx) => (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="vault-glass vault-glass-hover overflow-hidden rounded-2xl"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={zone.image}
                    alt={zone.title}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                    Architecture 0{idx + 1}
                  </span>
                  <h3 className="font-display-vault mt-1.5 text-2xl font-bold uppercase text-white">
                    {zone.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#BFC5CC]/75">{zone.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Transformation Story & Video */}
      <TransformationStorySection />
    </div>
  );
}
