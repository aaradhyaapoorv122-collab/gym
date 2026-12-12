export interface StoryChapter {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  narrative: string;
  cueTitle: string;
  cueDetail: string;
  startTime: number;
  endTime: number;
  image: string;
  fallbackImage: string;
}

export const TRANSFORMATION_CHAPTERS: StoryChapter[] = [
  {
    id: 'threshold',
    stepNumber: '01',
    title: 'The First Step',
    subtitle: 'Hesitation gives way to decision',
    narrative:
      'Every transformation begins long before the first barbell is lifted—at home, holding a pair of training shoes, deciding that tonight is the night you show up for yourself.',
    cueTitle: 'Beginner Mindset',
    cueDetail: 'Acknowledging uncertainty without letting it dictate your direction.',
    startTime: 0,
    endTime: 5.4,
    image: '/media/frames/beginner-sofa.jpg',
    fallbackImage: '/media/vault-portal.png',
  },
  {
    id: 'arrival',
    stepNumber: '02',
    title: 'Entering The Vault',
    subtitle: 'An environment engineered for focus',
    narrative:
      'Stepping through the illuminated IronVault doors, intimidation is replaced by architectural calm—clean sightlines, disciplined lighting, and a floor designed for purposeful movement.',
    cueTitle: 'The Environment',
    cueDetail: 'Obsidian steel, warm amber lines, and space that invites learning.',
    startTime: 5.5,
    endTime: 11.4,
    image: '/media/frames/vault-entrance.jpg',
    fallbackImage: '/media/gym-atrium.png',
  },
  {
    id: 'guidance',
    stepNumber: '03',
    title: 'Guided Technique',
    subtitle: 'Learning mechanics before adding load',
    narrative:
      'A supportive IronVault coach meets the beginner beside the cable station—breaking down posture, hand placement, and breathing so every rep builds skill rather than strain.',
    cueTitle: 'Coach-Led Fundamentals',
    cueDetail: 'Hands-on alignment, clear cues, and patient progression.',
    startTime: 11.5,
    endTime: 18.2,
    image: '/media/frames/trainer-coaching.jpg',
    fallbackImage: '/media/cable-crossover.png',
  },
  {
    id: 'confidence',
    stepNumber: '04',
    title: 'Consistency Into Strength',
    subtitle: 'Forged through discipline',
    narrative:
      'Week after week, controlled lat pulldowns and structured compound sessions build posture, composure, and undeniable self-assurance—standing tall at the center of the Vault.',
    cueTitle: 'Visible Confidence',
    cueDetail: 'Calm execution, upright posture, and ownership of the space.',
    startTime: 18.3,
    endTime: 25.0,
    image: '/media/frames/confident-athlete.jpg',
    fallbackImage: '/media/vault-portal.png',
  },
];
