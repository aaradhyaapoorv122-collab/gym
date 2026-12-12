export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  credentialsPlaceholder: string;
  experiencePlaceholder: string;
  availabilityPlaceholder: string;
  image: string;
  fallbackImage: string;
  pillars: string[];
}

export const TRAINER_PROFILES: TrainerProfile[] = [
  {
    id: 'lead-strength-coach',
    name: '[HEAD COACH NAME PLACEHOLDER]',
    role: 'Lead Strength & Foundations Coach',
    focus: 'Beginner Biomechanics, Compound Technique & Progressive Confidence',
    bio: 'Leads IronVault’s signature beginner-to-confident-lifter onboarding in Amravati—breaking down posture, bracing, cable control, and rack safety without ego or rushed cues.',
    credentialsPlaceholder: '[CERTIFICATIONS & ACCREDITATIONS PLACEHOLDER]',
    experiencePlaceholder: '[COACHING EXPERIENCE PLACEHOLDER]',
    availabilityPlaceholder: '[SHIFT HOURS PLACEHOLDER]',
    image: '/media/frames/trainer-intro.jpg',
    fallbackImage: '/media/cable-crossover.png',
    pillars: ['Form-First Progression', 'Supportive Cueing', 'Cable & Compound Mastery'],
  },
  {
    id: 'hypertrophy-conditioning-coach',
    name: '[COACH NAME PLACEHOLDER — STRENGTH]',
    role: 'Strength & Conditioning Specialist',
    focus: 'Barbell Mechanics, Hypertrophy Structure & Aerobic Base',
    bio: 'Builds sustainable weekly training blocks tailored to working professionals, students, and returning athletes—balancing heavy strength work with joint-friendly conditioning.',
    credentialsPlaceholder: '[CERTIFICATIONS & ACCREDITATIONS PLACEHOLDER]',
    experiencePlaceholder: '[COACHING EXPERIENCE PLACEHOLDER]',
    availabilityPlaceholder: '[SHIFT HOURS PLACEHOLDER]',
    image: '/media/frames/trainer-coaching.jpg',
    fallbackImage: '/media/smith-machine.png',
    pillars: ['Structured Splits', 'Load Management', 'Long-Term Consistency'],
  },
  {
    id: 'movement-mobility-coach',
    name: '[COACH NAME PLACEHOLDER — MOBILITY]',
    role: 'Movement Quality & Onboarding Coach',
    focus: 'Postural Alignment, Scapular Control & First-Week Confidence',
    bio: 'Guides first-time gym entrants through the Vault Threshold—transforming initial hesitation into calm competence across dumbbells, lat pulldowns, and core stability.',
    credentialsPlaceholder: '[CERTIFICATIONS & ACCREDITATIONS PLACEHOLDER]',
    experiencePlaceholder: '[COACHING EXPERIENCE PLACEHOLDER]',
    availabilityPlaceholder: '[SHIFT HOURS PLACEHOLDER]',
    image: '/media/frames/lat-pulldown.jpg',
    fallbackImage: '/media/dumbbell-rack.png',
    pillars: ['Zero-Intimidation Onboarding', 'Scapular & Core Control', 'Habit Architecture'],
  },
];
