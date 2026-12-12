export interface MembershipTier {
  id: string;
  code: string;
  name: string;
  badge: string;
  pricePlaceholder: string;
  billingPlaceholder: string;
  summary: string;
  includes: string[];
  highlighted?: boolean;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'foundation',
    code: 'TIER 01',
    name: 'Foundation Access',
    badge: 'Core Floor',
    pricePlaceholder: 'INR [PRICE PLACEHOLDER]',
    billingPlaceholder: '[BILLING CYCLE PLACEHOLDER]',
    summary:
      'Designed for members seeking full access to the strength bay, free weight vault, and perimeter conditioning wing.',
    includes: [
      'Full training floor & conditioning wing access',
      'Initial movement & equipment orientation session',
      'Locker & changing suite access [AMENITY DETAILS PLACEHOLDER]',
      'Structured beginner floor etiquette & safety briefing',
    ],
  },
  {
    id: 'guided',
    code: 'TIER 02',
    name: 'Guided Vault',
    badge: 'Most Structured',
    pricePlaceholder: 'INR [PRICE PLACEHOLDER]',
    billingPlaceholder: '[BILLING CYCLE PLACEHOLDER]',
    summary:
      'Pairs full IronVault floor access with scheduled technique check-ins and foundational programming for consistent progression.',
    includes: [
      'Everything in Foundation Access',
      'Scheduled technique & posture check-ins [FREQUENCY PLACEHOLDER]',
      'Custom training split blueprint [PROGRAM DETAILS PLACEHOLDER]',
      'Priority onboarding with an IronVault coach',
    ],
    highlighted: true,
  },
  {
    id: 'coaching-private',
    code: 'TIER 03',
    name: '1-on-1 Coaching Vault',
    badge: 'Dedicated Coach',
    pricePlaceholder: 'INR [PRICE PLACEHOLDER]',
    billingPlaceholder: '[PACKAGE DURATION PLACEHOLDER]',
    summary:
      'Dedicated personal coaching for beginners or athletes who want every rep, tempo, and progression block guided directly.',
    includes: [
      'Dedicated 1-on-1 personal training sessions [SESSION COUNT PLACEHOLDER]',
      'Individualized form coaching across racks, cables & free weights',
      'Ongoing technique video/movement review & load tracking',
      'Flexible scheduling via direct Amravati concierge desk',
    ],
  },
];
