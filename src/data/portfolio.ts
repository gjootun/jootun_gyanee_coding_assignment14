// All the text on the site lives here, so it can be updated without touching the pages.

export const profile = {
  name: 'Gyanee Jootun',
  title: 'Full Stack Web Developer',
  location: 'Winnipeg, MB',
  email: 'jootungyanee@gmail.com',
  github: 'https://github.com/gjootun',
  linkedin: 'https://linkedin.com/in/gyanee-jootun',
  about:
    "I'm Gyanee, a Full Stack Web Developer based in Winnipeg. I'm finishing my coursework at RRC Polytech in December 2026 and seeking a co-op placement starting January 2027. I build web applications with PHP and MySQL, React and TypeScript, and Ruby on Rails, and I work with Python for Flask apps and data dashboards. I use Docker, Storybook, automated tests and GitHub Actions to keep my code reliable, and I enjoy creative coding with p5.js.",
  languages: 'English and French (DELF B2)',
};

export interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
  tech: string[];
  demo?: string; // page that runs the project, if there is one
}

export const projects: Project[] = [
  {
    title: 'TrekReady',
    description:
      'A travel destination content management system with session-based authentication and login-protected admin pages.',
    image: '/images/treakready.png',
    link: 'https://github.com/gjootun/trekready',
    tech: ['PHP', 'MySQL', 'PDO'],
  },
  {
    title: 'PHP Blog Platform',
    description:
      'A blog with full create, read, update and delete features, using prepared statements and protected admin actions.',
    image: '/images/php.png',
    link: 'https://github.com/gjootun/php-blog-platform',
    tech: ['PHP', 'MySQL', 'PDO'],
  },
  {
    title: 'Winnipeg Rec Finder',
    description:
      'A search tool for City of Winnipeg recreation complexes, with filtering, sorting and result limits.',
    image: '/images/recfinder.png',
    link: 'https://github.com/gjootun/winnipeg-rec-finder',
    tech: ['JavaScript', 'AJAX', 'REST API'],
  },
  {
    title: 'Winnipeg Rec Finder (React)',
    description: 'The Rec Finder rebuilt as a React application with TypeScript.',
    image: '/images/recfinder.png',
    link: 'https://github.com/gjootun/winnipeg-rec-finder-react',
    tech: ['React', 'TypeScript', 'REST API'],
  },
  {
    title: 'Higher/Lower Guessing Game',
    description:
      'A number guessing game that keeps its state in PHP sessions and saves a top three high score board.',
    image: '/images/guess.svg',
    link: 'https://github.com/gjootun/higher-lower-game',
    tech: ['PHP', 'JSON'],
  },
  {
    title: 'UI Garden Component Library',
    description:
      'The reusable, tested components this portfolio is built with, documented in Storybook.',
    image: '/images/uigarden.png',
    link: 'https://github.com/gjootun',
    tech: ['React', 'TypeScript', 'Styled Components', 'Storybook', 'Docker'],
  },
  {
    title: 'Bison Bites Jerky & Pantry',
    description:
      'An e-commerce course project built with Rails for a fictional Manitoba snack and pantry shop.',
    image: '/images/bisonbite.png',
    link: 'https://github.com/gjootun/simple_store',
    tech: ['Ruby', 'Ruby on Rails'],
  },
  {
    title: 'Pokédex Team Builder',
    description:
      'A data-driven Rails course project for building Pokémon teams, using data from PokeAPI and Faker.',
    image: '/images/pokedex.png',
    link: 'https://github.com/gjootun/pokedex_app',
    tech: ['Ruby', 'Ruby on Rails', 'REST API'],
  },
  {
    title: 'Python Web Apps',
    description:
      'A Flask app that creates QR codes and converts images, and a Dash dashboard charting the City of Winnipeg population forecast.',
    image: '/images/webapp.png',
    link: 'https://github.com/gjootun',
    tech: ['Python', 'Flask', 'Dash', 'pandas'],
  },
];

// Personal p5.js sketches, shown separately from the course projects
export const sketches: Project[] = [
  {
    title: 'Glowing Dodo',
    description:
      'A dodo made of glowing particles in Mauritius flag colours. Move the mouse to scatter it, or click for a burst.',
    image: '/images/dodo.jpg',
    link: 'https://github.com/gjootun/creative-coding/tree/main/Glowing%20Dodo',
    demo: '/sketches/dodo.html',
    tech: ['JavaScript', 'p5.js', 'Canvas'],
  },
  {
    title: 'Northern Lights',
    description:
      'An animated sled ride under the aurora, with wolves, polar bears, a cabin and falling snow.',
    image: '/images/northern-lights.jpg',
    link: 'https://github.com/gjootun/creative-coding/tree/main/Northern%20Lights',
    demo: '/sketches/northern-lights.html',
    tech: ['JavaScript', 'p5.js', 'Canvas'],
  },
];

export const skills = [
  {
    area: 'Front end',
    description: 'Responsive interfaces and reusable components.',
    languages: 'JavaScript, TypeScript, React, HTML5, CSS3, Styled Components',
    tools: 'Storybook, Jest, React Testing Library',
  },
  {
    area: 'Back end',
    description: 'Server-side applications and REST APIs.',
    languages: 'PHP, Node.js, Express, Ruby on Rails, Python, Flask',
    tools: 'XAMPP, PDO',
  },
  {
    area: 'Databases',
    description: 'Relational schema design and querying.',
    languages: 'SQL, MySQL, PostgreSQL, SQLite',
    tools: 'PDO',
  },
  {
    area: 'Workflow',
    description: 'Version control, automated checks, planning and design.',
    languages: 'Agile/Kanban, UML',
    tools: 'Git, GitHub Actions, Docker, ESLint, Prettier, Husky, VS Code, draw.io, WSL',
  },
  {
    area: 'Python and data',
    description: 'Scripts, web apps and data dashboards.',
    languages: 'Python',
    tools: 'Flask, Dash, pandas, Plotly, Pillow, Jupyter',
  },
];

export interface Resource {
  title: string;
  icon: string;
  summary: string;
  link: string;
  category: 'Reference' | 'Tool';
}

export const resources: Resource[] = [
  {
    title: 'MDN Web Docs',
    icon: '/images/icon-mdn.svg',
    summary: 'Reference for HTML, CSS and JavaScript.',
    link: 'https://developer.mozilla.org',
    category: 'Reference',
  },
  {
    title: 'React Documentation',
    icon: '/images/icon-react.svg',
    summary: 'Official guides for components and hooks.',
    link: 'https://react.dev',
    category: 'Reference',
  },
  {
    title: 'PHP Manual',
    icon: '/images/icon-php.svg',
    summary: 'Official reference for PHP functions, including PDO.',
    link: 'https://www.php.net/manual/en/',
    category: 'Reference',
  },
  {
    title: 'freeCodeCamp',
    icon: '/images/icon-fcc.svg',
    summary: 'Free lessons and articles on web development.',
    link: 'https://www.freecodecamp.org',
    category: 'Reference',
  },
  {
    title: 'Docker Documentation',
    icon: '/images/icon-docker.svg',
    summary: 'How to write Dockerfiles and run containers.',
    link: 'https://docs.docker.com',
    category: 'Tool',
  },
  {
    title: 'Storybook',
    icon: '/images/icon-storybook.svg',
    summary: 'Build and document components in isolation.',
    link: 'https://storybook.js.org',
    category: 'Tool',
  },
];

// Developer setup: edit these rows to match your own computer
export const setup = {
  vscode: [
    ['Editor', 'Visual Studio Code'],
    ['Extensions', 'ESLint, Prettier, Docker'],
    ['Format on save', 'On, using Prettier'],
    ['Theme', 'Dark Modern'],
  ],
  terminal: [
    ['Terminal', 'VS Code integrated terminal'],
    ['Environment', 'WSL'],
    ['Version control', 'Git and GitHub'],
  ],
  font: { name: 'Consolas', sample: 'const greeting = "Bonjour, Winnipeg!"; // 0O 1lI' },
};
