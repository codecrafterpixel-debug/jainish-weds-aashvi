import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'en' | 'gu';

const GU_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

export function toGuDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => GU_DIGITS[Number(d)]);
}

interface EventCopy {
  id: string;
  title: string;
  dateLabel: string;
  time: string;
  schedule: { title: string; time: string }[];
}

export interface LocalizedCopy {
  tapToOpen: string;
  blessing: string;
  couple: {
    groom: { display: string; full: string; relation: string; parents: [string, string] };
    bride: { display: string; full: string; relation: string; parents: [string, string] };
  };
  countdownLabel: string;
  countdownBegun: string;
  countdownUnits: { days: string; hours: string; minutes: string; seconds: string };
  scrollNow: string;
  familiesKicker: string;
  familiesTitle: string;
  familiesSub: string;
  blessingsLine1: string;
  blessingsLine2: string;
  elders: [string, string];
  inviteSentence: string;
  saveDateKicker: string;
  saveDateTitleLine1: string;
  saveDateTitleLine2: string;
  saveDateMonth: string;
  saveDateDayYear: string;
  saveDateFirstEvent: string;
  saveDateVenueShort: string;
  addToCalendar: string;
  celebrationsPrefix: string;
  celebrationsEm: string;
  weddingPrefix: string;
  weddingEm: string;
  weddingMonth: string;
  weddingDay: string;
  weddingYear: string;
  saveTheDateBtn: string;
  getDirectionsBtn: string;
  venueName: string;
  venueAddressLines: string[];
  events: Record<string, EventCopy>;
  complimentsKicker: string;
  complimentsTitleBefore: string;
  complimentsTitleEm: string;
  complimentsTitleAfter: string;
  complimentsList: [string, string][];
  thankYouHeading: string;
  thankYouLines: string[];
  awaitingPresence: string;
  familyTitle: string;
  everyHeart: string;
  invitedBy: string;
  hostParents: [string, string];
  musicPlay: string;
  musicPause: string;
  langLabel: string;
}

export const COPY: Record<Language, LocalizedCopy> = {
  en: {
    tapToOpen: 'Tap to open',
    blessing: 'શુભ વિવાહ',
    couple: {
      groom: {
        display: 'Jainish',
        full: 'Jainish',
        relation: 'Son of',
        parents: ['Sh. Vrajlal Balubhai Makwana', '& Smt. Jyotiben Vrajlal Makwana'],
      },
      bride: {
        display: 'Aashvi',
        full: 'Aashvi',
        relation: 'Daughter of',
        parents: ['Sh. Hasmukhbhai Tapubhai Solanki', '& Smt. Savitaben Hasmukhbhai Solanki'],
      },
    },
    countdownLabel: 'Countdown to the wedding · 3:00 PM',
    countdownBegun: 'The celebration has begun',
    countdownUnits: { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds' },
    scrollNow: 'Scroll now',
    familiesKicker: 'With love,',
    familiesTitle: 'Our Families',
    familiesSub: 'Two families, one joyous celebration',
    blessingsLine1: 'With the',
    blessingsLine2: 'blessings of',
    elders: ['Late Shri Balubhai Ranchhodbhai Makwana', '& Smt. Shardaben Balubhai Makwana'],
    inviteSentence:
      'We solicit your gracious presence on the auspicious occasion of the wedding of',
    saveDateKicker: 'Kindly save the date',
    saveDateTitleLine1: 'Save',
    saveDateTitleLine2: 'the Date',
    saveDateMonth: 'February',
    saveDateDayYear: 'Monday, 2027',
    saveDateFirstEvent: 'Var Yatra: 3:00 PM',
    saveDateVenueShort: 'Yogi Chowk, Surat',
    addToCalendar: 'Add to calendar',
    celebrationsPrefix: 'Wedding',
    celebrationsEm: 'Celebrations',
    weddingPrefix: 'The',
    weddingEm: 'Wedding',
    weddingMonth: 'February',
    weddingDay: '15',
    weddingYear: '2027',
    saveTheDateBtn: 'Save the date',
    getDirectionsBtn: 'Get directions',
    venueName: 'Silver Farm',
    venueAddressLines: [
      'Near Pramukh Chhaya Society,',
      'Jivan Jyot Circle, Yogi Chowk,',
      'Kiran Circle Road, Surat',
    ],
    events: {
      mandap: {
        id: 'mandap',
        title: 'Mandap\nMuhurat',
        dateLabel: 'Sunday 14 February 2027',
        time: '9:00 AM',
        schedule: [{ title: 'Mandap Muhurat', time: '9:00 AM' }],
      },
      sangeet: {
        id: 'sangeet',
        title: 'Sangeet\nSandhya',
        dateLabel: 'Sunday 14 February 2027',
        time: '8:00 PM',
        schedule: [{ title: 'Sangeet Sandhya', time: '8:00 PM' }],
      },
      wedding: {
        id: 'wedding',
        title: 'Wedding',
        dateLabel: 'Monday 15 February 2027',
        time: '3:00 PM onwards',
        schedule: [
          { title: 'Var Yatra', time: '3:00 PM' },
          { title: 'Hast Melap', time: '6:30 PM' },
          { title: 'Bhojan Samarambh', time: '8:00 PM' },
        ],
      },
    },
    complimentsKicker: 'With the blessings of',
    complimentsTitleBefore: 'With Best ',
    complimentsTitleEm: 'Compliments',
    complimentsTitleAfter: ' From',
    complimentsList: [
      ['Kanubhai Popatbhai Makwana', 'Kanchanben Kanubhai Makwana'],
      ['Arvindbhai Nanubhai Makwana', 'Madhuben Arvindbhai Makwana'],
      ['Vrajlal Balubhai Makwana', 'Jyotiben Vrajlal Makwana'],
      ['Mukeshbhai Balubhai Makwana', 'Shobhanaben Mukeshbhai Makwana'],
      ['Prakashbhai Balubhai Makwana', 'Vandanaben Prakashbhai Makwana'],
      ['Kalpeshbhai Kanubhai Makwana', 'Hetalben Kalpeshbhai Makwana'],
      ['Bharatbhai Kanubhai Makwana', 'Anjaliben Bharatbhai Makwana'],
      ['Saurabhbhai Arvindbhai Makwana', 'Riddhiben Saurabhbhai Makwana'],
    ],
    thankYouHeading: 'With Grateful Hearts',
    thankYouLines: [
      'Come, add your light to our story;',
      'no celebration is whole',
      'without the ones we hold dear.',
    ],
    awaitingPresence: 'Awaiting your gracious presence',
    familyTitle: 'The Makwana Family',
    everyHeart: 'every heart that shares our joy',
    invitedBy: 'Invited by',
    hostParents: ['Sh. Vrajlal Balubhai Makwana', 'Smt. Jyotiben Vrajlal Makwana'],
    musicPlay: 'Play background music',
    musicPause: 'Pause background music',
    langLabel: 'Select language',
  },
  gu: {
    tapToOpen: 'ખોલવા માટે ટૅપ કરો',
    blessing: 'શુભ વિવાહ',
    couple: {
      groom: {
        display: 'જૈનિશ',
        full: 'ચિ. જૈનિશ',
        relation: 'સુપુત્ર',
        parents: ['શ્રી વ્રજલાલ બાલુભાઈ મકવાણા', 'અને અ.સૌ. જ્યોતિબેન વ્રજલાલ મકવાણા'],
      },
      bride: {
        display: 'આશ્વી',
        full: 'ચિ. આશ્વી',
        relation: 'સુપુત્રી',
        parents: ['શ્રી હસમુખભાઈ ટપુભાઈ સોલંકી', 'અને અ.સૌ. સવિતાબેન હસમુખભાઈ સોલંકી'],
      },
    },
    countdownLabel: 'લગ્નને બાકી સમય · બપોરે ૩:૦૦',
    countdownBegun: 'શુભ ઉત્સવ શરૂ થઈ ગયો છે',
    countdownUnits: { days: 'દિવસ', hours: 'કલાક', minutes: 'મિનિટ', seconds: 'સેકન્ડ' },
    scrollNow: 'નીચે સ્ક્રોલ કરો',
    familiesKicker: 'સપ્રેમ,',
    familiesTitle: 'અમારો પરિવાર',
    familiesSub: 'બે પરિવાર, એક આનંદમય ઉત્સવ',
    blessingsLine1: 'શુભ',
    blessingsLine2: 'આશિષ',
    elders: ['સ્વ. બાલુભાઈ રણછોડભાઈ મકવાણા', 'અને શ્રીમતી શારદાબેન બાલુભાઈ મકવાણા'],
    inviteSentence:
      'અમારા કુળદેવી શ્રી ચામુંડા માતાજીની અસીમ કૃપા અને આશીર્વાદથી આ શુભ લગ્ન પ્રસંગે આપને ભાવભર્યું નિમંત્રણ છે',
    saveDateKicker: 'આ તારીખ યાદ રાખશો',
    saveDateTitleLine1: 'તારીખ',
    saveDateTitleLine2: 'સાચવો',
    saveDateMonth: 'ફેબ્રુઆરી',
    saveDateDayYear: 'સોમવાર, ૨૦૨૭',
    saveDateFirstEvent: 'વરયાત્રા: બપોરે ૩:૦૦ કલાકે',
    saveDateVenueShort: 'યોગી ચોક, સુરત',
    addToCalendar: 'કૅલેન્ડરમાં ઉમેરો',
    celebrationsPrefix: 'લગ્ન',
    celebrationsEm: 'પ્રસંગો',
    weddingPrefix: 'શુભ',
    weddingEm: 'લગ્ન',
    weddingMonth: 'ફેબ્રુઆરી',
    weddingDay: '૧૫',
    weddingYear: '૨૦૨૭',
    saveTheDateBtn: 'તારીખ સાચવો',
    getDirectionsBtn: 'માર્ગદર્શન મેળવો',
    venueName: 'સિલ્વર ફાર્મ',
    venueAddressLines: [
      'પ્રમુખછાયાની બાજુમાં,',
      'જીવનજ્યોત સર્કલ, યોગી ચોક,',
      'કિરણ સર્કલ રોડ, સુરત',
    ],
    events: {
      mandap: {
        id: 'mandap',
        title: 'મંડપ\nમુહૂર્ત',
        dateLabel: 'રવિવાર, ૧૪ ફેબ્રુઆરી ૨૦૨૭',
        time: 'સવારે ૯:૦૦ કલાકે',
        schedule: [{ title: 'મંડપ મુહૂર્ત', time: 'સવારે ૯:૦૦ કલાકે' }],
      },
      sangeet: {
        id: 'sangeet',
        title: 'સંગીત\nસંધ્યા',
        dateLabel: 'રવિવાર, ૧૪ ફેબ્રુઆરી ૨૦૨૭',
        time: 'સાંજે ૮:૦૦ કલાકે',
        schedule: [{ title: 'સંગીત સંધ્યા', time: 'સાંજે ૮:૦૦ કલાકે' }],
      },
      wedding: {
        id: 'wedding',
        title: 'શુભ લગ્ન',
        dateLabel: 'સોમવાર, ૧૫ ફેબ્રુઆરી ૨૦૨૭',
        time: 'બપોરે ૩:૦૦ કલાકે થી',
        schedule: [
          { title: 'વરયાત્રા', time: 'બપોરે ૩:૦૦' },
          { title: 'હસ્ત મેળાપ', time: 'સાંજે ૬:૩૦' },
          { title: 'ભોજન સમારંભ', time: 'સાંજે ૮:૦૦' },
        ],
      },
    },
    complimentsKicker: 'ના આશીર્વાદ સાથે',
    complimentsTitleBefore: '',
    complimentsTitleEm: 'દર્શનાભિલાષી',
    complimentsTitleAfter: '',
    complimentsList: [
      ['શ્રી કનુભાઈ પોપટભાઈ મકવાણા', 'અ.સૌ. કંચનબેન કનુભાઈ મકવાણા'],
      ['શ્રી અરવિંદભાઈ નનુભાઈ મકવાણા', 'અ.સૌ. મધુબેન અરવિંદભાઈ મકવાણા'],
      ['શ્રી વ્રજલાલ બાલુભાઈ મકવાણા', 'અ.સૌ. જ્યોતિબેન વ્રજલાલ મકવાણા'],
      ['શ્રી મુકેશભાઈ બાલુભાઈ મકવાણા', 'અ.સૌ. શોભનાબેન મુકેશભાઈ મકવાણા'],
      ['શ્રી પ્રકાશભાઈ બાલુભાઈ મકવાણા', 'અ.સૌ. વંદનાબેન પ્રકાશભાઈ મકવાણા'],
      ['શ્રી કલ્પેશભાઈ કનુભાઈ મકવાણા', 'અ.સૌ. હેતલબેન કલ્પેશભાઈ મકવાણા'],
      ['શ્રી ભરતભાઈ કનુભાઈ મકવાણા', 'અ.સૌ. અંજલિબેન ભરતભાઈ મકવાણા'],
      ['શ્રી સૌરભભાઈ અરવિંદભાઈ મકવાણા', 'અ.સૌ. રિદ્ધિબેન સૌરભભાઈ મકવાણા'],
    ],
    thankYouHeading: 'હૃદયપૂર્વક આભાર',
    thankYouLines: [
      'આપના આગમન વગર અમારો અવસર સૂનો,',
      'આપ સૌ સ્નેહીજનો વિના',
      'કોઈ પણ ઉત્સવ અધૂરો છે.',
    ],
    awaitingPresence: 'આપના શુભાગમનની પ્રતીક્ષામાં',
    familyTitle: 'મકવાણા પરિવાર',
    everyHeart: 'અમારા આનંદમાં સહભાગી સૌ સ્નેહીજનો',
    invitedBy: 'નિમંત્રક',
    hostParents: ['શ્રી વ્રજલાલ બાલુભાઈ મકવાણા', 'અ.સૌ. જ્યોતિબેન વ્રજલાલ મકવાણા'],
    musicPlay: 'સંગીત ચાલુ કરો',
    musicPause: 'સંગીત બંધ કરો',
    langLabel: 'ભાષા પસંદ કરો',
  },
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  copy: LocalizedCopy;
  fmtNum: (n: string | number) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  copy: COPY.en,
  fmtNum: String,
});

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem('invitation-language');
    if (saved === 'gu' || saved === 'en') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('invitation-language', language);
    } catch {
      // ignore storage access issues
    }
  }, [language]);

  const fmtNum = (n: string | number) => (language === 'gu' ? toGuDigits(n) : String(n));

  return (
    <LanguageContext.Provider value={{ language, setLanguage, copy: COPY[language], fmtNum }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
