export type EquipmentModelId =
  | 'smith-machine'
  | 'cable-crossover'
  | 'dumbbell-rack'
  | 'cardio-treadmill';

export type EquipmentCategory = 'All' | 'Strength Racks' | 'Cable Systems' | 'Free Weights' | 'Conditioning';

export interface EquipmentItem {
  id: EquipmentModelId;
  code: string;
  name: string;
  category: Exclude<EquipmentCategory, 'All'>;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  zone: string;
  focusAreas: string[];
  engineeringHighlights: string[];
  interactiveHint: string;
}

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'smith-machine',
    code: 'IV-01',
    name: 'Smith & Counterbalance Power Rack',
    category: 'Strength Racks',
    subtitle: 'Guided vertical barbell carriage with integrated plate storage',
    description:
      'Engineered for foundational compound lifts and confident progressive overload. Precision linear guide rods pair with multi-position anodized orange safety catches so beginners and experienced lifters alike can master squats, presses, and rows safely.',
    image: '/media/smith-machine.png',
    imageAlt: 'IronVault heavy-duty matte black Smith machine with calibrated weight plates and orange safety latches',
    zone: 'Main Strength Bay',
    focusAreas: ['Squat Mechanics', 'Incline & Flat Pressing', 'Controlled Lockouts'],
    engineeringHighlights: [
      'Laser-indexed dual upright columns with high-contrast height markers',
      'Linear chrome guide shafts with rotary lock-in bar hooks',
      'Six integrated horn pegs for calibrated bumper and iron plates',
    ],
    interactiveHint: 'Drag to orbit 360° • Toggle bar travel & plate load',
  },
  {
    id: 'cable-crossover',
    code: 'IV-02',
    name: 'Dual Pulley Cable Crossover Rig',
    category: 'Cable Systems',
    subtitle: 'Twin independent weight stacks with multi-grip overhead bridge',
    description:
      'Constant-tension biomechanics across every plane of motion. Dual vertically adjustable pulley carriages allow seamless transitions from unilateral rehabilitation work to heavy bilateral chest flyes, rows, and core rotations.',
    image: '/media/cable-crossover.png',
    imageAlt: 'IronVault dual-stack cable crossover functional rig with overhead pull-up bars and orange pin accents',
    zone: 'Functional Cable Floor',
    focusAreas: ['Constant-Tension Hypertrophy', 'Postural & Scapular Control', 'Multi-Angle Pull-Ups'],
    engineeringHighlights: [
      'Twin enclosed weight stacks with precision anodized selector pins',
      '18-point vertical carriage indexing along brushed steel columns',
      'Integrated multi-grip chin & pull-up arch with knurled handles',
    ],
    interactiveHint: 'Drag to orbit 360° • Animate cable stack motion',
  },
  {
    id: 'dumbbell-rack',
    code: 'IV-03',
    name: 'Three-Tier Hex Dumbbell Vault',
    category: 'Free Weights',
    subtitle: 'Illuminated angled steel rack with vulcanized hex dumbbells',
    description:
      'Built for structured progression from light movement learning to heavy free-weight mastery. Angled three-tier cradles with under-shelf warm orange task lighting keep every pair organized, balanced, and effortless to re-rack.',
    image: '/media/dumbbell-rack.png',
    imageAlt: 'IronVault three-tier hex dumbbell rack with warm orange under-shelf lighting in front of mirror wall',
    zone: 'Free Weight Gallery',
    focusAreas: ['Unilateral Stability', 'Full-Body Conditioning', 'Progressive Overload'],
    engineeringHighlights: [
      'Anti-roll six-sided vulcanized rubber dumbbell heads',
      'Ergonomic contoured chrome shafts with medium-depth knurling',
      'Heavy-gauge angled steel cradles with integrated LED shelf strips',
    ],
    interactiveHint: 'Drag to orbit 360° • Inspect tier geometry & lighting',
  },
  {
    id: 'cardio-treadmill',
    code: 'IV-04',
    name: 'Panoramic Conditioning Treadmill Line',
    category: 'Conditioning',
    subtitle: 'Slat-ready shock-absorbing deck in the sunlit perimeter wing',
    description:
      'Positioned along floor-to-ceiling architectural glass overlooking the exterior. Designed for aerobic base building, incline gait mechanics, and structured metabolic intervals without distracting clutter.',
    image: '/media/cardio-wing.png',
    imageAlt: 'IronVault panoramic cardio wing with twin rows of matte black commercial treadmills and orange ceiling lighting',
    zone: 'Glass Perimeter Conditioning Wing',
    focusAreas: ['Aerobic Base Building', 'Incline Endurance', 'Active Recovery'],
    engineeringHighlights: [
      'Low-impact cushioned running deck calibrated for sustained stride',
      'Tilted obsidian glass console with warm amber-orange telemetry readout',
      'Reinforced matte graphite handrails and twin-upright chassis',
    ],
    interactiveHint: 'Drag to orbit 360° • Toggle deck belt motion',
  },
];

export const FACILITY_ZONES = [
  {
    id: 'vault-portal',
    title: 'The Vault Threshold',
    caption: 'Concentric architectural steel rings illuminated in electric orange signal the transition from daily noise into deliberate focus.',
    image: '/media/vault-portal.png',
  },
  {
    id: 'gym-atrium',
    title: 'The Main Vault Atrium',
    caption: 'Multi-level industrial steel arches, natural skylight illumination, and an unobstructed central turf and conditioning hall.',
    image: '/media/gym-atrium.png',
  },
  {
    id: 'cardio-wing',
    title: 'Perimeter Conditioning Wing',
    caption: 'Floor-to-ceiling daylight glazing paired with acoustic-damped treadmills and structured mezzanine views.',
    image: '/media/cardio-wing.png',
  },
];
