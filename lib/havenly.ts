export type PillarCategory =
  | 'handpicked'
  | 'places'
  | 'lifestyle';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'sqft-desc';

export type SettingPreference = 'coastal' | 'countryside' | 'hillside';
export type LightPreference = 'morning-terrace' | 'courtyard-garden' | 'sea-breeze';
export type PacePreference = 'quiet-retreat' | 'village-walkable' | 'gathering-host';

export interface Residence {
  id: string;
  title: string;
  location: string;
  region: SettingPreference;
  category: PillarCategory;
  categoryLabel: string;
  price: number;
  sqft: number;
  bedrooms: number;
  bathrooms: number;
  yearRestored: number;
  image: string;
  backdropGradient: string;
  summary: string;
  architecturalNotes: string;
  highlights: string[];
  lightTag: LightPreference;
  paceTag: PacePreference;
}

export interface PillarCardData {
  id: PillarCategory;
  title: string;
  description: string;
  image: string;
  alt: string;
  backdropClass: string;
}

export interface NeighborhoodProfile {
  id: SettingPreference;
  name: string;
  subtitle: string;
  description: string;
  walkScore: number;
  sunDaysPerYear: number;
  avgLotSize: string;
  signatureFeature: string;
  image: string;
  backdropClass: string;
}

export interface ContactFormInput {
  fullName: string;
  email: string;
  inquiryType: string;
  residenceInterest: string;
  preferredDate: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export const PILLAR_CARDS: PillarCardData[] = [
  {
    id: 'handpicked',
    title: 'Handpicked Homes',
    description:
      'Spaces chosen for their character, thoughtful design, and the way they make you feel from the moment you arrive.',
    image: '/images/stamp-handpicked.png',
    alt: 'Sunlit stucco villa with terracotta roof and climbing ivy overlooking coastal hills',
    backdropClass: 'havenly-mesh-handpicked',
  },
  {
    id: 'places',
    title: 'Places Worth Living',
    description:
      'From quiet coastal towns to countryside escapes, discover neighborhoods made for the life you want to live.',
    image: '/images/stamp-places.png',
    alt: 'Whitewashed coastal cottage with an arched blue door, terracotta planters, and sea view',
    backdropClass: 'havenly-mesh-places',
  },
  {
    id: 'lifestyle',
    title: 'Made for Your Lifestyle',
    description:
      "Tell us what matters to you and we'll help you discover homes that naturally fit your everyday life.",
    image: '/images/stamp-lifestyle.png',
    alt: 'Hillside garden terrace with dining pergola, lavender borders, and rolling valley views',
    backdropClass: 'havenly-mesh-lifestyle',
  },
];

export const RESIDENCES: Residence[] = [
  {
    id: 'villa-solare',
    title: 'Villa Solare',
    location: 'Ravello, Amalfi Coast',
    region: 'hillside',
    category: 'handpicked',
    categoryLabel: 'Handpicked Homes',
    price: 1850000,
    sqft: 2640,
    bedrooms: 4,
    bathrooms: 3,
    yearRestored: 2023,
    image: '/images/stamp-handpicked.png',
    backdropGradient: 'havenly-mesh-handpicked',
    summary:
      'Terracotta-roofed limestone villa framed by cypress trees, sage shutters, and arched loggias overlooking the harbor.',
    architecturalNotes:
      'Restored with lime-washed plaster walls, hand-pressed Vietri floor tiles, and deep timber shutters calibrated for afternoon sea light.',
    highlights: [
      'Private jasmine-covered upper balcony with panoramic bay views',
      'Restored arched stone entryway and original wrought-iron terrace railings',
      'Mature citrus and cypress garden enclosed by dry-laid stone walls',
    ],
    lightTag: 'morning-terrace',
    paceTag: 'village-walkable',
  },
  {
    id: 'casa-azzurra',
    title: 'Casa Azzurra',
    location: 'Paros, Cyclades',
    region: 'coastal',
    category: 'places',
    categoryLabel: 'Places Worth Living',
    price: 1420000,
    sqft: 1980,
    bedrooms: 3,
    bathrooms: 2,
    yearRestored: 2024,
    image: '/images/stamp-places.png',
    backdropGradient: 'havenly-mesh-places',
    summary:
      'Whitewashed seaside sanctuary with an iconic arched cobalt door opening directly onto sunlit stone steps by the water.',
    architecturalNotes:
      'Thick hand-troweled masonry keeps interiors naturally cool through August afternoons while framing uninterrupted Aegean horizons.',
    highlights: [
      'Direct footpath to a sheltered sandy cove and mooring bay',
      'Bougainvillea-draped façade with courtyard dining terrace',
      'Custom arched oak joinery and salt-weathered limestone paving',
    ],
    lightTag: 'sea-breeze',
    paceTag: 'quiet-retreat',
  },
  {
    id: 'podere-ulivo',
    title: 'Podere Ulivo',
    location: 'Val d’Orcia, Tuscany',
    region: 'countryside',
    category: 'lifestyle',
    categoryLabel: 'Made for Your Lifestyle',
    price: 2150000,
    sqft: 3320,
    bedrooms: 5,
    bathrooms: 4,
    yearRestored: 2022,
    image: '/images/stamp-lifestyle.png',
    backdropGradient: 'havenly-mesh-lifestyle',
    summary:
      'Sun-drenched stone farmhouse featuring a vine-shaded dining pergola, lavender borders, and sweeping valley vistas.',
    architecturalNotes:
      'Designed around outdoor living from April through November, linking an open-hearth country kitchen directly to wide travertine steps.',
    highlights: [
      'Chestnut pergola dining pavilion overlooking 4 acres of olive groves',
      'Lavender-lined limestone garden steps and shaded lawn',
      'Detached guest studio suited for remote work or visiting family',
    ],
    lightTag: 'courtyard-garden',
    paceTag: 'gathering-host',
  },
  {
    id: 'maison-verger',
    title: 'Maison du Verger',
    location: 'Luberon, Provence',
    region: 'hillside',
    category: 'handpicked',
    categoryLabel: 'Handpicked Homes',
    price: 1690000,
    sqft: 2410,
    bedrooms: 3,
    bathrooms: 3,
    yearRestored: 2023,
    image: '/images/stamp-handpicked.png',
    backdropGradient: 'havenly-mesh-handpicked',
    summary:
      'Elevated stone village home wrapped in climbing roses and olive greenery, three minutes from morning bakery squares.',
    architecturalNotes:
      'Original exposed oak ceiling beams paired with tall south-facing casements that flood the drawing room in golden morning light.',
    highlights: [
      'Walled courtyard orchard with fig and almond trees',
      'Walkable hilltop lane leading to weekly farmers markets',
      'Vaulted stone wine cellar and reading conservatory',
    ],
    lightTag: 'morning-terrace',
    paceTag: 'village-walkable',
  },
  {
    id: 'cala-serena',
    title: 'Cala Serena',
    location: 'Deià, Mallorca',
    region: 'coastal',
    category: 'places',
    categoryLabel: 'Places Worth Living',
    price: 2380000,
    sqft: 2890,
    bedrooms: 4,
    bathrooms: 3,
    yearRestored: 2024,
    image: '/images/stamp-places.png',
    backdropGradient: 'havenly-mesh-places',
    summary:
      'Sun-bleached coastal residence perched above turquoise coves where pine-scented breezes meet quiet harbor mornings.',
    architecturalNotes:
      'Terraced sandstone decks follow the natural cliff contour, creating sheltered reading nooks and open sea-facing dining spaces.',
    highlights: [
      'Unobstructed cove views framed by wild rosemary and olive terraces',
      'Saltwater plunge terrace bathed in late-afternoon sun',
      'Five-minute walk to village cafés and coastal hiking trails',
    ],
    lightTag: 'sea-breeze',
    paceTag: 'village-walkable',
  },
  {
    id: 'tenuta-brezza',
    title: 'Tenuta Brezza',
    location: 'Umbria Hills, Italy',
    region: 'countryside',
    category: 'lifestyle',
    categoryLabel: 'Made for Your Lifestyle',
    price: 1290000,
    sqft: 2750,
    bedrooms: 4,
    bathrooms: 3,
    yearRestored: 2021,
    image: '/images/stamp-lifestyle.png',
    backdropGradient: 'havenly-mesh-lifestyle',
    summary:
      'Quiet hillside retreat surrounded by cypress ridges and sunlit meadows, built for slow mornings and unhurried gatherings.',
    architecturalNotes:
      'Restored with reclaimed terracotta, hand-planed chestnut doors, and generous garden thresholds that blur indoor and outdoor rooms.',
    highlights: [
      'South-facing limestone loggia ideal for year-round morning coffee',
      'Heated spring-fed plunge pool tucked behind manicured hedges',
      'Fiber connectivity integrated discreetly inside historic stone walls',
    ],
    lightTag: 'courtyard-garden',
    paceTag: 'quiet-retreat',
  },
];

export const NEIGHBORHOOD_PROFILES: NeighborhoodProfile[] = [
  {
    id: 'coastal',
    name: 'Mediterranean Coast',
    subtitle: 'Whitewashed lanes & salt-air horizons',
    description:
      'Quiet coves, harbor promenades, and sunlit stone steps where mornings begin with calm turquoise water and unhurried coastal rhythms.',
    walkScore: 84,
    sunDaysPerYear: 305,
    avgLotSize: '0.4 acres',
    signatureFeature: 'Direct cove access & shaded courtyard terraces',
    image: '/images/stamp-places.png',
    backdropClass: 'havenly-mesh-places',
  },
  {
    id: 'countryside',
    name: 'Sunlit Countryside',
    subtitle: 'Rolling olive groves & vine-shaded pergolas',
    description:
      'Expansive valley horizons with lavender-bordered gardens, timeless stone farmhouses, and generous space for long outdoor tables.',
    walkScore: 52,
    sunDaysPerYear: 285,
    avgLotSize: '3.2 acres',
    signatureFeature: 'Private orchards, pergolas & panoramic ridge views',
    image: '/images/stamp-lifestyle.png',
    backdropClass: 'havenly-mesh-lifestyle',
  },
  {
    id: 'hillside',
    name: 'Historic Hillside Towns',
    subtitle: 'Terracotta roofs & walkable village squares',
    description:
      'Character-rich architectural homes perched above coastal bays and river bridges, steps from artisan bakeries, markets, and quiet gardens.',
    walkScore: 91,
    sunDaysPerYear: 290,
    avgLotSize: '0.6 acres',
    signatureFeature: 'Restored limestone façades & walled terrace gardens',
    image: '/images/stamp-handpicked.png',
    backdropClass: 'havenly-mesh-handpicked',
  },
];

export function filterAndSortResidences(
  residences: Residence[],
  options: {
    category: PillarCategory | 'all';
    region: SettingPreference | 'all';
    sortBy: SortOption;
    savedIds?: string[];
    onlySaved?: boolean;
  }
): Residence[] {
  const { category, region, sortBy, savedIds = [], onlySaved = false } = options;

  const filtered = residences.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (region !== 'all' && item.region !== region) return false;
    if (onlySaved && !savedIds.includes(item.id)) return false;
    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'sqft-desc':
      sorted.sort((a, b) => b.sqft - a.sqft);
      break;
    case 'featured':
    default:
      break;
  }
  return sorted;
}

export function matchLifestyleResidences(
  residences: Residence[],
  prefs: {
    setting: SettingPreference;
    light: LightPreference;
    pace: PacePreference;
  }
): Array<Residence & { matchScore: number }> {
  return residences
    .map((residence) => {
      let score = 0;
      if (residence.region === prefs.setting) score += 2;
      if (residence.lightTag === prefs.light) score += 2;
      if (residence.paceTag === prefs.pace) score += 1;
      return { ...residence, matchScore: score };
    })
    .sort((a, b) => b.matchScore - a.matchScore || a.price - b.price)
    .slice(0, 3);
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSqft(sqft: number): string {
  return `${new Intl.NumberFormat('en-US').format(sqft)} sq ft`;
}

export function validateContactForm(
  input: ContactFormInput
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailTrimmed = input.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.inquiryType.trim()) {
    errors.inquiryType = 'Please select an inquiry type.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message =
      'Please share at least a brief note (10+ characters) about what you are looking for.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
