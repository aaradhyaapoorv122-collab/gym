import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Box, Image as ImageIcon, Check, ArrowUpRight } from 'lucide-react';
import { EQUIPMENT_ITEMS, EquipmentCategory, EquipmentItem } from '../data/equipment';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EquipmentStageCanvas } from '../components/three/EquipmentStageCanvas';

const CATEGORIES: EquipmentCategory[] = [
  'All',
  'Strength Racks',
  'Cable Systems',
  'Free Weights',
  'Conditioning',
];

export function EquipmentPage() {
  const [category, setCategory] = useState<EquipmentCategory>('All');
  const [selected, setSelected] = useState<EquipmentItem>(EQUIPMENT_ITEMS[0]);
  const [stageMode, setStageMode] = useState<'3d' | 'photo'>('3d');

  const filtered =
    category === 'All'
      ? EQUIPMENT_ITEMS
      : EQUIPMENT_ITEMS.filter((e) => e.category === category);

  const handleCategoryChange = (cat: EquipmentCategory) => {
    setCategory(cat);
    const list = cat === 'All' ? EQUIPMENT_ITEMS : EQUIPMENT_ITEMS.filter((e) => e.category === cat);
    if (list.length > 0 && !list.some((item) => item.id === selected.id)) {
      setSelected(list[0]);
    }
  };

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Equipment Gallery & 3D Inspector"
          title="Built For Heavy Truth."
          description="Every machine inside IRONVAULT FITNESS is selected for biomechanical smoothness, structural rigidity, and intuitive adjustment. Rotate, inspect, and compare each station below."
        />

        {/* Category Filter Bar */}
        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition ${
                category === cat
                  ? 'bg-[#FF6A22] text-[#090B10] font-bold'
                  : 'border border-[#BFC5CC]/18 bg-[#11151d] text-[#BFC5CC] hover:border-[#FF6A22]/60 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main 3D Inspector Stage */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-full border border-[#BFC5CC]/15 bg-[#10141c] p-1">
                <button
                  type="button"
                  onClick={() => setStageMode('3d')}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                    stageMode === '3d' ? 'bg-[#FF6A22] text-[#090B10]' : 'text-[#BFC5CC] hover:text-white'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>3D Interactive Model</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageMode('photo')}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                    stageMode === 'photo' ? 'bg-[#FF6A22] text-[#090B10]' : 'text-[#BFC5CC] hover:text-white'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Studio Floor Photo</span>
                </button>
              </div>
              <span className="font-mono text-[11px] text-[#BFC5CC]/70">
                {selected.code} • {selected.zone}
              </span>
            </div>

            <div className="h-[420px] sm:h-[520px]" data-cursor={stageMode === '3d' ? '3d' : undefined}>
              {stageMode === '3d' ? (
                <EquipmentStageCanvas
                  modelId={selected.id}
                  fallbackImage={selected.image}
                  title={selected.name}
                />
              ) : (
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#BFC5CC]/15 bg-[#090B10]">
                  <img
                    src={selected.image}
                    alt={selected.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Engineering Specifications Panel */}
          <div className="lg:col-span-4">
            <div className="vault-glass flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF6A22]">
                  {selected.code} • {selected.category}
                </p>
                <h2 className="font-display-vault mt-2 text-3xl font-bold uppercase text-white">
                  {selected.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#BFC5CC]/75">
                  {selected.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#BFC5CC]/85">
                  {selected.description}
                </p>

                <div className="mt-6 border-t border-[#BFC5CC]/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                    Engineering Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selected.engineeringHighlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5 text-xs text-[#BFC5CC]/80">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6A22]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#BFC5CC]/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                    Training Focus
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selected.focusAreas.map((f) => (
                      <span
                        key={f}
                        className="rounded-full border border-[#BFC5CC]/15 bg-[#090B10] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#BFC5CC]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/membership"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6A22] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#090B10] transition hover:bg-[#ff7f42]"
                >
                  <span>Train On This Floor</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* All Equipment Cards Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => {
            const isSelected = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelected(item);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className={`group overflow-hidden rounded-2xl border text-left transition ${
                  isSelected
                    ? 'border-[#FF6A22] bg-[#151923]'
                    : 'border-[#BFC5CC]/15 bg-[#0e121a] hover:border-[#BFC5CC]/35'
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#090B10]/85 px-2.5 py-1 font-mono text-[10px] text-[#FF6A22]">
                    {item.code}
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BFC5CC]/65">
                    {item.category}
                  </p>
                  <h3 className="font-display-vault mt-1 text-xl font-bold uppercase text-white">
                    {item.name}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
