/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROJECTS — the single source of truth for the Projects section.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  To add a project, copy one object below and edit it. Nothing else is needed.
 *
 *  Fields
 *  - id          unique slug (used for React keys and detail state)
 *  - title       { en, fr }  project name
 *  - summary     { en, fr }  short description shown on the card
 *  - description { en, fr }  longer overview shown in the detail view
 *  - highlights  [{ en, fr }] key points shown in the detail view
 *  - tech        string[]     badges shown on the card and in the detail view
 *  - categories  string[]     any of: 'web' | 'backend' | 'ai' | 'games'
 *                             (add 'iot' here and in projectFilters + translations
 *                             when an IoT project is published)
 *  - links       { github, demo } — use a real https:// URL, or null / '[ADD …]'
 *                Buttons are hidden automatically when a value is not a URL.
 *  - image       '/projects/file.webp' inside /public, or '[ADD SCREENSHOT …]'
 *                When no real image exists, a generated illustration is shown.
 *  - imageAlt    { en, fr }  describe the real screenshot when you add one
 *  - imageFit    'cover' (default) | 'contain'
 *  - visual      illustration key ('invoices' | 'library' | 'chart')
 *  - status      { en, fr } | null  optional pill (e.g. "In progress")
 *
 *  Search for "[ADD" to find everything that is still waiting for content.
 */

export const projects = [
  {
    id: 'facturestock',
    title: { en: 'FactureStock', fr: 'FactureStock' },
    summary: {
      en: 'Invoicing and stock management, built first as a Spring Boot + React app and later rebuilt as a microservices system.',
      fr: "Facturation et gestion de stock, d?abord développée avec Spring Boot et React, puis repensée en microservices.",
    },
    description: {
      en: 'FactureStock is an invoicing and stock management application. The first version paired a Spring Boot API with a React (Vite) front end, PostgreSQL persistence, JWT authentication and PDF invoice downloads. It then evolved into FactureStock SOA: invoice-service (REST), stock-service (gRPC) and tax-service (SOAP) sit behind an API Gateway with JWT and Resilience4j. The whole system runs with a single "docker compose up".',
      fr: "FactureStock est une application de facturation et de gestion de stock. La première version associait une API Spring Boot à une interface React (Vite), une base PostgreSQL, une authentification JWT et le téléchargement des factures en PDF. Le projet a ensuite évolué vers FactureStock SOA : invoice-service (REST), stock-service (gRPC) et tax-service (SOAP) passent par une API Gateway sécurisée par JWT, avec Resilience4j. L?ensemble se lance avec une seule commande « docker compose up ».",
    },
    highlights: [
      {
        en: 'First version: Spring Boot, React (Vite), PostgreSQL, JWT authentication and PDF invoices.',
        fr: 'Première version : Spring Boot, React (Vite), PostgreSQL, authentification JWT et factures en PDF.',
      },
      {
        en: 'FactureStock SOA: invoice-service (REST), stock-service (gRPC) and tax-service (SOAP).',
        fr: 'FactureStock SOA : invoice-service (REST), stock-service (gRPC) et tax-service (SOAP).',
      },
      {
        en: 'API Gateway with JWT and Resilience4j.',
        fr: 'API Gateway avec JWT et Resilience4j.',
      },
      {
        en: 'The full system starts with docker compose up.',
        fr: 'Tout le système démarre avec la commande docker compose up.',
      },
    ],
    tech: [
      'Spring Boot',
      'React (Vite)',
      'PostgreSQL',
      'JWT',
      'REST',
      'gRPC',
      'SOAP',
      'Resilience4j',
      'Docker Compose',
    ],
    categories: ['web', 'backend'],
    links: {
      github: 'https://github.com/BFChoueib/facturestock-soa',
      demo: '[ADD LIVE DEMO LINK]',
    },
    image: '[ADD SCREENSHOT — FactureStock dashboard, 1600×1000]',
    imageAlt: {
      en: 'FactureStock dashboard',
      fr: 'Tableau de bord FactureStock',
    },
    visual: 'invoices',
    status: null,
  },
  {
    id: 'studyrooms',
    title: { en: 'StudyRooms', fr: 'StudyRooms' },
    summary: {
      en: 'Real-time study rooms for students: rooms by subject, live chat, presence, file sharing and private messages.',
      fr: "Des salons d?étude en temps réel pour les étudiants : salles par matière, chat en direct, présence, partage de fichiers et messages privés.",
    },
    description: {
      en: 'StudyRooms is a real-time chat and study rooms app for students. Users join rooms organised by subject, follow online presence and typing indicators, share files, send private messages and browse paginated message history. The stack combines Spring Boot 3.3, PostgreSQL 16, WebSocket STOMP and React, packaged with Docker Compose. JWT is checked on WebSocket connect, and the project includes 18 tests built with JUnit, Mockito and Testcontainers.',
      fr: "StudyRooms est une application de chat et de salles d?étude en temps réel pour les étudiants. On y rejoint des salles organisées par matière, on suit la présence en ligne et l?indicateur de saisie, on partage des fichiers, on envoie des messages privés et on consulte l?historique paginé. Le projet repose sur Spring Boot 3.3, PostgreSQL 16, WebSocket STOMP et React, le tout empaqueté avec Docker Compose. Le JWT est vérifié à la connexion WebSocket, et le projet comprend 18 tests réalisés avec JUnit, Mockito et Testcontainers.",
    },
    highlights: [
      {
        en: 'Rooms by subject with online presence, typing indicator and file sharing.',
        fr: 'Salles par matière avec présence en ligne, indicateur de saisie et partage de fichiers.',
      },
      {
        en: 'Private messages and paginated message history.',
        fr: 'Messages privés et historique de messages paginé.',
      },
      {
        en: 'JWT checked on WebSocket connect.',
        fr: 'JWT vérifié à la connexion WebSocket.',
      },
      {
        en: '18 tests with JUnit, Mockito and Testcontainers; everything runs with Docker Compose.',
        fr: '18 tests avec JUnit, Mockito et Testcontainers ; le tout fonctionne avec Docker Compose.',
      },
    ],
    tech: [
      'Spring Boot 3.3',
      'PostgreSQL 16',
      'WebSocket STOMP',
      'React',
      'Docker Compose',
      'JWT',
      'JUnit',
      'Mockito',
      'Testcontainers',
    ],
    categories: ['web'],
    links: {
      github: 'https://github.com/BFChoueib/studyrooms',
      demo: '[ADD LIVE DEMO LINK]',
    },
    // Real screenshot taken from the public StudyRooms repository.
    image: '/projects/studyrooms-chat.jpg',
    imageAlt: {
      en: 'StudyRooms chat interface showing a Machine Learning room, messages, a shared file and the online users list.',
      fr: "Interface de chat StudyRooms : salon Machine Learning, messages, fichier partagé et liste des utilisateurs en ligne.",
    },
    imageFit: 'cover',
    visual: 'chat',
    status: null,
  },
  {
    id: 'house-price-prediction',
    title: {
      en: 'House Price Prediction',
      fr: 'Prédiction des prix des maisons',
    },
    summary: {
      en: 'KNN vs Random Forest on California Housing — Random Forest won with R² 0.82 and an MAE of about $31,628.',
      fr: "KNN face à Random Forest sur California Housing : Random Forest l?emporte avec un R² de 0,82 et une MAE d?environ 31 628 $.",
    },
    description: {
      en: 'A machine learning project comparing KNN (k = 5) and Random Forest (100 trees) on the California Housing dataset (20,640 rows), using scikit-learn and pandas. Random Forest came out on top with R² 0.82 and an MAE of about $31,628. The notebook, report and defense guide are published on GitHub Pages.',
      fr: "Un projet de machine learning comparant KNN (k = 5) et Random Forest (100 arbres) sur le jeu de données California Housing (20 640 lignes), avec scikit-learn et pandas. Random Forest arrive en tête avec un R² de 0,82 et une MAE d?environ 31 628 $. Le notebook, le rapport et le guide de soutenance sont publiés sur GitHub Pages.",
    },
    highlights: [
      {
        en: 'California Housing dataset with 20,640 rows.',
        fr: 'Jeu de données California Housing : 20 640 lignes.',
      },
      {
        en: 'KNN (k = 5) compared with Random Forest (100 trees).',
        fr: 'KNN (k = 5) comparé à Random Forest (100 arbres).',
      },
      {
        en: 'Best model: Random Forest — R² 0.82, MAE about $31,628.',
        fr: 'Meilleur modèle : Random Forest — R² 0,82, MAE d’environ 31 628 $.',
      },
      {
        en: 'Notebook, report and defense guide on GitHub Pages.',
        fr: 'Notebook, rapport et guide de soutenance sur GitHub Pages.',
      },
    ],
    tech: ['Python', 'scikit-learn', 'pandas', 'KNN', 'Random Forest', 'Jupyter Notebook'],
    categories: ['ai'],
    links: {
      github: 'https://github.com/BFChoueib/projet-ml-prix-maisons',
      // The GitHub Pages URL for this report returned 404 when this site was built.
      // Add it back once the page is live:
      demo: '[ADD LIVE DEMO LINK — GitHub Pages report]',
    },
    // Real figure taken from the public project repository.
    image: '/projects/house-price-importance.png',
    imageAlt: {
      en: 'Bar chart showing the ten most important features of the Random Forest model.',
      fr: 'Graphique en barres des dix variables les plus importantes du modèle Random Forest.',
    },
    imageFit: 'contain',
    visual: 'chart',
    status: null,
  },
  {
    id: 'game-library-management',
    title: {
      en: 'Game Library Management',
      fr: 'Gestion de bibliothèque de jeux',
    },
    summary: {
      en: 'A console game library inspired by Steam, built in Java 17 with OOP, SQLite and JDBC.',
      fr: 'Une bibliothèque de jeux en console inspirée de Steam, développée en Java 17 avec de la POO, SQLite et JDBC.',
    },
    description: {
      en: 'Game Library Management is a console application inspired by Steam. Built with Java 17 and object-oriented design, it stores data in SQLite through JDBC and separates user and admin roles. The project includes UML diagrams and is tracked with Git.',
      fr: "Game Library Management est une application console inspirée de Steam. Développée en Java 17 selon une approche orientée objet, elle stocke ses données dans SQLite via JDBC et distingue les rôles utilisateur et administrateur. Le projet comprend des diagrammes UML et est suivi avec Git.",
    },
    highlights: [
      {
        en: 'Java 17 with object-oriented design.',
        fr: 'Java 17 avec une conception orientée objet.',
      },
      {
        en: 'SQLite database accessed through JDBC.',
        fr: 'Base SQLite manipulée via JDBC.',
      },
      {
        en: 'Separate user and admin roles.',
        fr: 'Rôles utilisateur et administrateur distincts.',
      },
      {
        en: 'UML diagrams and Git version control.',
        fr: 'Diagrammes UML et suivi de versions avec Git.',
      },
    ],
    tech: ['Java 17', 'OOP', 'SQLite', 'JDBC', 'UML', 'Git'],
    categories: ['games', 'backend'],
    links: {
      github: 'https://github.com/BFChoueib/game-library-management',
      demo: null,
    },
    image: '[ADD SCREENSHOT — Game Library console, 1600×1000]',
    imageAlt: {
      en: 'Game Library Management console interface',
      fr: "Interface console de Game Library Management",
    },
    visual: 'library',
    status: null,
  },
];

/** Category filters, in display order. Labels live in translations.js. */
export const projectFilters = ['all', 'web', 'backend', 'ai', 'games'];
