/**
 * =============================================================================
 * CENTRAL MEDIA CONFIGURATION — BHAVISHYA MANGAL PORTFOLIO
 * =============================================================================
 * Add, remove, or replace photographs and videos across every section here.
 *
 * Originals remain untouched inside /public/media/
 * Web-optimised copies (max 1600px, EXIF-upright) live inside /public/media-web/
 */

export interface MediaAsset {
  src: string;
  alt: string;
  caption?: string;
  type?: 'image' | 'video';
  fit?: 'cover' | 'contain';
  orientation?: 'landscape' | 'portrait';
}

export const MEDIA_CONFIG = {
  /** Shared seamless H.264 faststart MP4 background (0.84 MB, converted from 60.12 MB background.gif) */
  background: {
    video: '/media-web/bg/background.mp4',
    fallback: '/media-web/bg/background-gif-fallback.jpg',
    aboutVideoSeamless: '/media-web/bg/about-gradient-seamless.mp4',
  },

  /** Personal portrait from public/media/Personel/WhatsApp Image 2026-12-18 at 2.37.36 AM.jpeg */
  personal: {
    portrait: {
      src: '/media-web/personal/bhavishya-portrait.jpg',
      alt: 'Bhavishya Mangal portrait',
      caption: 'Bhavishya Mangal — Indore, Madhya Pradesh, India',
      orientation: 'portrait',
    } as MediaAsset,
  },

  /** 1. TRIVERA'26 — Trivera folder + single Trivera certificate reference */
  trivera: {
    thumbnail: '/media-web/trivera/trivera-01.jpg',
    photos: [
      {
        src: '/media-web/trivera/trivera-01.jpg',
        alt: "Trivera'26 event photograph 01",
        caption: "01 — Trivera'26 (PoArt Club, DAVV)",
        fit: 'cover',
      },
      {
        src: '/media-web/trivera/trivera-03.jpg',
        alt: "Trivera'26 event photograph 02",
        caption: "02 — Trivera'26 event coverage",
        fit: 'cover',
      },
      {
        src: '/media-web/trivera/trivera-04.jpg',
        alt: "Trivera'26 portrait capture",
        caption: "03 — Trivera'26 event capture",
        fit: 'contain',
      },
    ] as MediaAsset[],
    poster: {
      src: '/media-web/trivera/trivera-poster.jpg',
      alt: "Trivera'26 official event poster",
      caption: "Official Trivera'26 poster — 09–10 April 2026, DAVV Auditorium",
      fit: 'contain',
    } as MediaAsset,
    sponsors: [
      {
        src: '/media-web/trivera/trivera-sponsors-grid.jpg',
        alt: "Trivera'26 sponsor showcase grid",
        caption: "Trivera'26 Sponsor Showcase — Quick Driver, Granny's Treat, Kasliwal Honda, Circuit One, Lakshya Overseas Education, Kasliwal Ather, Dingwani Foods, Raizzify, Kalokaksh & Bag it All",
        fit: 'contain',
      },
    ] as MediaAsset[],
    certificate: {
      src: '/media-web/certificates/trivera-certificate.jpg',
      alt: "Trivera'26 Certificate of Appreciation",
      caption: "Certificate of Appreciation — Trivera'26 (PoArt Club, DAVV)",
      fit: 'contain',
    } as MediaAsset,
  },

  /** 2. ROOKIE RUMBLE BY TOP-X — TOPX folder (replaces Cultural Event on Home) */
  topx: {
    thumbnail: '/media-web/topx/topx-04.jpg',
    photos: [
      {
        src: '/media-web/topx/topx-04.jpg',
        alt: 'Rookie Rumble by TOP-X group photograph in IET DAVV lab',
        caption: '01 — Rookie Rumble offline coding contest participants & team (M-213, IET DAVV)',
        fit: 'cover',
      },
      {
        src: '/media-web/topx/topx-01.jpg',
        alt: 'TOP-X organising team photograph',
        caption: '02 — TOP-X Coding Community organising team',
        fit: 'cover',
      },
      {
        src: '/media-web/topx/topx-02.jpg',
        alt: 'Rookie Rumble session wide view',
        caption: '03 — Rookie Rumble by TOP-X event session',
        fit: 'cover',
      },
      {
        src: '/media-web/topx/topx-03.jpg',
        alt: 'Rookie Rumble event capture',
        caption: '04 — Rookie Rumble event capture',
        fit: 'contain',
      },
    ] as MediaAsset[],
    poster: {
      src: '/media-web/topx/topx-05.png',
      alt: 'Rookie Rumble official event poster',
      caption: '05 — Official Rookie Rumble poster (TOP-X, IET DAVV · 24 October)',
      fit: 'contain',
    } as MediaAsset,
  },

  /** 3. STUDENT INDUCTION PROGRAMME — Leadership/induction photos + UDAAN Day-1 banner */
  studentInduction: {
    thumbnail: '/media-web/induction/induction-01.jpg',
    banner: {
      src: '/media-web/induction/induction-banner-day1.jpg',
      alt: 'UDAAN Student Induction Programme 2026 Day-1 banner',
      caption: '01 — UDAAN: Student Induction Programme 2026 Day-1 banner (IET DAVV)',
      fit: 'contain',
    } as MediaAsset,
    photos: [
      {
        src: '/media-web/induction/induction-01.jpg',
        alt: 'Student Induction Programme photograph 01',
        caption: '02 — Student Induction Programme, IET DAVV',
        fit: 'cover',
      },
      {
        src: '/media-web/induction/induction-02.jpg',
        alt: 'Student Induction Programme photograph 02',
        caption: '03 — Student Induction Programme, IET DAVV',
        fit: 'cover',
      },
      {
        src: '/media-web/induction/induction-03.jpg',
        alt: 'Student Induction Programme photograph 03 (Day 2)',
        caption: '04 — Student Induction Programme, Day 2',
        fit: 'cover',
      },
      {
        src: '/media-web/induction/induction-04.jpg',
        alt: 'Student Induction Programme photograph 04',
        caption: '05 — Student Induction Programme, IET DAVV',
        fit: 'cover',
      },
      {
        src: '/media-web/induction/induction-05.jpg',
        alt: 'Student Induction Programme photograph 05',
        caption: '06 — Student Induction Programme, IET DAVV',
        fit: 'cover',
      },
    ] as MediaAsset[],
  },

  /** 4. AIESEC — Outgoing Global Talent (OGTa) & Selection Operations (Aiesec folder) */
  aiesecSelections: {
    thumbnail: '/media-web/aiesec/aiesec-01.jpg',
    photos: [
      {
        src: '/media-web/aiesec/aiesec-01.jpg',
        alt: 'AIESEC in Indore photograph 01',
        caption: '01 — AIESEC in Indore',
        fit: 'cover',
      },
      {
        src: '/media-web/aiesec/aiesec-02.jpg',
        alt: 'AIESEC in Indore team group photograph',
        caption: '02 — AIESEC in Indore team',
        fit: 'cover',
      },
    ] as MediaAsset[],
  },

  /** 4b. AIESEC OCVP SELECTIONS — ONLY photographs from public/media/OCVP SELECTIONS/ */
  ocvpSelections: {
    thumbnail: '/media-web/ocvp-selections/ocvp-01.jpg',
    photos: [
      {
        src: '/media-web/ocvp-selections/ocvp-01.jpg',
        alt: 'AIESEC in Indore — Visionaries REC OC 27.1 banner',
        caption: '01 — Visionaries: REC OC 27.1 (AIESEC in Indore)',
        fit: 'contain',
      },
      {
        src: '/media-web/ocvp-selections/ocvp-02.jpg',
        alt: 'AIESEC OCVP Selections organising team group photograph',
        caption: '02 — REC OC 27.1 team (AIESEC in Indore)',
        fit: 'cover',
      },
    ] as MediaAsset[],
  },

  /** PoArt Club — real photographs from public/media/Poart/ only */
  poart: {
    thumbnail: '/media-web/poart/poart-01.jpg',
    photos: [
      {
        src: '/media-web/poart/poart-01.jpg',
        alt: 'PoArt Club, DAVV standee and stage backdrop',
        caption: '01 — PoArt Club, DAVV',
        fit: 'cover',
      },
      {
        src: '/media-web/poart/poart-02.jpg',
        alt: 'PoArt Club outdoor evening acoustic and poetry gathering',
        caption: '02 — PoArt Club evening acoustic session',
        fit: 'contain',
        orientation: 'portrait',
      },
    ] as MediaAsset[],
  },

  /** 5. CULTURAL EVENT — Newly added real photographs (Swadeshi Mela 2026 & team group photo!) */
  culturalEvent: {
    thumbnail: '/media-web/cultural-event/cultural-02.jpg',
    photos: [
      {
        src: '/media-web/cultural-event/cultural-02.jpg',
        alt: 'Swadeshi Mela 2026 auditorium event with Chief Minister of Madhya Pradesh on stage',
        caption: '01 — Swadeshi Mela 2026 Auditorium Event (Chief Guest: Chief Minister of Madhya Pradesh)',
        fit: 'cover',
      },
      {
        src: '/media-web/cultural-event/cultural-01.jpg',
        alt: 'Cultural Event organising team group photograph',
        caption: '02 — Cultural Event organising team (Basketball Academy Indore)',
        fit: 'cover',
      },
    ] as MediaAsset[],
  },

  /** 6. ARCHIVE MEDIA (Certificates, Head Boy School Photo, Content Creation) */
  archive: {
    mantrana: {
      src: '/media-web/certificates/mantrana-certificate.jpg',
      alt: 'MANTRANA Case Competition 2026 Certificate of Participation',
      caption: 'MANTRANA Case Competition 2026 — The Economic Guild, IET DAVV',
      type: 'image',
    } as MediaAsset,
    klbMun: {
      src: '/media-web/certificates/iil-klb-mun-certificate.jpg',
      alt: 'KLB MUN 6.0 Certificate of Participation (Indore Institute of Law)',
      caption: 'KLB MUN 6.0 — Indore Institute of Law (20–21 Sept 2025, UNGA)',
      type: 'image',
    } as MediaAsset,
    headBoy: {
      src: '/media-web/leadership/neil-world-school.jpg',
      alt: 'Neil World School campus — Head Boy leadership experience',
      caption: 'Neil World School — Head Boy (led student body of 500+ students)',
      type: 'image',
    } as MediaAsset,
    contentCreation: {
      preview: '/media-web/content-creation/content-01.jpg',
      video: {
        src: '/media-web/content-creation/personal-reel.mp4',
        alt: 'Personal Instagram video reel',
        caption: 'Personal Instagram Reel — @tbhbhavishya',
        type: 'video',
      } as MediaAsset,
      screenshot: {
        src: '/media-web/content-creation/content-01.jpg',
        alt: 'Personal Instagram content creation screenshot',
        caption: 'Content Creation — @tbhbhavishya',
        type: 'image',
      } as MediaAsset,
    },
    impetusMun: '/images/ogta-2.svg',
  },
};
