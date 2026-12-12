import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Film } from 'lucide-react';
import { TRANSFORMATION_CHAPTERS } from '../../data/story';
import { SectionHeader } from '../ui/SectionHeader';

export function TransformationStorySection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const activeChapter = TRANSFORMATION_CHAPTERS[activeIndex];

  // Sync active chapter highlight when user watches the video
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const handleTimeUpdate = () => {
      const t = vid.currentTime;
      const idx = TRANSFORMATION_CHAPTERS.findIndex(
        (ch) => t >= ch.startTime && t <= ch.endTime
      );
      if (idx !== -1 && idx !== activeIndex) {
        setActiveIndex(idx);
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    vid.addEventListener('timeupdate', handleTimeUpdate);
    vid.addEventListener('play', handlePlay);
    vid.addEventListener('pause', handlePause);
    return () => {
      vid.removeEventListener('timeupdate', handleTimeUpdate);
      vid.removeEventListener('play', handlePlay);
      vid.removeEventListener('pause', handlePause);
    };
  }, [activeIndex]);

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    const vid = videoRef.current;
    if (vid && !videoFailed) {
      vid.currentTime = TRANSFORMATION_CHAPTERS[idx].startTime + 0.1;
      vid.play().catch(() => {
        // Autoplay restriction fallback handled via play button
      });
    }
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <section id="transformation-story" className="relative overflow-hidden border-t border-[#BFC5CC]/10 bg-[#090B10] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(255,106,34,0.09),transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Transformation Film & Narrative"
          title="From First Step To Unshakeable Form"
          description="Follow an ordinary beginner stepping into IRONVAULT FITNESS for the first time—guided patiently from uncertainty at home to calm, coached strength inside the Vault."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Synchronized Cinematic Video & Chapter Still Stage */}
          <div className="lg:col-span-7 space-y-5">
            <div className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-[#BFC5CC]/15 bg-[#0e121a] shadow-2xl">
              {!videoFailed ? (
                <video
                  ref={videoRef}
                  src="/media/ironvault-story.mp4"
                  poster="/media/frames/vault-entrance.jpg"
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onError={() => setVideoFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={activeChapter.image}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = activeChapter.fallbackImage;
                  }}
                  alt={activeChapter.title}
                  className="h-full w-full object-cover object-top"
                />
              )}

              {/* Subtle cinematic edge gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10]/85 via-transparent to-[#090B10]/30" />

              {/* Top chapter readout */}
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFC5CC]/20 bg-[#090B10]/80 px-3 py-1 backdrop-blur-md">
                  <Film className="h-3.5 w-3.5 text-[#FF6A22]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                    Chapter {activeChapter.stepNumber} — {activeChapter.title}
                  </span>
                </div>

                {!videoFailed && (
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute transformation film' : 'Mute transformation film'}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BFC5CC]/20 bg-[#090B10]/80 text-[#BFC5CC] backdrop-blur-md transition hover:border-[#FF6A22] hover:text-white"
                  >
                    {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                )}
              </div>

              {/* Center Play/Pause trigger when paused */}
              {!videoFailed && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause transformation story video' : 'Play transformation story video'}
                  className={`absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-full border border-[#FF6A22]/60 bg-[#090B10]/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition hover:bg-[#FF6A22] hover:text-[#090B10]`}
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                  <span>{isPlaying ? 'Pause Film' : 'Watch Full Journey'}</span>
                </button>
              )}
            </div>

            {/* Active Character & Story Frame Preview Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="vault-glass grid overflow-hidden rounded-2xl sm:grid-cols-5"
              >
                <div className="relative aspect-[16/10] sm:col-span-2 sm:aspect-auto">
                  <img
                    src={activeChapter.image}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = activeChapter.fallbackImage;
                    }}
                    alt={activeChapter.title}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#090B10] to-transparent" />
                </div>
                <div className="p-5 sm:col-span-3 sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                    {activeChapter.cueTitle}
                  </p>
                  <h3 className="font-display-vault mt-1 text-2xl font-bold uppercase text-white">
                    {activeChapter.subtitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#BFC5CC]/80">
                    {activeChapter.narrative}
                  </p>
                  <p className="mt-3 border-t border-[#BFC5CC]/10 pt-3 font-mono text-[11px] text-[#BFC5CC]/65">
                    Focus: {activeChapter.cueDetail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Interactive 4-Step Story Timeline Selector */}
          <div className="lg:col-span-5 space-y-3">
            {TRANSFORMATION_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`group w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#FF6A22]/70 bg-gradient-to-r from-[#FF6A22]/12 via-[#151a24] to-[#0e121a] shadow-[0_14px_40px_-20px_rgba(255,106,34,0.45)]'
                      : 'border-[#BFC5CC]/12 bg-[#0e1219]/75 hover:border-[#BFC5CC]/30 hover:bg-[#131822]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.24em] ${
                          isActive ? 'text-[#FF6A22]' : 'text-[#BFC5CC]/55'
                        }`}
                      >
                        Stage {chapter.stepNumber}
                      </span>
                      <h3 className="font-display-vault mt-1 text-2xl font-bold uppercase tracking-[0.04em] text-white">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#BFC5CC]/80">
                        {chapter.subtitle}
                      </p>
                    </div>
                    <span
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs transition ${
                        isActive
                          ? 'border-[#FF6A22] bg-[#FF6A22] text-[#090B10] font-bold'
                          : 'border-[#BFC5CC]/20 text-[#BFC5CC]/60 group-hover:border-[#FF6A22]/60'
                      }`}
                    >
                      {chapter.stepNumber}
                    </span>
                  </div>
                </button>
              );
            })}

            <div className="rounded-2xl border border-[#BFC5CC]/10 bg-[#10141c]/70 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                Character Consistency Standard
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#BFC5CC]/75">
                Designed around real beginner progression in Amravati: one beginner, one coach, consistent technique cues, and measurable mastery before heavy load.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
