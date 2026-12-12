import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Box, Image as ImageIcon } from 'lucide-react';
import { EQUIPMENT_ITEMS } from '../../data/equipment';
import { EquipmentStageCanvas } from '../three/EquipmentStageCanvas';
import { SectionHeader } from '../ui/SectionHeader';

export function EquipmentShowcaseSection() {
  const [selectedId, setSelectedId] = useState(EQUIPMENT_ITEMS[0].id);
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');

  const activeItem =
    EQUIPMENT_ITEMS.find((item) => item.id === selectedId) ?? EQUIPMENT_ITEMS[0];

  return (
    <section className="relative border-t border-[#BFC5CC]/10 bg-[#0b0e14] py-24 sm:py-32">
      <div className="vault-grid-overlay pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Interactive 3D Equipment Lab"
            title="Precision Iron. Inspect Every Machine."
            description="Switch seamlessly between interactive real-time 3D PBR equipment models and architectural studio photographs from the IronVault floor."
          />
          <Link
            to="/equipment"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#BFC5CC]/20 bg-[#11151d] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#FF6A22] lg:self-auto"
          >
            <span>Full Equipment Gallery</span>
            <ArrowUpRight className="h-4 w-4 text-[#FF6A22]" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Machine Selector List */}
          <div className="lg:col-span-4 space-y-3">
            {EQUIPMENT_ITEMS.map((item) => {
              const active = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-[#FF6A22]/75 bg-gradient-to-r from-[#FF6A22]/14 to-[#121620]'
                      : 'border-[#BFC5CC]/12 bg-[#0f131b]/75 hover:border-[#BFC5CC]/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                      {item.code} • {item.category}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active ? 'bg-[#FF6A22]' : 'bg-[#BFC5CC]/25'
                      }`}
                    />
                  </div>
                  <h3 className="font-display-vault mt-1.5 text-2xl font-bold uppercase text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#BFC5CC]/75">{item.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Interactive 3D / Photo Stage */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-full border border-[#BFC5CC]/15 bg-[#10141c] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                    viewMode === '3d'
                      ? 'bg-[#FF6A22] text-[#090B10]'
                      : 'text-[#BFC5CC] hover:text-white'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>Interactive 3D Model</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                    viewMode === 'photo'
                      ? 'bg-[#FF6A22] text-[#090B10]'
                      : 'text-[#BFC5CC] hover:text-white'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Floor Reference</span>
                </button>
              </div>
              <span className="font-mono text-[11px] text-[#BFC5CC]/65">
                {viewMode === '3d' ? activeItem.interactiveHint : `Zone: ${activeItem.zone}`}
              </span>
            </div>

            <div className="h-[380px] sm:h-[460px] w-full" data-cursor={viewMode === '3d' ? '3d' : undefined}>
              {viewMode === '3d' ? (
                <EquipmentStageCanvas
                  modelId={activeItem.id}
                  fallbackImage={activeItem.image}
                  title={activeItem.name}
                />
              ) : (
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#BFC5CC]/15 bg-[#090B10]">
                  <img
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6A22]">
                        {activeItem.zone}
                      </p>
                      <p className="font-display-vault text-2xl font-bold uppercase text-white">
                        {activeItem.name}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Machine Spec Bar */}
            <div className="vault-glass rounded-2xl p-6">
              <p className="text-sm leading-relaxed text-[#BFC5CC]/85">
                {activeItem.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeItem.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[#BFC5CC]/15 bg-[#090B10]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#BFC5CC]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
