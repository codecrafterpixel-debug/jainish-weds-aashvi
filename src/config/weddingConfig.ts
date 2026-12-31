export interface Venue {
  id: string;
  name: string;
  city: string;
  address: string;
  addressLines: string[];
  mapsUrl?: string;
}

export interface ScheduleItem {
  title: string;
  time: string;
  detail?: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  day: string;
  dayNumber: number;
  start: string;
  end?: string;
  time: string;
  venue: Venue;
  schedule: ScheduleItem[];
}

export interface PersonDetails {
  name: string;
  shortName: string;
  displayName: string;
  fullName: string;
  honorific?: string;
  parentsWording: string;
}

export interface InvitationRoute {
  mode: 'groom' | 'bride' | 'groomwedding' | 'bridewedding';
  side: 'groom' | 'bride';
  weddingOnly: boolean;
  valid: boolean;
}

/**
 * Single configuration file for Jainish & Aashvi's wedding invitation.
 * Groom name always comes first; parents always list Father first, then Mother.
 */
export const MEDIA = {
  introVideo: '/intro-v5.mp4',
  introPoster: '/intro-preview-v3.webp',
  bgmAudio: '/vela-milan-ni-bgm.mp3',
  bgmStartSeconds: 0,
  bgmVolume: 0.35,
  monogram: '/ja-monogram-wreath-v1.webp',
  monogramAlt: 'Jainish and Aashvi monogram',
  heroArchBase: '/hero-arch-base-v1.webp',
  heroArchLantern: '/hero-arch-lantern-v1.webp',
  heroArchLayer: (name: string) => `/hero-arch-${name}-v1.webp`,
  familiesBg: '/families-sage-garden-v1.webp',
  floralTransition: '/floral-curtain-transition-v2.webp',
  saveDateBg: '/save-date-peach-pink-v8.webp',
  curtainPanels: '/curtain-panels-peach-pink-v7.webp',
  tapToOpenCalligraphy: '/tap-to-open-calligraphy-v1.webp',
  celebrationsBg: '/celebrations-blush-silk-v2.webp',
  weddingCardArt: '/wedding-floral-card-v5.webp',
  complimentsMobileBg: '/compliments-mobile-v2.webp',
  thankYouBg: '/thankyou-lakeside-sage-v4.webp',
  thankYouCrown: '/thankyou-floral-crown-v1.webp',
};

export const FOOTER_CREDIT: { label: string; brand: string; href: string } | null = null;

export const HERO_BLESSING = 'શુભ વિવાહ';
export const HERO_BLESSING_LANG = 'gu';
export const WEDDING_MONTH = 'February';
export const SAVE_DATE_LOCATION_SHORT = 'Yogi Chowk, Surat';

export const COUPLE: { groom: PersonDetails; bride: PersonDetails } = {
  groom: {
    name: 'Jainish',
    shortName: 'Jainish',
    displayName: 'Jainish',
    fullName: 'Jainish',
    honorific: 'Chi.',
    parentsWording: 'Son of\nSh. Vrajlal Balubhai Makwana & Smt. Jyotiben Vrajlal Makwana',
  },
  bride: {
    name: 'Aashvi',
    shortName: 'Aashvi',
    displayName: 'Aashvi',
    fullName: 'Aashvi',
    honorific: 'Chi.',
    parentsWording: 'Daughter of\nSh. Hasmukhbhai Tapubhai Solanki & Smt. Savitaben Hasmukhbhai Solanki',
  },
};

const ELDERS = 'Late Shri Balubhai Ranchhodbhai Makwana & Smt. Shardaben Balubhai Makwana';

const COMPLIMENTS = [
  'Kanubhai Popatbhai Makwana & Kanchanben Kanubhai Makwana',
  'Arvindbhai Nanubhai Makwana & Madhuben Arvindbhai Makwana',
  'Vrajlal Balubhai Makwana & Jyotiben Vrajlal Makwana',
  'Mukeshbhai Balubhai Makwana & Shobhanaben Mukeshbhai Makwana',
  'Prakashbhai Balubhai Makwana & Vandanaben Prakashbhai Makwana',
  'Kalpeshbhai Kanubhai Makwana & Hetalben Kalpeshbhai Makwana',
  'Bharatbhai Kanubhai Makwana & Anjaliben Bharatbhai Makwana',
  'Saurabhbhai Arvindbhai Makwana & Riddhiben Saurabhbhai Makwana',
];

const FAMILIES = ['Makwana Family', 'and Near & Dear'];
const HOST = { name: 'Sh. Vrajlal Balubhai Makwana & Smt. Jyotiben Vrajlal Makwana' };

const VENUES: Record<string, Venue> = {
  silverPark: {
    id: 'silver-farm',
    name: 'Silver Farm',
    city: 'Surat',
    address:
      'Silver Farm, Near Pramukh Chhaya Society, Jivan Jyot Circle, Yogi Chowk, Kiran Circle Road, Surat, Gujarat',
    addressLines: [
      'Near Pramukh Chhaya Society,',
      'Jivan Jyot Circle, Yogi Chowk,',
      'Kiran Circle Road, Surat',
    ],
    mapsUrl: 'https://share.google/m4JHkmiGRy0IPKzUa',
  },
};

export const EVENTS: WeddingEvent[] = [
  {
    id: 'mandap',
    title: 'Mandap\nMuhurat',
    date: '2027-02-14',
    day: 'Sunday',
    dayNumber: 14,
    start: '2027-02-14T09:00:00+05:30',
    time: '9:00 AM',
    venue: VENUES.silverPark,
    schedule: [{ title: 'Mandap Muhurat', time: '9:00 AM' }],
  },
  {
    id: 'sangeet',
    title: 'Sangeet\nSandhya',
    date: '2027-02-14',
    day: 'Sunday',
    dayNumber: 14,
    start: '2027-02-14T20:00:00+05:30',
    time: '8:00 PM',
    venue: VENUES.silverPark,
    schedule: [{ title: 'Sangeet Sandhya', time: '8:00 PM' }],
  },
  {
    id: 'wedding',
    title: 'Wedding',
    date: '2027-02-15',
    day: 'Monday',
    dayNumber: 15,
    start: '2027-02-15T15:00:00+05:30',
    time: '3:00 PM onwards',
    venue: VENUES.silverPark,
    schedule: [
      { title: 'Var Yatra', time: '3:00 PM' },
      { title: 'Hast Melap', time: '6:30 PM' },
      { title: 'Bhojan Samarambh', time: '8:00 PM' },
    ],
  },
];

export function parseInvitationRoute(search: string): InvitationRoute {
  const entries = [...new URLSearchParams(search).entries()];
  const allowed = ['groom', 'bride', 'groomwedding', 'bridewedding'] as const;
  const val = entries[0]?.[1];
  const matched =
    entries.length === 1 &&
    entries[0][0] === '' &&
    allowed.includes(val as (typeof allowed)[number]);
  const mode = (matched ? val : 'groom') as InvitationRoute['mode'];
  return {
    mode,
    side: mode.startsWith('bride') ? 'bride' : 'groom',
    weddingOnly: mode.endsWith('wedding'),
    valid: true,
  };
}

export const routeInfo = parseInvitationRoute(
  typeof window === 'undefined' ? '' : window.location.search
);
export const isBrideSide = routeInfo.side === 'bride';
export const isWeddingOnly = routeInfo.weddingOnly;

// Groom name always comes first as requested.
export const ORDERED_COUPLE = [COUPLE.groom, COUPLE.bride];

export const COUPLE_DISPLAY = ORDERED_COUPLE.map((p) => p.displayName).join(' & ');
export const ELDERS_NAMES = ELDERS;
export const COMPLIMENTS_LIST = COMPLIMENTS;
export const FAMILY_TITLES = FAMILIES;
export const HOST_PARENTS = HOST;

export const ALL_EVENTS = EVENTS;
export const VISIBLE_EVENTS = isWeddingOnly
  ? ALL_EVENTS.filter((e) => e.id === 'wedding')
  : ALL_EVENTS;

export const WEDDING_EVENT = ALL_EVENTS.find((e) => e.id === 'wedding')!;
export const WEDDING_TIME_LABEL = WEDDING_EVENT.start
  ? new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(WEDDING_EVENT.start))
  : '';

export function formatLongDate(iso: string): string {
  return iso
    ? new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Kolkata',
      }).format(new Date(iso))
    : '';
}

export const REQUIRED_FONTS: [string, string][] = [
  ['300 32px "Cormorant Garamond"', 'WEDDING INVITATION Jainish Makwana'],
  ['400 16px "Cormorant Garamond"', 'SHUBH VIVAH Your presence is our blessing'],
  ['500 16px "Cormorant Garamond"', 'TAP TO OPEN'],
  ['600 19px "Cormorant Garamond"', 'Scroll'],
  ['600 14px "Venue Caps"', 'SHUBH VIVAH FEBRUARY DAYS HOURS'],
  ['600 28px "Venue Serif"', '0123456789'],
  ['400 20px "Mogra"', 'શુભ વિવાહ જૈનિશ આશ્વી'],
  ['400 16px "Farsan"', 'શુભ વિવાહ ગુજરાતી'],
  ['400 20px "Shrikhand"', 'શુભ વિવાહ જૈનિશ આશ્વી'],
  ['500 16px "Rasa"', 'શુભ વિવાહ ગુજરાતી'],
  ['600 16px "Rasa"', 'શુભ વિવાહ ગુજરાતી'],
  ['400 14px "Noto Serif Gujarati"', 'શુભ વિવાહ ગુજરાતી'],
  ['600 14px "Noto Serif Gujarati"', 'શુભ વિવાહ ગુજરાતી'],
];
