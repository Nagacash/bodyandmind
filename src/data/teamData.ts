export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'natalie',
    name: 'Natalie Zimmermann',
    role: 'Gründerin · Box-Weltmeisterin · Speakerin · Mental Coach',
    bio: 'Box-Weltmeisterin, Speakerin und Mental Coach. Zudem Influencerin, Profiboxerin, Personal Trainerin und Physiotherapeutin. Spezialisiert auf manuelle Therapie und Betreuung von Elite-Athleten. Faszien-Expertin und Lu-Jong-Yoga-Instruktorin. Mentalcoach mit Schwerpunkt Wingwave. Leidenschaftliche Kampfkünstlerin seit 22 Jahren.',
    imageSrc: '/team/Natalie.webp',
  },
  {
    id: 'juri',
    name: 'Juri',
    role: 'Personal Trainer · Ernährungswissenschaft',
    bio: 'Ernährungswissenschaftler (B.Sc.), M.Sc. in Ernährung und Sport. Dozent an der Macromedia University. Über zehn Jahre Erfahrung als Personal Trainer mit zusätzlicher Qualifikation als Functional Trainer. Sportlicher Hintergrund in Karate, Fußball, Kunstturnen, Kickboxen, Boxen, Muay Thai, Grappling, BJJ und MMA.',
    imageSrc: '/team/Juri.webp',
  },
  {
    id: 'erhan',
    name: 'Erhan Aydogan',
    role: 'Personal Trainer · Studioleitung',
    bio: 'Personal Trainer mit über zehn Jahren Erfahrung im Kampfsport, unter anderem als Box- und Kickboxtrainer. Erfahrung in der Betreuung und im Training von Menschen im Alter von 3 bis 80 Jahren. Sportmanagement-Student mit besonderer Stärke in individueller Trainingsplanung, Motivation und persönlicher Betreuung.',
    imageSrc: '/team/Erhan.webp',
  },
];
