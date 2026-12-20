/**
 * Personal details and skill groups that are not translated.
 * Localized labels for these values live in src/data/translations.js.
 */
export const profile = {
  name: 'Choueib Ben Fraj',
  email: 'choueib217@gmail.com',
  location: {
    en: 'Ksar Hellal, Monastir, Tunisia',
    fr: 'Ksar Hellal, Monastir, Tunisie',
  },
  github: 'https://github.com/BFChoueib',
  linkedin: 'https://www.linkedin.com/in/choueib-ben-fraj/',
  // File placed in /public. The Download CV button points to it automatically.
  cvFile: 'CV_Choueib_Ben_Fraj.pdf',
  coreStack: ['Java', 'Spring Boot', 'React', 'Python', 'Docker'],
};

/**
 * Skills are grouped in the order requested by section order below.
 * Group names and descriptions are in translations.js under skills.groups.
 */
export const skillGroups = [
  {
    id: 'backend',
    icon: 'server',
    skills: ['Java', 'Spring Boot', 'Python'],
  },
  {
    id: 'frontend',
    icon: 'layout',
    skills: ['React', 'HTML', 'CSS'],
  },
  {
    id: 'databases',
    icon: 'database',
    skills: ['SQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'devops',
    icon: 'container',
    skills: ['Docker', 'Git/GitHub'],
  },
  {
    id: 'aiml',
    icon: 'sparkles',
    skills: ['Python', 'scikit-learn', 'pandas'],
  },
  {
    id: 'gamesIot',
    icon: 'gamepad',
    skills: ['Godot', 'Arduino', 'C'],
  },
];
