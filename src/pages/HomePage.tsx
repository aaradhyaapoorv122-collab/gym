import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Play,
  ShieldCheck,
  Compass,
  Layers,
  Award,
} from 'lucide-react';
import { BRAND } from '../config/business';
import { FACILITY_ZONES } from '../data/equipment';
import { TRAINER_PROFILES } from '../data/trainers';
import { HeroVaultScene } from '../components/three/HeroVaultScene';
import { EquipmentShowcaseSection } from '../components/sections/EquipmentShowcaseSection';
import { TransformationStorySection } from '../components/sections/TransformationStorySection';
import { SectionHeader } from '../components/ui/SectionHeader';

const BRAND_STATEMENTS = [
  {
    code: '01',
    icon: ShieldCheck,
    title: 'Architectural Discipline',
    detail: 'Obsidian steel, calibrated lighting, and deliberate sightlines free of visual noise.',
  },
  {
    code: '02',
    icon: Compass,
    title: 'Beginner-First Guidance',
    detail: 'Every new member learns mechanics, breathing, and tempo before chasing heavy load.',
  },
  {
    code: '03',
    icon: Layers,
    title: 'Commercial Biomechanics',
    detail: 'Precision racks, dual pulley towers, hex free weights, and sunlit conditioning lines.',
  },
  {
    code: '04',
    icon: Award,
    title: 'Amravati Standard',
    detail: 'Built for Maharashtra’s emerging strength community. Forged through discipline.',
  },
];

export function HomePage() {
  const [heroScroll, setHeroScroll] = useState(0);
  const [heroMode, setHeroMode] = useState<'3d' | 'video'>('3d');
  const [heroVideoError, setHeroVideoError] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 900;
      setHeroScroll(Math.min(1, Math.max(0, window.scrollY / h)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const leadTrainer = TRAINER_PROFILES[0];

  return (
    <div>
      {/* 1. FULL-SCREEN CINEMATIC 3D + VIDEO HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#090B10] pt-20">
        {/* Background Layer: Live 3D Vault Scene OR Full-Screen Hero Video */}
        <div className="absolute inset-0 z-0" data-cursor={heroMode === '3d' ? '3d' : undefined}>
          {heroMode === '3d' ? (
            <HeroVaultScene scrollProgress={heroScroll} />
          ) : !heroVideoError ? (
            <video
              src="/media/ironvault-story.mp4"
              poster="/media/gym-atrium.png"
              autoPlay
              loop
              muted
              playsInline
              onError={() => setHeroVideoError(true)}
              className="h-full w-full object-cover opacity-65"
            />
          ) : (
            <img
              src="/media/gym-atrium.png"
              alt="IronVault Fitness Amravati architectural gym atrium"
              className="h-full w-full object-cover opacity-65"
            />
          )}
        </div>

        {/* Contrast & Depth Vignettes (pointer-events-none so 3D mouse parallax still tracks) */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#090B10]/88 via-[#090B10]/38 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#090B10] via-transparent to-[#090B10]/35" />

        {/* Foreground Content */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#FF6A22]/40 bg-[#090B10]/75 px-3.5 py-1.5 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#FF6A22]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#BFC5CC]">
                  {BRAND.fullLocation} • {BRAND.tagline}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display-vault mt-6 text-5xl font-extrabold uppercase leading-[0.88] tracking-[0.02em] text-white sm:text-7xl lg:text-[5.5rem]"
              >
                BUILD YOUR
                <span className="block text-metallic">STRONGER SELF.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-[#BFC5CC]/90 sm:text-xl"
              >
                {BRAND.heroSupporting} Step inside an architectural training environment built for precision strength, guided technique, and lasting discipline.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/membership"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF6A22] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#090B10] shadow-[0_14px_40px_-10px_rgba(255,106,34,0.65)] transition hover:bg-[#ff7f42]"
                >
                  <span>Explore Membership</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <a
                  href="#transformation-story"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#BFC5CC]/25 bg-[#11151d]/80 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:border-[#FF6A22]"
                >
                  <span>Discover Our Story</span>
                </a>
              </motion.div>

              {/* Hero Scene Mode Toggle */}
              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#BFC5CC]/15 bg-[#090B10]/75 p-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setHeroMode('3d')}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition ${
                    heroMode === '3d' ? 'bg-[#FF6A22] text-[#090B10] font-bold' : 'text-[#BFC5CC]/75 hover:text-white'
                  }`}
                >
                  3D Vault Environment
                </button>
                <button
                  type="button"
                  onClick={() => setHeroMode('video')}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition ${
                    heroMode === 'video' ? 'bg-[#FF6A22] text-[#090B10] font-bold' : 'text-[#BFC5CC]/75 hover:text-white'
                  }`}
                >
                  Cinema Film View
                </button>
              </div>
            </div>

            {/* Right-bottom Hero Cinema Video Preview Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35 }}
              className="lg:col-span-5 lg:justify-self-end"
            >
              <a
                href="#transformation-story"
                className="vault-glass vault-glass-hover group block w-full max-w-md overflow-hidden rounded-2xl p-2.5"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-[#090B10]">
                  {!heroVideoError ? (
                    <video
                      src="/media/ironvault-story.mp4"
                      poster="/media/gym-atrium.png"
                      autoPlay
                      loop
                      muted
                      playsInline
                      onError={() => setHeroVideoError(true)}
                      className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src="/media/gym-atrium.png"
                      alt="IronVault Fitness interior preview"
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B10]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6A22]">
                        Hero Cinema Reel
                      </p>
                      <p className="text-xs font-semibold text-white">
                        Inside The Amravati Vault
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6A22] text-[#090B10] transition group-hover:scale-110">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>
                </div>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#brand-pillars"
          aria-label="Scroll to brand pillars"
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.26em] text-[#BFC5CC]/65 transition hover:text-[#FF6A22]"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#FF6A22]" />
        </a>
      </section>

      {/* 2. ANIMATED BRAND STATEMENTS / PILLARS */}
      <section id="brand-pillars" className="border-t border-[#BFC5CC]/10 bg-[#090B10] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_STATEMENTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="vault-glass vault-glass-hover rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#FF6A22]">{item.code}</span>
                    <Icon className="h-4 w-4 text-[#BFC5CC]/70" />
                  </div>
                  <h3 className="font-display-vault mt-4 text-2xl font-bold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#BFC5CC]/75">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURAL FACILITIES SHOWCASE */}
      <section className="border-t border-[#BFC5CC]/10 bg-[#0a0d13] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="The Facility Architecture"
              title="An Environment Built For Focus"
              description="Every zone inside IRONVAULT FITNESS is intentionally lit and acoustically composed—pairing raw industrial steel with warm amber guidance."
            />
            <Link
              to="/about"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#BFC5CC]/20 bg-[#11151d] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#FF6A22] lg:self-auto"
            >
              <span>Explore Our Philosophy</span>
              <ArrowUpRight className="h-4 w-4 text-[#FF6A22]" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {FACILITY_ZONES.map((zone, idx) => (
              <motion.article
                key={zone.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="vault-glass vault-glass-hover group overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={zone.image}
                    alt={zone.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10] via-transparent to-transparent opacity-85" />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                    Zone 0{idx + 1}
                  </p>
                  <h3 className="font-display-vault mt-1.5 text-2xl font-bold uppercase text-white">
                    {zone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#BFC5CC]/75">
                    {zone.caption}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D EQUIPMENT SHOWCASE */}
      <EquipmentShowcaseSection />

      {/* 5. TRANSFORMATION STORY & FILM */}
      <TransformationStorySection />

      {/* 6. TRAINER INTRODUCTION */}
      <section className="border-t border-[#BFC5CC]/10 bg-[#0b0e14] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#BFC5CC]/15 bg-[#090B10]">
                <img
                  src="/media/frames/trainer-intro.jpg"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/media/cable-crossover.png';
                  }}
                  alt="IronVault coach welcoming and guiding a beginner on the cable machine"
                  className="aspect-[16/10] w-full object-cover object-[60%_20%]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090B10] to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                      Coaching Standard
                    </p>
                    <p className="font-display-vault text-xl font-bold uppercase text-white">
                      Supportive. Technical. Present.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <SectionHeader
                eyebrow="Coach-Guided Progression"
                title="Learn Technique From Day One"
                description="Walking onto a strength floor shouldn’t feel overwhelming. Our coaching staff meets beginners where they are—teaching posture, bracing, cable tension, and barbell confidence step by step."
              />

              <div className="mt-8 vault-glass rounded-2xl p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                  {leadTrainer.role}
                </p>
                <p className="font-display-vault mt-1 text-2xl font-bold uppercase text-white">
                  {leadTrainer.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#BFC5CC]/80">
                  {leadTrainer.bio}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {leadTrainer.pillars.map((pillar) => (
                    <span
                      key={pillar}
                      className="rounded-full border border-[#BFC5CC]/15 bg-[#090B10] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#BFC5CC]"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  to="/trainers"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6A22] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#090B10] transition hover:bg-[#ff7f42]"
                >
                  <span>Meet Coaching Team</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#BFC5CC]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#FF6A22]"
                >
                  <span>Book Floor Assessment</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. FINAL MEMBERSHIP CTA */}
      <section className="relative overflow-hidden border-t border-[#BFC5CC]/10 bg-[#090B10] py-24 sm:py-32">
        <img
          src="/media/vault-portal.png"
          alt="IronVault concentric steel portal"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/75 to-[#090B10]" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF6A22]">
            {BRAND.tagline}
          </p>
          <h2 className="font-display-vault mt-4 text-4xl font-extrabold uppercase leading-[0.92] text-white sm:text-6xl lg:text-7xl">
            STEP THROUGH THE VAULT IN AMRAVATI.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-[#BFC5CC]/85 sm:text-lg">
            Whether it is your very first session or your next phase of strength, explore our membership options or schedule a guided walkthrough.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF6A22] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#090B10] shadow-[0_14px_40px_-10px_rgba(255,106,34,0.7)] transition hover:bg-[#ff7f42]"
            >
              <span>Explore Membership</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#BFC5CC]/30 bg-[#090B10]/70 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:border-[#FF6A22]"
            >
              <span>Contact Concierge</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
