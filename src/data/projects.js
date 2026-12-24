/**
 * Project Portfolio Data
 * Note: Add `githubUrl` ONLY when the exact repository URL is verified.
 * When `githubUrl` is null/empty, the UI automatically hides the GitHub button
 * to avoid linking to unverified repositories.
 */
export const projectsData = [
  {
    id: 'connecthub',
    name: 'ConnectHub',
    category: 'Full Stack Social Media Application',
    shortDescription:
      'A social media platform where users can register, log in, manage profiles, create posts, like, comment, follow/unfollow, and search for users.',
    description:
      'ConnectHub is a full-stack social media platform built for seamless community interaction. Users can create accounts, customize their profiles, share posts with cloud media support, engage via likes and comments, follow or unfollow other profiles, and discover people through user search.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Cloudinary',
      'JWT',
    ],
    features: [
      'User registration, login and JWT-based authentication',
      'Profile management and viewing',
      'Post creation with Cloudinary-based media uploads',
      'Like and comment interactions on posts',
      'Follow and unfollow users',
      'User search functionality',
    ],
    liveUrl: 'https://connecthub-network.vercel.app/',
    githubUrl: null,
    previewType: 'connecthub',
    accentFrom: '#61269B',
    accentTo: '#9F67E0',
    tag: 'Social Platform',
  },
  {
    id: 'pashmi',
    name: 'Pashmi',
    category: 'Fashion E-commerce Application',
    shortDescription:
      'A full-stack fashion e-commerce application with customer and admin functionality, authentication, product, cart and order management.',
    description:
      'Pashmi is a full-stack fashion e-commerce web application designed with both customer shopping flows and admin management capabilities. It brings together user authentication, product catalog management, shopping cart functionality, and order handling backed by MongoDB.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Customer and admin functionality',
      'User authentication system',
      'Product browsing and management',
      'Shopping cart functionality',
      'Order management workflows',
      'Backend API integration with MongoDB',
    ],
    liveUrl: 'https://pashmi-fashion.vercel.app/',
    githubUrl: null,
    previewType: 'pashmi',
    accentFrom: '#7E22CE',
    accentTo: '#C084FC',
    tag: 'E-Commerce',
  },
  {
    id: 'task-management',
    name: 'Task Management',
    category: 'Task Management Application',
    shortDescription:
      'A task management application featuring a React frontend, Node.js backend APIs, and MongoDB database integration.',
    description:
      'A clean full-stack task management application focused on organizing everyday work efficiently. Built with a responsive React frontend connected to RESTful Node.js and Express.js backend APIs with persistent MongoDB storage.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Responsive React.js user interface',
      'Node.js and Express.js backend APIs',
      'MongoDB integration for persistent task storage',
      'Structured CRUD workflow for tasks',
    ],
    liveUrl: 'https://task-management-rho-three-42.vercel.app/',
    githubUrl: null,
    previewType: 'task',
    accentFrom: '#4B187E',
    accentTo: '#7C3AED',
    tag: 'Productivity',
  },
  {
    id: 'teamsync',
    name: 'TeamSync',
    category: 'Team Communication Application',
    shortDescription:
      'A team communication project designed to support online collaboration and real-time communication workflows.',
    description:
      'TeamSync is a team communication web application crafted to help people collaborate and stay connected. Built with React.js on the frontend and Node.js and Express.js on the backend, incorporating WebRTC-related technologies where implemented.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'WebRTC'],
    features: [
      'Interface designed for team collaboration and communication',
      'React.js frontend with Node.js and Express.js backend',
      'WebRTC-related communication capabilities where implemented',
      'Responsive layout suited for desktop and mobile devices',
    ],
    liveUrl: 'https://teamsync-communication.vercel.app/',
    githubUrl: null,
    previewType: 'teamsync',
    accentFrom: '#5B21B6',
    accentTo: '#8B5CF6',
    tag: 'Communication',
  },
  {
    id: 'swarajya-game',
    name: 'Swarajya Game',
    category: 'Interactive Multilingual Game',
    shortDescription:
      'An interactive browser game supporting Hindi, English, and Gujarati language selection with an engaging user interface.',
    description:
      'Swarajya Game is an interactive multilingual web game built with React.js, JavaScript and CSS. Players can seamlessly switch between Hindi, English and Gujarati language options while enjoying an engaging, accessible interface.',
    technologies: ['React.js', 'JavaScript', 'CSS'],
    features: [
      'Language selection supporting Hindi, English and Gujarati',
      'Interactive gameplay interface built in React.js',
      'Clean custom CSS styling and visual feedback',
      'Responsive design across phones, tablets and desktops',
    ],
    liveUrl: 'https://swarajya-game-rust.vercel.app/',
    githubUrl: null,
    previewType: 'swarajya',
    accentFrom: '#6D28D9',
    accentTo: '#A855F7',
    tag: 'Multilingual Game',
  },
];
