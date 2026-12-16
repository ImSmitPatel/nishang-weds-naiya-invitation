/**
 * ─────────────────────────────────────────────────────────────
 *  ALL WEBSITE TEXT — English & Gujarati.
 *  Both languages share the same keys, so the layout is identical.
 *
 *  ⚠️ GUJARATI: please proof-read every Gujarati line against the
 *  printed Gujarati invitation PDF and replace wording where the card
 *  differs. Traditional terms should come from the card, not machine
 *  translation.
 * ─────────────────────────────────────────────────────────────
 */

const GU_DIGITS = '૦૧૨૩૪૫૬૭૮૯';
export const toGuDigits = (s) => String(s).replace(/[0-9]/g, (d) => GU_DIGITS[d]);

const content = {
  en: {
    htmlLang: 'en',
    switchLabel: 'EN',
    invocation: '॥ Shree Ganeshay Namah ॥',
    hero: {
      weekday: 'Thursday',
      date: '11 February 2027',
      tap: 'Tap to open',
      scroll: 'Scroll down',
    },
    invite: {
      dear: 'Dear',
      generic: 'Dear Family & Friends',
      intro:
        'As two hearts come together to begin a journey of love and togetherness, we warmly invite you to be a part of their special day and bless them with your presence.',
      couple: 'Nishang & Naiya',
      invitedBy: 'Invited By',
      hosts: [
        // groom's grandparents: shown first, on their own centred row
        {
          name: 'Shri Babubhai Dahyabhai Patel',
          spouse: 'Smt. Bhanuben Babubhai Patel',
          elder: true,
        },
        {
          name: 'Shri Naresh Babubhai Patel',
          spouse: 'Smt. Jyoti Naresh Patel',
          family: 'Kalp', // groom's brother
          place: 'Kharghar, Navi Mumbai',
          phone: '8080799199',
        },
        {
          name: 'Shri Ramesh Babubhai Patel',
          spouse: 'Smt. Sushila Ramesh Patel',
          family: 'Aarana', // groom's cousin sister
          place: 'Subhanpura, Vadodara',
          phone: '9726299199',
        },
      ],
      mobile: 'M.',
      familyAddressTitle: 'Address',
      familyAddress: ['Jagmer Kampa, Khedbrahma,', 'Sabarkantha, Gujarat.'],
      wishesTitle: 'With Best Wishes From',
    },
    ceremonies: {
      eyebrow: 'Join us for',
      title: 'Auspicious Ceremonies',
      days: [
        {
          weekday: 'Tuesday',
          date: '9 February 2027',
          events: [
            { icon: 'ganesh', name: 'Shree Ganesh', time: '11:30 AM' },
            { icon: 'sangeet', name: 'Sangeet', time: '8:00 PM' },
          ],
        },
        {
          weekday: 'Wednesday',
          date: '10 February 2027',
          events: [
            { icon: 'kalash', name: 'Mamera Pujan', time: '9:00 AM' },
            { icon: 'dhol', name: 'Varyatra', time: '5:00 PM' },
          ],
          // plain line, not a scroll; `after` = index of the event it follows on mobile
          extras: [{ name: 'Bhojan Prasadam', time: '11:00 AM', after: 0 }],
        },
      ],
      venueLabel: 'Venue',
      venue: 'Jagmer Kampa, Khedbrahma, Sabarkantha, Gujarat.',
      viewLocation: 'View Location',
    },
    wedding: {
      intro: ['An Auspicious beginning, a bond, for eternity,', 'and countless memories waiting to unfold.'],
      groom: {
        name: 'Nishang',
        lines: [
          'Son of Smt. Jyotiben Patel & Shri Nareshbhai Patel',
        ],
      },
      with: 'with',
      bride: {
        name: 'Naiya',
        lines: [
          'Daughter of Smt. Shilpaben Patel & Shri Manishbhai Patel',
        ],
      },
      date: 'on Thursday, 11th February, 2027',
      closing: [
        'As two hearts embark on a journey of togetherness,',
        'your love and blessings will make the moment truly cherished.',
      ],
      wishesTitle: 'Best Wishes',
      family: 'Patel (Parasiya) Family',
    },
    rsvp: {
      countdownTitle: 'Countdown to Forever Begins',
      units: { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds' },
      celebrationTitle: 'Happily Married!',
      celebrationText:
        'Nishang & Naiya have begun their journey together. Thank you for your love and blessings.',
      rsvpTitle: 'Will you join us?',
      rsvpText: 'Tap below to confirm on WhatsApp — your message is ready, just press Send.',
      rsvpButton: 'Confirm Your Presence',
      whatsappMessage: (name) =>
        `Hello, I have received the wedding invitation of Nishang & Naiya. I am pleased to confirm my presence.\n\n` +
        (name ? `Regards, ${name}.` : 'Warm regards.'),
      locationTitle: 'Venue',
      venueName: 'Jagmer Kampa',
      venueAddress: 'Khedbrahma, Sabarkantha, Gujarat',
      directions: 'Get Directions',
      openMaps: 'Open in Google Maps',
      downloadInvitation: 'Download Invitation',
      mapTitle: 'Map of the wedding venue',
    },
    footer: {
      line: 'We look forward to celebrating with you',
      hashtag: '#NishangWedsNaiya',
    },
    music: { play: 'Play music', pause: 'Pause music' },
    pageTitle: (name) =>
      name ? `${name}, you're invited · Nishang weds Naiya` : 'Nishang weds Naiya · 11 February 2027',
  },

  gu: {
    htmlLang: 'gu',
    switchLabel: 'ગુજરાતી',
    invocation: '॥ શ્રી ગણેશાય નમઃ ॥',
    hero: {
      weekday: 'ગુરુવાર',
      date: '૧૧ ફેબ્રુઆરી ૨૦૨૭',
      tap: 'ખોલવા માટે સ્પર્શ કરો',
      scroll: 'આગળ વાંચો',
    },
    invite: {
      dear: 'આત્મીય સ્વજન શ્રી',
      generic: 'સ્નેહી સ્વજનો અને મિત્રો',
      intro: '|| શ્રી માં ઉમિયાની અસીમ કૃપા તથા વડીલોના આશીર્વાદથી અમારા પરિવારના શુભ લગ્ન પ્રસંગે આપ સૌ પધારી પ્રસંગની શોભા વધારશો ||',
      couple: 'ચિ. નિશાંગ સંગ ચિ. નૈયા',
      invitedBy: 'નિમંત્રક',
      hosts: [
        // વરરાજાના દાદા-દાદી: પહેલી હરોળમાં, વચ્ચે
        {
          name: 'શ્રી બાબુભાઈ ડાહ્યાભાઈ પટેલ',
          spouse: 'શ્રીમતી ભાનુબેન બાબુભાઈ પટેલ',
          elder: true,
        },
        {
          name: 'શ્રી નરેશ બાબુભાઈ પટેલ',
          spouse: 'શ્રીમતી જ્યોતિ નરેશ પટેલ',
          family: 'કલ્પ',
          place: 'ખારઘર, નવી મુંબઈ',
          phone: '8080799199',
        },
        {
          name: 'શ્રી રમેશ બાબુભાઈ પટેલ',
          spouse: 'શ્રીમતી સુશીલા રમેશ પટેલ',
          family: 'આરાના',
          place: 'સુભાનપુરા, વડોદરા',
          phone: '9726299199',
        },
      ],
      mobile: 'M.', // kept in English on the Gujarati page too
      familyAddressTitle: 'શુભ અવસર આંગન',
      familyAddress: ['જગમેર કંપા, ખેડબ્રહ્મા,', 'જિ. સાબરકાંઠા, ગુજરાત.'],
      wishesTitle: 'પ્રેષક',
    },
    ceremonies: {
      eyebrow: 'આપની ઉપસ્થિતિ પ્રાર્થનીય',
      title: 'માંગલિક પ્રસંગો',
      days: [
        {
          weekday: 'મંગળવાર',
          date: '૯ ફેબ્રુઆરી ૨૦૨૭',
          events: [
            { icon: 'ganesh', name: 'શ્રી ગણેશ', time: 'સવારે ૧૧:૩૦ કલાકે' },
            { icon: 'sangeet', name: 'સંગીત સંધ્યા', time: 'રાત્રે ૮:૦૦ કલાકે' },
          ],
        },
        {
          weekday: 'બુધવાર',
          date: '૧૦ ફેબ્રુઆરી ૨૦૨૭',
          events: [
            { icon: 'kalash', name: 'મામેરા અવસર', time: 'સવારે ૯:૦૦ કલાકે' },
            { icon: 'mandap', name: 'માંડવા મુહૂર્ત', time: 'બપોરે ૩:૪૨ કલાકે' },
            { icon: 'dhol', name: 'વરયાત્રા', time: 'સાંજે ૫:૦૦ કલાકે' },
          ],
          extras: [{ name: 'ભોજન પ્રસાદ', time: 'સવારે ૧૧:૦૦ કલાકે', after: 0 }],
        },
      ],
      venueLabel: 'સ્થળ',
      venue: 'જગમેર કંપા, ખેડબ્રહ્મા, જિ. સાબરકાંઠા, ગુજરાત.',
      viewLocation: 'સ્થળ જુઓ',
    },
    wedding: {
      // Translated from the English wording; please have the family confirm before sending.
      intro: ['સર્વમંગલ માંગલ્યે શિવે સર્વાર્થ સાધિકે', 'શરણે ત્ર્યંબકે ગૌરિ નારાયણિ નમોઽસ્તુતે'],
      introDanda: true,
      groom: {
        name: 'ચિ. નિશાંગ',
        lines: [
          'આપશ્રીને ઉમંગભેર આવકારીએ છીએ કે રાજ રાજેશ્વરી કુળદેવી માં ઉમિયા એવમ્ ઇષ્ટદેવ શ્રી કલ્કિનારાયણ મહાપ્રભુજી તથા સદ્ગુરુ દેવની અસીમ કૃપાથી',
          'માવિત્ર ભાનુબેન એવમ્ બાબુભાઈ ડાહ્યાભાઈ પારસિયા (કપિલ ગોત્ર) ના આશીર્વાદ થી',
          'જગમેરકંપા હાલઃ ખારઘર, નવી મુંબઈ નિવાસી અ.સૌ. જ્યોતીબેન તથા નરેશભાઈના ચિરંજીવી સુપુત્ર',
        ],
      },
      with: 'સંગ',
      coupleArt: '/couple-gu.webp',
      bride: {
        name: 'ચિ. નૈયા',
        lines: [
          'પિપળીકંપા હાલઃ ખારઘર નવી મુંબઈ નિવાસી અ.સૌ. શિલ્પાબેન તથા શ્રી મનિષભાઈ જયંતીભાઈ માકાણી (અર્પમા ગોત્ર) ની ચિરંજીવી સુપુત્રી સાથે મહા સુદ-૫, ગુરૂવાર તા. ૧૧/૦૨/૨૦૨૭ વસંત પંચમી ના શુભદિને સપ્તપદીના મંગળફેરા ફરી લગ્નગ્રંથી થી જોડાશે. તો આવા અનમોલ અવસરે પ્રભુતામાં પગલા માંડી રહેલ નવદંપતિ ને શુભાશીર્વાદ આપવા સહપરિવાર પધારીને શોભામાં અભિવૃધ્ધિ કરશોજી.',
        ],
      },
      date: 'ગુરુવાર, તા. ૧૧ ફેબ્રુઆરી, ૨૦૨૭',
      closing: [
        'બે હૈયાં સાથે મળી જીવનની સફરે નીકળે છે ત્યારે,',
        'આપનો સ્નેહ અને આશીર્વાદ આ પળને યાદગાર બનાવશે.',
      ],
      wishesTitle: 'શુભેચ્છક',
      family: 'પટેલ (પારસિયા) પરિવાર',
    },
    rsvp: {
      countdownTitle: 'શુભ ઘડીની પ્રતીક્ષા',
      units: { days: 'દિવસ', hours: 'કલાક', minutes: 'મિનિટ', seconds: 'સેકન્ડ' },
      celebrationTitle: 'શુભ લગ્ન સંપન્ન!',
      celebrationText: 'નિશાંગ અને નૈયાએ સહજીવનની શરૂઆત કરી છે. આપના સ્નેહ અને આશીર્વાદ બદલ હૃદયપૂર્વક આભાર.',
      rsvpTitle: 'આપ પધારશો ને?',
      rsvpText: 'નીચેનું બટન દબાવી WhatsApp પર જણાવો — સંદેશ તૈયાર છે, ફક્ત Send દબાવો.',
      rsvpButton: 'આપની હાજરીની પુષ્ટિ કરો',
      whatsappMessage: (name) =>
        `નમસ્તે, મને નિશાંગ અને નૈયાના શુભ લગ્નનું આમંત્રણ મળ્યું છે. હું મારી હાજરીની સહર્ષ પુષ્ટિ કરું છું.\n\n` +
        (name ? `આભાર સહ, ${name}.` : 'આભાર સહ.'),
      locationTitle: 'સ્થળ',
      venueName: 'જગમેર કંપા',
      venueAddress: 'ખેડબ્રહ્મા, જિ. સાબરકાંઠા, ગુજરાત',
      directions: 'રસ્તો જુઓ',
      openMaps: 'Google Maps માં ખોલો',
      downloadInvitation: 'કંકોત્રી ડાઉનલોડ કરો',
      mapTitle: 'લગ્ન સ્થળનો નકશો',
    },
    footer: {
      line: 'આપની પધરામણીની પ્રતીક્ષામાં',
      hashtag: '#NishangWedsNaiya',
    },
    music: { play: 'સંગીત શરૂ કરો', pause: 'સંગીત બંધ કરો' },
    pageTitle: (name) =>
      name ? `${name}, આપને આમંત્રણ · નિશાંગ - નૈયા` : 'નિશાંગ - નૈયા શુભ લગ્ન · ૧૧ ફેબ્રુઆરી ૨૦૨૭',
  },
};

export default content;
