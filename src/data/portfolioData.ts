/**
 * =============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION & CONTENT FILE — BHAVISHYA MANGAL
 * =============================================================================
 * Single source of truth for identity, headline, contact links, CV PDF path,
 * featured image-based projects, text-led experience case studies, skills,
 * and archive entries.
 */

import { MEDIA_CONFIG, MediaAsset } from './mediaConfig';

export interface CollageCard {
  src: string;
  alt: string;
  variant?: 'photo' | 'editorial-light' | 'editorial-dark';
  eyebrow?: string;
  headline?: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption?: string;
  fit?: 'cover' | 'contain';
  type?: 'image' | 'video';
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  plainTitle: string;
  accentColor: string;
  darkerColor: string;
  isLight?: boolean;
  /** True for text-led editorial case studies with no photo gallery */
  textLed?: boolean;
  category: string;
  organisation: string;
  year: string;
  shortDescription: string;
  overview: string;
  scopeHighlights: { label: string; detail: string }[];
  externalLink?: {
    label: string;
    url: string;
  };
  thumbnail: string;
  collageCards?: [CollageCard, CollageCard, CollageCard, CollageCard];
  gallery: ProjectGalleryItem[];
}

export interface ArchiveEntry {
  id: string;
  organisation: string;
  name: string;
  category: string;
  route?: string;
  url?: string;
  previewImage?: string;
  lightboxItems?: MediaAsset[];
}

export interface ArchiveYearGroup {
  year: string;
  entries: ArchiveEntry[];
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface AboutFact {
  title: string;
  lines: string[];
}

export interface SkillCategory {
  category: string;
  summary: string;
  items: string[];
}

export interface PortfolioConfig {
  brandShort: string;
  name: string;
  statusLine: string;
  professionalTitle: string;
  heroShortIntro: string;

  /** About page */
  portrait: MediaAsset;
  aboutHeroLines: string[];
  aboutIntro: string;
  aboutSecondary: string;
  aboutClosing: string;
  aboutFacts: AboutFact[];

  /** Skills page */
  skillsIntro: string;
  skillCategories: SkillCategory[];
  languages: string[];

  /** Contact & Socials */
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedinUrl: string;
    instagramHandle: string;
    instagramUrl: string;
    resumeUrl: string;
    resumeLabel: string;
  };
  socials: SocialLink[];
  footerCredit: string;

  /** Homepage Image-Based Featured Projects (5 total — includes Cultural Event & Rookie Rumble) */
  projects: Project[];

  /** Homepage Text-Led Case Studies (no photo galleries — pure typographic editorial presentation) */
  textCaseStudies: Project[];

  /** Archive table */
  archive: ArchiveYearGroup[];
}

export const PORTFOLIO: PortfolioConfig = {
  brandShort: 'Bhavishya Mangal',
  name: 'Bhavishya Mangal',
  statusLine: 'Turning Ideas Into Execution.',
  professionalTitle:
    'Event Operations | Project Coordination | Stakeholder Engagement',
  heroShortIntro:
    'B.Tech IT undergraduate focused on turning ideas into structured execution across events, teams and operations.',

  portrait: MEDIA_CONFIG.personal.portrait,
  aboutHeroLines: ['Beyond Ideas,', 'Into', 'Execution.'],

  // CGPA and expected graduation intentionally removed per user instruction
  aboutIntro:
    "I'm Bhavishya Mangal, a second-year B.Tech Information Technology student at the Institute of Engineering and Technology (IET), DAVV, Indore.",

  aboutSecondary:
    'I work at the intersection of people, processes and technology — coordinating teams, resources, sponsorship outreach, international relations calls and on-ground event operations across PoArt Club, AIESEC in Indore and TOP-X Coding Community.',

  aboutClosing:
    'I believe successful operations are built on strong systems, effective communication and consistent execution.',

  aboutFacts: [
    {
      title: 'AREAS OF INTEREST',
      lines: [
        'Operations Management',
        'Project Management',
        'Strategic Planning',
        'Process Optimisation',
        'Event Operations',
        'Organisational Coordination',
      ],
    },
    {
      title: 'RECOGNITION',
      lines: [
        '250+ candidates supported in the selection cycle.',
        '3+ sponsors secured for every event worked on.',
        '1,000–3,000+ attendee exposure.',
        'Experience working in teams of 15–120 members.',
        'Leadership experience involving 500+ students.',
      ],
    },
    {
      title: 'ORGANISATIONS & COMMUNITIES',
      lines: [
        'PoArt Club, DAVV',
        'AIESEC in Indore',
        'TOP-X Coding Community',
        'IET DAVV',
      ],
    },
    {
      title: 'EDUCATION',
      lines: [
        'B.Tech, Information Technology',
        'IET, DAVV, Indore · Second Year',
        'Class XII: 90% — City Montessori School',
        'Class X: 95% — Neil World School',
      ],
    },
  ],

  skillsIntro:
    'Practical capabilities built across college festivals, international relations, recruitment cycles, community events and digital content.',

  skillCategories: [
    {
      category: 'OPERATIONS & PROJECT EXECUTION',
      summary:
        'End-to-end coordination across live events, teams, resources, timelines and sponsorship commitments.',
      items: [
        'Event Management and Operations',
        'Project Coordination',
        'Team Coordination',
        'On-ground Logistics',
        'Recruitment and Selection Coordination',
        'Sponsorship Outreach',
      ],
    },
    {
      category: 'COMMUNICATION & RELATIONSHIPS',
      summary:
        'Clear alignment across students, sponsors, vendors, faculties and international counterparts.',
      items: [
        'Stakeholder Communication',
        'International Relations',
        'Partnerships and Coordination',
      ],
    },
    {
      category: 'DIGITAL & CREATIVE TOOLS',
      summary:
        'Google Workspace productivity tools, presentation design, media editing and content creation supporting daily execution.',
      items: [
        'Google Sheets',
        'Google Forms',
        'Google Calendar',
        'Canva',
        'PowerPoint',
        'Audio Editing',
        'Video Editing',
        'Content Creation',
      ],
    },
  ],

  languages: ['English — Fluent', 'Hindi — Fluent'],

  contact: {
    email: 'bhavishyamangal1234@gmail.com',
    phone: '+91 7987854377',
    location: 'Indore, Madhya Pradesh, India',
    linkedinUrl: 'https://www.linkedin.com/in/bhavishya-mangal-66620137b/',
    instagramHandle: '@tbhbhavishya',
    instagramUrl: 'https://www.instagram.com/tbhbhavishya/',
    resumeUrl: '/cv/Bhavishya-Mangal-CV.pdf',
    resumeLabel: 'RESUME PDF',
  },

  socials: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/bhavishya-mangal-66620137b/',
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/tbhbhavishya/',
    },
    {
      label: 'Email',
      url: 'mailto:bhavishyamangal1234@gmail.com',
    },
    {
      label: 'Phone',
      url: 'tel:+917987854377',
    },
  ],

  footerCredit: 'BHAVISHYA MANGAL — INDORE, INDIA',

  /**
   * 6 Homepage Slideshow Entries in exact requested order:
   * 1. Trivera'26
   * 2. Student Induction Programme
   * 3. Cultural Event
   * 4. Rookie Rumble by TOP-X
   * 5. PoArt Club – Event Management, Marketing & Sponsorship
   * 6. AIESEC – Outgoing Global Talent (OGTa)
   */
  projects: [
    {
      id: 0,
      slug: 'trivera-26',
      title: "TRIVERA'26",
      plainTitle: "Trivera'26",
      accentColor: '#E6DCC7',
      darkerColor: '#202B38',
      category: 'Event Operations, Sponsorship and Logistics',
      organisation: 'PoArt Club, DAVV',
      year: '2026',
      shortDescription:
        'Two-day flagship college festival welcoming approximately 1,500–2,000 attendees per day.',
      overview:
        'Contributed to the planning and delivery of Trivera, a two-day flagship college festival welcoming approximately 1,500–2,000 attendees per day.',
      scopeHighlights: [
        {
          label: 'POSITION & ROLE',
          detail:
            'Event Management, Logistics and Sponsorship Team member — PoArt Club, DAVV.',
        },
        {
          label: 'RESPONSIBILITIES',
          detail:
            'Coordinated vendor requirements, logistics, resource allocation, on-ground arrangements, sponsor outreach follow-ups and sponsorship commitment fulfilment.',
        },
        {
          label: 'EXECUTION PROCESS',
          detail:
            'Monitored event preparations against timelines, aligned internal teams and supported live on-ground arrangements across both festival days.',
        },
        {
          label: 'CHALLENGES & SOLUTIONS',
          detail:
            'Collaborated across teams to identify and address live operational requirements and execution-day challenges as they arose through active communication and follow-ups.',
        },
        {
          label: 'MEASURABLE OUTCOMES',
          detail:
            'Approximately 1,500–2,000 attendees per day across two days; 3+ sponsors secured for every event worked on (per CV summary).',
        },
      ],
      externalLink: {
        label: 'CONTACT ABOUT PROJECT',
        url: "mailto:bhavishyamangal1234@gmail.com?subject=Inquiry%20%E2%80%94%20Trivera'26",
      },
      thumbnail: MEDIA_CONFIG.trivera.thumbnail,
      collageCards: [
        {
          src: MEDIA_CONFIG.trivera.sponsors[0].src,
          alt: MEDIA_CONFIG.trivera.sponsors[0].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.trivera.photos[0].src,
          alt: MEDIA_CONFIG.trivera.photos[0].alt,
          variant: 'editorial-light',
          eyebrow: '01 / POART CLUB, DAVV',
          headline: 'Two-day flagship festival · ~1,500–2,000 attendees/day.',
        },
        {
          src: MEDIA_CONFIG.trivera.photos[1].src,
          alt: MEDIA_CONFIG.trivera.photos[1].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.trivera.poster.src,
          alt: MEDIA_CONFIG.trivera.poster.alt,
          variant: 'photo',
        },
      ],
      gallery: [
        MEDIA_CONFIG.trivera.poster,
        ...MEDIA_CONFIG.trivera.sponsors,
        ...MEDIA_CONFIG.trivera.photos,
        MEDIA_CONFIG.trivera.certificate,
      ],
    },
    {
      id: 1,
      slug: 'student-induction-programme',
      title: 'STUDENT INDUCTION\nPROGRAMME',
      plainTitle: 'Student Induction Programme',
      accentColor: '#D4DCE5',
      darkerColor: '#203735',
      category: 'Event Production and Logistics',
      organisation: 'IET DAVV',
      year: 'September 2026',
      shortDescription:
        'Three-day student induction programme attended by more than 1,000 students daily.',
      overview:
        'Volunteered in the Event Management and Production Team for UDAAN — a three-day student induction programme at DAVV University Auditorium attended by more than 1,000 students daily.',
      scopeHighlights: [
        {
          label: 'POSITION & ROLE',
          detail: 'Volunteer, Event Management and Production Team — IET DAVV.',
        },
        {
          label: 'RESPONSIBILITIES',
          detail:
            'Supported event production, on-ground coordination, participant movement, event arrangements and session operational requirements.',
        },
        {
          label: 'EXECUTION PROCESS',
          detail:
            'Collaborated closely with volunteers and the organising team across all three days to keep transitions and sessions running smoothly.',
        },
        {
          label: 'CHALLENGES & SOLUTIONS',
          detail:
            'Managed varied operational requirements for consecutive sessions through coordinated team communication and hands-on on-ground support.',
        },
        {
          label: 'MEASURABLE OUTCOMES',
          detail:
            'Three-day programme welcoming more than 1,000 students attending daily.',
        },
      ],
      externalLink: {
        label: 'CONTACT ABOUT PROGRAMME',
        url: 'mailto:bhavishyamangal1234@gmail.com?subject=Inquiry%20%E2%80%94%20Student%20Induction%20Programme',
      },
      thumbnail: MEDIA_CONFIG.studentInduction.thumbnail,
      collageCards: [
        {
          src: MEDIA_CONFIG.studentInduction.photos[1].src,
          alt: MEDIA_CONFIG.studentInduction.photos[1].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.studentInduction.photos[0].src,
          alt: MEDIA_CONFIG.studentInduction.photos[0].alt,
          variant: 'editorial-light',
          eyebrow: '02 / IET DAVV',
          headline: 'Three-day programme · 1,000+ students attending daily.',
        },
        {
          src: MEDIA_CONFIG.studentInduction.photos[2].src,
          alt: MEDIA_CONFIG.studentInduction.photos[2].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.studentInduction.banner.src,
          alt: MEDIA_CONFIG.studentInduction.banner.alt,
          variant: 'photo',
        },
      ],
      gallery: [
        MEDIA_CONFIG.studentInduction.banner,
        ...MEDIA_CONFIG.studentInduction.photos,
      ],
    },
    {
      id: 2,
      slug: 'cultural-event',
      title: 'CULTURAL\nEVENT',
      plainTitle: 'Cultural Event',
      accentColor: '#D7D5D0',
      darkerColor: '#352B38',
      category: 'Event Coordination and Crowd Management',
      organisation: 'IET DAVV',
      year: 'February 2026',
      shortDescription:
        'High-profile cultural programme attended by 3,000+ students and farmers with the Chief Minister of Madhya Pradesh as chief guest.',
      overview:
        'Contributed to the coordination of a high-profile cultural event featuring the Chief Minister of Madhya Pradesh as the chief guest, involving more than 3,000 students and farmers.',
      scopeHighlights: [
        {
          label: 'POSITION & ROLE',
          detail: 'Event Coordinator — Cultural Event, IET DAVV (February 2026).',
        },
        {
          label: 'RESPONSIBILITIES',
          detail:
            'Supported on-ground event coordination, worked with internal teams and volunteers, assisted crowd movement and participant guidance, and coordinated logistics.',
        },
        {
          label: 'EXECUTION PROCESS',
          detail:
            'Maintained close on-site alignment across organising teams and volunteer groups to manage participant flow and scheduled event logistics.',
        },
        {
          label: 'CHALLENGES & SOLUTIONS',
          detail:
            'Responded to live operational requirements on the ground to maintain an organised, safe and seamless attendee experience.',
        },
        {
          label: 'MEASURABLE OUTCOMES',
          detail:
            'Supported event coordination for more than 3,000 students and farmers in attendance.',
        },
      ],
      externalLink: {
        label: 'CONTACT ABOUT EVENT',
        url: 'mailto:bhavishyamangal1234@gmail.com?subject=Inquiry%20%E2%80%94%20Cultural%20Event',
      },
      thumbnail: MEDIA_CONFIG.culturalEvent.thumbnail,
      collageCards: [
        {
          src: MEDIA_CONFIG.culturalEvent.photos[1].src,
          alt: MEDIA_CONFIG.culturalEvent.photos[1].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.culturalEvent.photos[0].src,
          alt: MEDIA_CONFIG.culturalEvent.photos[0].alt,
          variant: 'editorial-dark',
          eyebrow: '03 / FEBRUARY 2026',
          headline: '3,000+ attendees · Chief Guest: CM of Madhya Pradesh.',
        },
        {
          src: MEDIA_CONFIG.culturalEvent.photos[0].src,
          alt: MEDIA_CONFIG.culturalEvent.photos[0].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.culturalEvent.photos[1].src,
          alt: MEDIA_CONFIG.culturalEvent.photos[1].alt,
          variant: 'photo',
        },
      ],
      gallery: MEDIA_CONFIG.culturalEvent.photos,
    },
    {
      id: 3,
      slug: 'rokkie-rumble-top-x',
      title: 'ROOKIE RUMBLE\nBY TOP-X',
      plainTitle: 'Rookie Rumble by TOP-X',
      accentColor: '#C5D4E4',
      darkerColor: '#20263B',
      category: 'Community Events & Technical Operations',
      organisation: 'TOP-X Coding Community, IET DAVV',
      year: 'October 2026',
      shortDescription:
        'Offline coding contest for first-year students coordinated by the TOP-X Coding Community core team at IET DAVV.',
      overview:
        'As a Core Member of the TOP-X Coding Community at IET DAVV, contributed to organising Rookie Rumble — an offline coding contest held on 24th October (M-213, IET DAVV) exclusively for first-year students across all branches.',
      scopeHighlights: [
        {
          label: 'POSITION & ROLE',
          detail:
            'Core Member — TOP-X Coding Community, IET DAVV (September 2026 – Present).',
        },
        {
          label: 'RESPONSIBILITIES',
          detail:
            'Helped organise campus coding competitions and workshops, coordinated with peers on community activities, and encouraged student participation and technical learning.',
        },
        {
          label: 'EXECUTION PROCESS',
          detail:
            'Collaborated with the organising team on offline contest operations, lab coordination (M-213), participant flow and event promotions.',
        },
        {
          label: 'CHALLENGES & SOLUTIONS',
          detail:
            'Coordinated smoothly across peers to run an in-person coding contest for first-year participants across multiple engineering branches.',
        },
        {
          label: 'MEASURABLE OUTCOMES',
          detail:
            'Successful in-person execution of Rookie Rumble (24th October, 11 AM–1 PM) strengthening peer engagement and technical learning.',
        },
      ],
      externalLink: {
        label: 'CONTACT ABOUT EVENT',
        url: 'mailto:bhavishyamangal1234@gmail.com?subject=Inquiry%20%E2%80%94%20Rookie%20Rumble%20by%20TOP-X',
      },
      thumbnail: MEDIA_CONFIG.topx.thumbnail,
      collageCards: [
        {
          src: MEDIA_CONFIG.topx.photos[1].src,
          alt: MEDIA_CONFIG.topx.photos[1].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.topx.photos[0].src,
          alt: MEDIA_CONFIG.topx.photos[0].alt,
          variant: 'editorial-dark',
          eyebrow: '04 / TOP-X · IET DAVV',
          headline: 'Offline coding contest for first-year students · M-213.',
        },
        {
          src: MEDIA_CONFIG.topx.photos[2].src,
          alt: MEDIA_CONFIG.topx.photos[2].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.topx.poster.src,
          alt: MEDIA_CONFIG.topx.poster.alt,
          variant: 'photo',
        },
      ],
      gallery: [...MEDIA_CONFIG.topx.photos, MEDIA_CONFIG.topx.poster],
    },
    {
      id: 4,
      slug: 'poart-club-operations',
      title: 'POART\nCLUB',
      plainTitle: 'PoArt Club',
      accentColor: '#F7E7CE',
      darkerColor: '#34352D',
      category: 'Event Management, Marketing & Sponsorship',
      organisation: 'PoArt Club, DAVV',
      year: 'April 2026 – Present',
      shortDescription:
        'Event operations, marketing, sponsorship outreach, logistics, stakeholder communication and team coordination across club activities.',
      overview:
        'Contribute to the planning, coordination and execution of PoArt Club activities, working across event operations, marketing and sponsorship initiatives.',
      scopeHighlights: [
        {
          label: 'EVENT LOGISTICS & COORDINATION',
          detail:
            'Coordinate event logistics, session schedules, on-ground requirements and operational checklists across club activities.',
        },
        {
          label: 'PARTICIPANT & SCHEDULING',
          detail:
            'Manage participant communication, schedule updates and timely team follow-ups to support smooth programme delivery.',
        },
        {
          label: 'MARKETING & SPONSORSHIP',
          detail:
            'Contribute to sponsorship initiatives through sponsor outreach, promotional coordination and fulfilment follow-ups.',
        },
        {
          label: 'STAKEHOLDER COMMUNICATION',
          detail:
            'Maintain professional alignment between student teams, sponsors and external partners throughout preparation and execution.',
        },
        {
          label: 'TEAM EXECUTION',
          detail:
            'Collaborate with internal teams to monitor event readiness, track activities against timelines and address operational needs.',
        },
      ],
      externalLink: {
        label: 'CONTACT ABOUT ROLE',
        url: 'mailto:bhavishyamangal1234@gmail.com?subject=Inquiry%20%E2%80%94%20PoArt%20Club%20Operations',
      },
      thumbnail: MEDIA_CONFIG.poart.thumbnail,
      collageCards: [
        {
          src: MEDIA_CONFIG.poart.photos[1].src,
          alt: MEDIA_CONFIG.poart.photos[1].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.poart.photos[0].src,
          alt: MEDIA_CONFIG.poart.photos[0].alt,
          variant: 'editorial-dark',
          eyebrow: '05 / POART CLUB, DAVV',
          headline: 'Event operations, marketing & sponsorship coordination.',
        },
        {
          src: MEDIA_CONFIG.poart.photos[0].src,
          alt: MEDIA_CONFIG.poart.photos[0].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.poart.photos[1].src,
          alt: MEDIA_CONFIG.poart.photos[1].alt,
          variant: 'photo',
        },
      ],
      gallery: MEDIA_CONFIG.poart.photos,
    },
    {
      id: 5,
      slug: 'aiesec-ogta',
      title: 'AIESEC –\nOUTGOING GLOBAL\nTALENT (OGTa)',
      plainTitle: 'AIESEC – Outgoing Global Talent (OGTa)',
      accentColor: '#D8D0E6',
      darkerColor: '#233A3A',
      category: 'International Relations & Collaboration',
      organisation: 'AIESEC · Outgoing Global Talent (OGTa)',
      year: 'August 2026 – Present',
      shortDescription:
        'International stakeholder engagement, cross-entity collaboration, relationship building and coordination with AIESEC entities in other countries.',
      overview:
        'Contribute to international stakeholder engagement and inter-entity collaboration as a Department Member in Outgoing Global Talent (OGTa) at AIESEC.',
      scopeHighlights: [
        {
          label: 'INTERNATIONAL ENGAGEMENT',
          detail:
            'Conduct International Relations (IR) calls with AIESEC entities in other countries to build active global connections.',
        },
        {
          label: 'CROSS-ENTITY COLLABORATION',
          detail:
            'Explore collaboration opportunities by exchanging updates and understanding the requirements of international counterparts.',
        },
        {
          label: 'COORDINATION & FOLLOW-UPS',
          detail:
            'Maintain consistent communication, documentation and timely follow-ups to keep collaborative next steps moving forward.',
        },
        {
          label: 'RELATIONSHIP BUILDING',
          detail:
            'Support cross-cultural engagement and dependable inter-entity relationships aligned with Outgoing Global Talent objectives.',
        },
      ],
      externalLink: {
        label: 'CONNECT ON LINKEDIN',
        url: 'https://www.linkedin.com/in/bhavishya-mangal-66620137b/',
      },
      thumbnail: MEDIA_CONFIG.aiesecSelections.thumbnail,
      collageCards: [
        {
          src: MEDIA_CONFIG.aiesecSelections.photos[1].src,
          alt: MEDIA_CONFIG.aiesecSelections.photos[1].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.aiesecSelections.photos[0].src,
          alt: MEDIA_CONFIG.aiesecSelections.photos[0].alt,
          variant: 'editorial-dark',
          eyebrow: '06 / AIESEC · OGTa',
          headline: 'International stakeholder engagement & collaboration.',
        },
        {
          src: MEDIA_CONFIG.aiesecSelections.photos[0].src,
          alt: MEDIA_CONFIG.aiesecSelections.photos[0].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.aiesecSelections.photos[1].src,
          alt: MEDIA_CONFIG.aiesecSelections.photos[1].alt,
          variant: 'photo',
        },
      ],
      gallery: MEDIA_CONFIG.aiesecSelections.photos,
    },
    {
      id: 6,
      slug: 'aiesec-selection-operations',
      title: 'AIESEC OCVP\nSELECTIONS',
      plainTitle: 'AIESEC OCVP Selections',
      accentColor: '#BDC8DD',
      darkerColor: '#293747',
      category: 'Recruitment Operations, Candidate Coordination and Selection Management',
      organisation: 'AIESEC in Indore',
      year: 'Dec 2026 – Present',
      shortDescription:
        'Supported the selection cycle for 250+ candidates through candidate communication, lead tracking, interview scheduling and selection coordination.',
      overview:
        'Supported the AIESEC OCVP selection cycle, contributing to the coordination and management of a recruitment process involving 250+ candidates.',
      scopeHighlights: [
        {
          label: 'PROJECT',
          detail: 'AIESEC OCVP Selections',
        },
        {
          label: 'TYPE',
          detail: 'Recruitment Operations, Candidate Coordination and Selection Management',
        },
        {
          label: 'KEY RESPONSIBILITIES',
          detail:
            '• Coordinated candidate communication and follow-ups.\n• Supported lead tracking and application management.\n• Assisted with interview scheduling and coordination.\n• Helped maintain organised communication throughout the selection process.\n• Supported the overall selection workflow and candidate experience.',
        },
        {
          label: 'SCALE',
          detail: '250+ candidates supported in the selection cycle.',
        },
      ],
      externalLink: {
        label: 'VIEW LINKEDIN PROFILE',
        url: 'https://www.linkedin.com/in/bhavishya-mangal-66620137b/',
      },
      thumbnail: MEDIA_CONFIG.ocvpSelections.thumbnail,
      collageCards: [
        {
          src: MEDIA_CONFIG.ocvpSelections.photos[0].src,
          alt: MEDIA_CONFIG.ocvpSelections.photos[0].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.ocvpSelections.photos[1].src,
          alt: MEDIA_CONFIG.ocvpSelections.photos[1].alt,
          variant: 'editorial-dark',
          eyebrow: '07 / OCVP SELECTIONS',
          headline: '250+ candidates supported in the selection cycle.',
        },
        {
          src: MEDIA_CONFIG.ocvpSelections.photos[1].src,
          alt: MEDIA_CONFIG.ocvpSelections.photos[1].alt,
          variant: 'photo',
        },
        {
          src: MEDIA_CONFIG.ocvpSelections.photos[0].src,
          alt: MEDIA_CONFIG.ocvpSelections.photos[0].alt,
          variant: 'photo',
        },
      ],
      gallery: MEDIA_CONFIG.ocvpSelections.photos,
    },
  ],

  textCaseStudies: [],

  archive: [
    {
      year: '2026',
      entries: [
        {
          id: 'arch-mantrana',
          organisation: 'The Economic Guild, IET DAVV',
          name: 'MANTRANA Case Competition 2026',
          category: 'Certificate',
          previewImage: MEDIA_CONFIG.archive.mantrana.src,
          lightboxItems: [MEDIA_CONFIG.archive.mantrana],
        },
        {
          id: 'arch-impetus',
          organisation: 'AIESEC',
          name: 'Impetus MUN 2026 (July 2026 · 100+ participants)',
          category: 'MUN',
        },
        {
          id: 'arch-creator',
          organisation: 'Personal Instagram (@tbhbhavishya)',
          name: 'Personal Content Creation — Photo & Reel (Ongoing)',
          category: 'Video + Media',
          previewImage: MEDIA_CONFIG.archive.contentCreation.preview,
          lightboxItems: [
            MEDIA_CONFIG.archive.contentCreation.screenshot,
            MEDIA_CONFIG.archive.contentCreation.video,
          ],
        },
      ],
    },
    {
      year: '2025',
      entries: [
        {
          id: 'arch-klb',
          organisation: 'Indore Institute of Law (IIL)',
          name: 'KLB MUN 6.0 (20–21 Sept 2025 · 500+ participants)',
          category: 'Certificate',
          previewImage: MEDIA_CONFIG.archive.klbMun.src,
          lightboxItems: [MEDIA_CONFIG.archive.klbMun],
        },
      ],
    },
    {
      year: 'PRIOR',
      entries: [
        {
          id: 'arch-headboy',
          organisation: 'Neil World School',
          name: 'Head Boy Leadership Experience (500+ students)',
          category: 'Leadership',
          previewImage: MEDIA_CONFIG.archive.headBoy.src,
          lightboxItems: [MEDIA_CONFIG.archive.headBoy],
        },
      ],
    },
  ],
};
