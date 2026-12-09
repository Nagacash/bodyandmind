import { NavItem, RecoveryModule, Testimonial } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'angebote', label: 'Angebote', path: '/angebote' },
  { id: 'about', label: 'Über uns', path: '/ueber-uns' },
  { id: 'team', label: 'Team', path: '/team' },
  { id: 'contact', label: 'Kontakt', path: '/kontakt' },
];

export const STUDIO_INFO = {
  brandName: 'body & mind by Natalie Zimmermann',
  tagline:
    'Box-Weltmeisterin, Speakerin und Mental Coach in Hamburg — körperliche Stärke und mentale Resilienz aus einer Hand.',
  locationName: 'Rothenbaumchaussee 156',
  cityPostal: '20149 Hamburg',
  district: 'Rotherbaum',
  email: 'bodyandmindhh@outlook.de',
  phoneDisplay: '040 / 53790578 · 0176 70416560',
  phoneTel: '+494053790578',
  /** Digits only (E.164 without +) — WhatsApp & wa.me */
  whatsappPhone: '4917624688929',
  domain: 'bodyandmindbynatalie.de',
  /** Natalie’s main site (Philosophie, Coaching, Presse) — studio site links here */
  nataliePersonalSiteUrl: 'https://www.bodyandmindbynatalie.de/',
  nataliePersonalSiteLabel: 'Natalie Zimmermann – Philosophie & Coaching',
  copyright: '© 2026 body & mind Rothenbaumchaussee 156 - 20149 Hamburg',
  pAngvTaxNote: 'Alle Preise verstehen sich inkl. gesetzlicher Mehrwertsteuer.',
  hwgRecoveryDisclaimer:
    'Recovery-Anwendungen (IHHT, Atemtraining, Nervensystem-Regulation u. a.) dienen der Regeneration und dem Wohlbefinden und stellen keine medizinische Heilbehandlung dar. Sie ersetzen keine ärztliche Diagnose oder Therapie.',
};

export const WINTER_OFFER = {
  title: 'Winterangebot',
  period: '01.12.2026 – 15.01.2027',
  headline: 'Lass den Winter nicht über deine Motivation bestimmen.',
  packages: [
    { id: 'WINTER_FLOW', pillar: 'FLOW' as const, name: 'FLOW', units: 24, pricePerUnit: 110, total: 2640 },
    { id: 'WINTER_FORM', pillar: 'FORM' as const, name: 'FORM', units: 24, pricePerUnit: 120, total: 2880 },
  ],
  /** Gesamtpreise für kürzere Staffeln (24 Einheiten: siehe packages) */
  tiers: [
    { units: 4, FLOW: 520, FORM: 560 },
    { units: 8, FLOW: 960, FORM: 1040 },
    { units: 16, FLOW: 1760, FORM: 1920 },
  ] as { units: number; FLOW: number; FORM: number }[],
  trialPrice: 60,
  recoveryPrice: 70,
};

export const RECOVERY_MODULES: RecoveryModule[] = [
  {
    id: 'zirkel',
    title: 'Recovery Zirkel',
    tagline: 'Streckbank, Massage & Gefäßtherapie in einem Ablauf',
    description:
      'Schuhmann-System-Streckbank, anschließend Massagesessel, danach zum Runterfahren eine BEMER-Gefäßtherapiematte. Alle Bestandteile werden in Kombination mit dem ATP-Ionic-Stim-Gerät und Infrarot-Lichttherapie angeboten.',
    benefits: ['Schuhmann-System-Streckbank', 'Massagesessel', 'BEMER-Gefäßtherapiematte', 'Kombiniert mit ATP Ionic Stim & Infrarot-Lichttherapie'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Die Diskretion und Qualität im Studio Rothenbaumchaussee sind einzigartig in Hamburg. FLOW ist für mich der effektivste Weg, nach einem vollen Arbeitstag den Kopf frei zu bekommen.',
    author: 'M. S.',
    role: 'Managing Partner & Unternehmer',
    location: 'Hamburg Rothenbaum',
  },
  {
    quote: 'Kein Vergleichen, kein Lärm, sondern echte 1:1 Betreuung. Durch die Kombination aus FORM und Recovery habe ich meine Rückenschmerzen gelöst und fühle mich deutlich energiegeladener.',
    author: 'Dr. C. W.',
    role: 'Fachärztin & Gründerin',
    location: 'Hamburg',
  },
  {
    quote: 'Natalie und ihr Team arbeiten extrem professionell. Die Verbindung aus effektivem Boxing und anschließender IHHT-Recovery ist mein wöchentliches Anker-Ritual.',
    author: 'T. H.',
    role: 'Vorstand & Investor',
    location: 'Hamburg Alster',
  },
];

export const CORE_PILLARS = [
  {
    id: 'flow',
    name: 'FLOW',
    tagline: 'Bewegung als mentales Ventil',
    summary: 'Boxen und Kickboxen für Fokus, Energiefreisetzung und nachhaltigen Stressabbau im privaten Setting.',
    linkText: 'Mehr zu FLOW',
  },
  {
    id: 'form',
    name: 'FORM',
    tagline: 'Stärke, Stabilität und Leistung',
    summary: 'Individuelles Performance-Coaching, Athletiktraining und Haltungskorrektur abgestimmt auf deine Ausgangslage.',
    linkText: 'Mehr zu FORM',
  },
  {
    id: 'recovery',
    name: 'RECOVERY',
    tagline: 'Regeneration für Körper & Geist',
    summary: 'Wissenschaftlich fundierte Recovery-Module (IHHT, Atemtraining, Beinkompression & Infrarot) für tiefes Wohlbefinden.',
    linkText: 'Mehr zu Recovery',
  },
];

export const BRAND_VALUES = [
  {
    title: 'Vertrauen',
    desc: 'Ehrlichkeit, absolute Transparenz bei Preisen und Abläufen sowie ein fundierter, ehrlicher Coaching-Ansatz.',
  },
  {
    title: 'Geborgenheit',
    desc: 'Ein geschützter, intimer Raum ohne Zuschauer oder störende Blicke – dein persönliches Refugium.',
  },
  {
    title: 'Ruhe',
    desc: 'Ein bewusster Gegenpol zum hektischen Alltag. Hier stehst du mit deiner Regeneration im Mittelpunkt.',
  },
  {
    title: 'Premium',
    desc: 'Höchster Qualitätsanspruch in jedem Detail: von der Ausstattung bis zur maßgeschneiderten Betreuung.',
  },
];
