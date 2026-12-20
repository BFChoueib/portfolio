/**
 * All interface copy, in English and French.
 * English is the default language; French is a full, natural translation.
 */
export const translations = {
  en: {
    meta: {
      title: 'Choueib Ben Fraj — Software Engineering Student',
      description:
        'Portfolio of Choueib Ben Fraj, a software engineering student at the Faculté des Sciences de Monastir, Tunisia. Web and software projects with Java, Spring Boot, React and Python — open to a 2027 PFE internship.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      home: 'Choueib Ben Fraj — back to top',
      mainNav: 'Main navigation',
      mobileNav: 'Mobile navigation',
      footerNav: 'Footer navigation',
      language: 'Choose a language',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      backToTop: 'Back to top',
      filterGroup: 'Filter projects by category',
      closeProject: 'Close project details',
    },
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      journey: 'Journey',
      contact: 'Contact',
    },
    hero: {
      availability: 'Open to a 2027 PFE internship',
      role: 'Software Engineering Student',
      pitch: 'I build web and software projects with Java, Spring Boot, React and Python — and I’m looking for a 2027 end-of-studies internship (PFE).',
      viewProjects: 'View projects',
      downloadCv: 'Download CV',
      contact: 'Contact',
      basedIn: 'Based in',
      location: 'Ksar Hellal, Monastir · Tunisia',
      lookingFor: 'Looking for',
      seeking: 'PFE 2027 · Web / Software development',
      codeFile: 'profile.js',
      codeComment: '// learning by building',
      codeDegree: "Licence en génie logiciel et systèmes d?information",
      codeSchool: 'Faculté des Sciences de Monastir',
      codeLocation: 'Ksar Hellal, Monastir, Tunisia',
      codeSeeking: 'PFE internship · 2027',
      stackLabel: 'Core stack',
    },
    about: {
      eyebrow: '01 — About',
      title: 'From idea to working software.',
      paragraphs: [
        'I’m Choueib Ben Fraj, a computer science student in the Licence en génie logiciel et systèmes d’information at the Faculté des Sciences de Monastir, Tunisia. I’m based in Ksar Hellal, Monastir, and I’m looking for an end-of-studies internship (PFE) in 2027, ideally in web or software development.',
        'My projects sit where back-end engineering, interfaces and data meet — from a Spring Boot and React invoicing platform to real-time study rooms, machine learning experiments and a console game library. I learn best by building, testing and improving real things.',
        'Beyond code, I’m part of a game development club, and I’m drawn to arts, literature and video games.',
      ],
      factsAria: 'Quick facts about Choueib',
      status: 'Open to a 2027 PFE internship',
      basedIn: 'Based in',
      languages: 'Languages',
      languageList: [
        { name: 'Arabic', level: 'Native' },
        { name: 'French', level: 'Intermediate' },
        { name: 'English', level: 'Intermediate' },
      ],
      softSkills: 'Soft skills',
      softSkillsList: ['Teamwork', 'Responsible', 'Creative', 'Adaptable'],
      interests: 'Interests',
      interestsList: ['Video games', 'Arts', 'Literature'],
    },
    skills: {
      eyebrow: '02 — Skills',
      title: 'A toolkit that covers the whole build.',
      intro:
        'From back-end services and databases to interfaces, games and connected devices — here is what I work with.',
      groups: {
        backend: {
          name: 'Backend',
          description: 'Application logic, APIs and services.',
        },
        frontend: {
          name: 'Frontend',
          description: 'Clear, responsive interfaces on every screen.',
        },
        databases: {
          name: 'Databases',
          description: 'Relational and document data modelling.',
        },
        devops: {
          name: 'DevOps',
          description: 'Containerisation and version control.',
        },
        aiml: {
          name: 'AI / ML',
          description: 'Data preparation and predictive models.',
        },
        gamesIot: {
          name: 'Games & IoT',
          description: 'Interactive experiences and connected hardware.',
        },
      },
    },
    projects: {
      eyebrow: '03 — Selected work',
      title: 'Projects, built end to end.',
      intro:
        'Four projects across web, microservices, AI and games. Filter by category, then open any card for the full story.',
      filters: {
        all: 'All',
        web: 'Web',
        backend: 'Backend / Microservices',
        ai: 'AI / ML',
        games: 'Games',
      },
      results: (count) =>
        count === 1 ? 'Showing 1 project' : `Showing ${count} projects`,
      empty: 'No projects in this category yet.',
      github: 'GitHub',
      demo: 'Live demo',
      details: 'View details',
      illustrationNote: 'Illustration · screenshot coming soon',
      illustrationAlt: (title) =>
        `Preview illustration for ${title}. A project screenshot is coming soon.`,
      repoAria: (title) => `${title} on GitHub (opens in a new tab)`,
      demoAria: (title) => `${title} live demo (opens in a new tab)`,
      detailsAria: (title) => `View details for ${title}`,
      modal: {
        overview: 'Overview',
        highlights: 'Highlights',
        stack: 'Tech stack',
        links: 'Project links',
        linksSoon: 'Repository and demo links are coming soon.',
      },
    },
    journey: {
      eyebrow: '04 — Journey',
      title: 'Education, clubs, and what comes next.',
      intro:
        'Where I study, the communities I learn with, and the internship I’m aiming for.',
      types: {
        goal: 'What’s next',
        education: 'Education',
        club: 'Club',
      },
      timelineAria: 'Education and experience timeline',
    },
    contact: {
      eyebrow: '05 — Contact',
      title: 'Let’s talk about what we can build.',
      intro:
        'I’m looking for a 2027 end-of-studies internship (PFE) in web or software development. The best way to reach me is by email — or find me on LinkedIn and GitHub.',
      sendEmail: 'Send an email',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      copyAria: 'Copy email address choueib217@gmail.com',
      sideText: 'Prefer social platforms? You’ll find me here.',
      sideLabel: 'Elsewhere',
      linkedinAria: 'Choueib Ben Fraj on LinkedIn (opens in a new tab)',
      githubAria: 'BFChoueib on GitHub (opens in a new tab)',
    },
    footer: {
      tagline:
        'Software engineering student from Ksar Hellal, Monastir — building web and software projects, and open to a 2027 PFE internship.',
      explore: 'Explore',
      currently: 'Currently',
      currentlyText: 'Looking for a 2027 end-of-studies internship (PFE) in web or software development.',
      basedIn: 'Ksar Hellal, Monastir, Tunisia',
      rights: 'All rights reserved.',
      built: 'Built with React & Vite.',
      linkedinAria: 'Choueib Ben Fraj on LinkedIn (opens in a new tab)',
      githubAria: 'GitHub profile: BFChoueib (opens in a new tab)',
      emailAria: 'Send an email to choueib217@gmail.com',
    },
  },

  fr: {
    meta: {
      title: 'Choueib Ben Fraj — Étudiant en génie logiciel',
      description:
        'Portfolio de Choueib Ben Fraj, étudiant en génie logiciel et systèmes d’information à la Faculté des Sciences de Monastir, en Tunisie. Projets web et logiciels en Java, Spring Boot, React et Python — à la recherche d’un stage PFE en 2027.',
    },
    a11y: {
      skipToContent: 'Aller au contenu principal',
      home: 'Choueib Ben Fraj — revenir en haut',
      mainNav: 'Navigation principale',
      mobileNav: 'Navigation mobile',
      footerNav: 'Navigation de pied de page',
      language: 'Choisir une langue',
      themeToLight: 'Passer au thème clair',
      themeToDark: 'Passer au thème sombre',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      backToTop: 'Retour en haut',
      filterGroup: 'Filtrer les projets par catégorie',
      closeProject: 'Fermer les détails du projet',
    },
    nav: {
      about: 'À propos',
      skills: 'Compétences',
      projects: 'Projets',
      journey: 'Parcours',
      contact: 'Contact',
    },
    hero: {
      availability: 'Disponible pour un stage PFE en 2027',
      role: 'Étudiant en génie logiciel',
      pitch: 'Je conçois des applications web et logicielles avec Java, Spring Boot, React et Python — et je recherche un stage de fin d’études (PFE) pour 2027.',
      viewProjects: 'Voir mes projets',
      downloadCv: 'Télécharger le CV',
      contact: 'Contact',
      basedIn: 'Basé à',
      location: 'Ksar Hellal, Monastir · Tunisie',
      lookingFor: 'Je recherche',
      seeking: 'PFE 2027 · Développement web / logiciel',
      codeFile: 'profil.js',
      codeComment: '// apprendre en construisant',
      codeDegree: 'Licence en génie logiciel et systèmes d’information',
      codeSchool: 'Faculté des Sciences de Monastir',
      codeLocation: 'Ksar Hellal, Monastir, Tunisie',
      codeSeeking: 'Stage PFE · 2027',
      stackLabel: 'Stack principale',
    },
    about: {
      eyebrow: '01 — À propos',
      title: 'De l’idée au logiciel qui fonctionne.',
      paragraphs: [
        'Je m’appelle Choueib Ben Fraj et je suis étudiant en Licence en génie logiciel et systèmes d’information à la Faculté des Sciences de Monastir, en Tunisie. Je vis à Ksar Hellal, dans le gouvernorat de Monastir, et je recherche un stage de fin d’études (PFE) pour 2027, idéalement en développement web ou logiciel.',
        'Mes projets se situent à la rencontre du back-end, des interfaces et de la donnée : d’une plateforme de facturation en Spring Boot et React à des salles d’étude en temps réel, des expérimentations de machine learning et une bibliothèque de jeux en console. J’apprends avant tout en construisant, en testant et en améliorant de vrais projets.',
        'En dehors du code, je fais partie d’un club de développement de jeux et je m’intéresse aux arts, à la littérature et aux jeux vidéo.',
      ],
      factsAria: 'Informations clés sur Choueib',
      status: 'Disponible pour un stage PFE en 2027',
      basedIn: 'Basé à',
      languages: 'Langues',
      languageList: [
        { name: 'Arabe', level: 'Langue maternelle' },
        { name: 'Français', level: 'Intermédiaire' },
        { name: 'Anglais', level: 'Intermédiaire' },
      ],
      softSkills: 'Savoir-être',
      softSkillsList: [
        'Travail d’équipe',
        'Sens des responsabilités',
        'Créativité',
        'Adaptabilité',
      ],
      interests: 'Centres d’intérêt',
      interestsList: ['Jeux vidéo', 'Arts', 'Littérature'],
    },
    skills: {
      eyebrow: '02 — Compétences',
      title: 'Une boîte à outils pour construire de A à Z.',
      intro:
        'Des services back-end et des bases de données aux interfaces, aux jeux et aux objets connectés : voici les technologies avec lesquelles je travaille.',
      groups: {
        backend: {
          name: 'Back-end',
          description: 'Logique applicative, API et services.',
        },
        frontend: {
          name: 'Front-end',
          description: 'Des interfaces claires et responsives sur tous les écrans.',
        },
        databases: {
          name: 'Bases de données',
          description: 'Modélisation relationnelle et documentaire.',
        },
        devops: {
          name: 'DevOps',
          description: 'Conteneurisation et gestion de versions.',
        },
        aiml: {
          name: 'IA / ML',
          description: 'Préparation des données et modèles prédictifs.',
        },
        gamesIot: {
          name: 'Jeux & IoT',
          description: 'Expériences interactives et objets connectés.',
        },
      },
    },
    projects: {
      eyebrow: '03 — Projets sélectionnés',
      title: 'Des projets construits de A à Z.',
      intro:
        'Quatre projets entre web, microservices, IA et jeux vidéo. Filtrez par catégorie, puis ouvrez une carte pour découvrir tous les détails.',
      filters: {
        all: 'Tous',
        web: 'Web',
        backend: 'Back-end / Microservices',
        ai: 'IA / ML',
        games: 'Jeux',
      },
      results: (count) =>
        count === 1 ? '1 projet affiché' : `${count} projets affichés`,
      empty: 'Aucun projet dans cette catégorie pour le moment.',
      github: 'GitHub',
      demo: 'Démo en direct',
      details: 'Voir les détails',
      illustrationNote: 'Illustration · capture à venir',
      illustrationAlt: (title) =>
        `Illustration d’aperçu pour ${title}. Une capture du projet sera bientôt disponible.`,
      repoAria: (title) => `${title} sur GitHub (s’ouvre dans un nouvel onglet)`,
      demoAria: (title) =>
        `Démo en direct de ${title} (s’ouvre dans un nouvel onglet)`,
      detailsAria: (title) => `Voir les détails de ${title}`,
      modal: {
        overview: 'Présentation',
        highlights: 'Points clés',
        stack: 'Stack technique',
        links: 'Liens du projet',
        linksSoon: 'Les liens vers le dépôt et la démo arriveront bientôt.',
      },
    },
    journey: {
      eyebrow: '04 — Parcours',
      title: 'Formation, clubs et prochaines étapes.',
      intro:
        'Là où j’étudie, les communautés avec lesquelles j’apprends et le stage que je vise.',
      types: {
        goal: 'Prochaine étape',
        education: 'Formation',
        club: 'Club',
      },
      timelineAria: 'Parcours de formation et d’expérience',
    },
    contact: {
      eyebrow: '05 — Contact',
      title: 'Parlons de ce que nous pouvons construire.',
      intro:
        'Je recherche un stage de fin d’études (PFE) pour 2027 en développement web ou logiciel. Le plus simple pour me joindre est de m’écrire par e-mail — vous pouvez aussi me retrouver sur LinkedIn et GitHub.',
      sendEmail: 'Envoyer un e-mail',
      copyEmail: 'Copier l’adresse',
      copied: 'Adresse copiée',
      copyAria: 'Copier l’adresse e-mail choueib217@gmail.com',
      sideText: 'Vous préférez les réseaux ? Retrouvez-moi ici.',
      sideLabel: 'Ailleurs',
      linkedinAria: 'Choueib Ben Fraj sur LinkedIn (s’ouvre dans un nouvel onglet)',
      githubAria: 'BFChoueib sur GitHub (s’ouvre dans un nouvel onglet)',
    },
    footer: {
      tagline:
        'Étudiant en génie logiciel à Ksar Hellal, Monastir — je construis des projets web et logiciels et je recherche un stage PFE pour 2027.',
      explore: 'Explorer',
      currently: 'En ce moment',
      currentlyText: 'À la recherche d’un stage de fin d’études (PFE) pour 2027 en développement web ou logiciel.',
      basedIn: 'Ksar Hellal, Monastir, Tunisie',
      rights: 'Tous droits réservés.',
      built: 'Réalisé avec React et Vite.',
      linkedinAria: 'Choueib Ben Fraj sur LinkedIn (s’ouvre dans un nouvel onglet)',
      githubAria: 'Profil GitHub : BFChoueib (s’ouvre dans un nouvel onglet)',
      emailAria: 'Envoyer un e-mail à choueib217@gmail.com',
    },
  },
};
