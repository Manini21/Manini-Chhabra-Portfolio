/* ============================================================
   data.js — All project case data & configuration
   ============================================================ */

const CASES = [
  {
    num:        'CASE — 01',
    title:      'Ame no Melody',
    status:     'solved',
    statusText: '● Solved',
    intro:      'A weather web app reimagined through Japanese anime aesthetics — where cold meteorological data becomes an immersive emotional experience. Rain feels like rain. Sunshine feels like hope.',
    problem:    'Standard weather apps present data efficiently but create zero emotional resonance. Users check the weather and immediately forget it. The experience is clinical, forgettable, and aesthetically dead.',
    approach:   'Pair real-time weather API data with a dynamic anime art system. Each weather condition — rain, fog, clear skies, storms — triggers a distinct visual theme, color palette shift, and ambient UI mood. Emotion drives retention.',
    tags:       ['HTML5', 'CSS3', 'Vanilla JavaScript', 'OpenWeatherMap API', 'Responsive Design', 'CSS Animations'],
    github:     'https://github.com/Manini21/Ame-no-Melody',   
    live:       'https://ame-no-melody.vercel.app/'  
  },
  {
    num:        'CASE — 02',
    title:      'Collaborative Real Time Whiteboard',
    status:     'solved',
    statusText: '● Solved',
    intro:      'It’s a whiteboard. But not as you know it. A real-time collaborative canvas where teams can brainstorm, diagram, and ideate together — no matter where they are. The next best thing to being in the same room.',
    problem:    'Remote teams struggle to replicate the spontaneity and interactivity of in-person whiteboarding. Existing tools are clunky, laggy, and fail to capture the fluidity of real-time collaboration.',
    approach:   'A Node.js backend with Socket.io enables real-time synchronization of drawing data across clients. The frontend uses React for a responsive UI and Canvas API for smooth drawing. JWT authentication secures sessions. The result: a seamless, interactive whiteboard experience.',
    tags:       ['Express.js', 'React', 'Node.js', 'Socket.io'],
    github:     'https://github.com/Manini21/Collaborative_Real-Time_Whiteboard', 
    live:       'https://collaborative-real-time-whiteboard-eight.vercel.app/'
  },
  {
    num:        'CASE — 03',
    title:      'Planner',
    status:     'solved',
    statusText: '● Solved',
    intro:      'Provides a simple, efficient, and free way to manage your daily tasks, notes, and schedules in one place.',
    problem:    'Most task management tools are either too complex, too expensive, or too basic. Users need a simple, intuitive planner that helps them organize their day without overwhelming them with features or costs.',
    approach:   'A minimalist web app built with JavaScript, HTML, and CSS. It features a clean interface for creating tasks, notes, and schedules. Data is stored locally in the browser for quick access and privacy. The app focuses on core functionality without unnecessary bells and whistles.',
    tags:       ['CSS3', 'React', 'React Router', 'Local Storage', 'Responsive Design'],
    github:     'https://github.com/Manini21/My-Planner',  
    live:       'https://my-planner-blond.vercel.app/'
  },
  {
    num:        'CASE — 04',
    title:      'Cloud Anomaly Detection',
    status:     'investigating',
    statusText: '◐ In Progress',
    intro:      'A cloud infrastructure monitoring tool that uses machine learning to detect anomalies in real-time. It identifies unusual patterns in server performance, network traffic, and application behavior to proactively alert teams of potential issues before they escalate.',
    problem:    'Traditional monitoring tools rely on static thresholds and manual configuration, which can lead to missed anomalies or false positives. As cloud environments grow in complexity, there’s a need for intelligent systems that can adapt and learn from data patterns.',
    approach:   'Implement a machine learning model trained on historical cloud performance data to identify normal behavior. Integrate this model into a monitoring system that continuously analyzes real-time data streams. Use AWS services for data collection and processing, and set up alerting mechanisms for detected anomalies.',
    tags:       ['AWS EC2', 'Machine Learning', 'Data Analysis', 'Real-time Monitoring'],
    github:     'https://github.com/Manini21/Cloud-Anomaly-Detection',  
    live:       null
  }
];

/* ── TYPING WORDS ── */
const TYPING_WORDS = [
  'Analyzing…',
  'Deducing…',
  'Solving…',
  'Optimizing…',
  'Compiling…'
];
