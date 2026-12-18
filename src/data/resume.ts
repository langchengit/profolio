import type {
  PersonalInfo,
  EducationEntry,
  ExperienceEntry,
  ProjectEntry,
  SkillCategory,
  AwardCategory,
  ContactInfo,
} from '../types/resume';
import lineFollowingThumbnail from '../assets/front.jpg';
import taskManagerThumnail from '../assets/task-manager-report.png';
import vshacksLogo from '../assets/logos/vshacks.svg';
import waterlooRocketryLogo from '../assets/logos/waterloo-rocketry.png';
import waterlooRocketryLogoWhite from '../assets/logos/waterloo-rocketry-white.png';
import learningBuddiesLogo from '../assets/logos/learning-buddies.png';
import uwaterlooLogo from '../assets/logos/uwaterloo.svg';
import ubcLogo from '../assets/logos/ubc.png';
import uhillLogo from '../assets/logos/uhill.png';

// photoUrl left blank until a real photo is provided — UI falls back to initials.
export const personal: PersonalInfo = {
  greeting: 'Hi, my name is',
  name: 'Minglang Chen',
  tagline:
    'Software Engineering Student @ UWaterloo — Pick an algorithm to watch it solve the maze, or shuffle a new one :)',
  location: 'Waterloo | Vancouver | Shanghai',
  photoUrl: '',
  availability: 'Looking for Summer 2027 internships',
};

export const education: EducationEntry[] = [
  {
    id: 'uwaterloo',
    logo: uwaterlooLogo,
    logoTile: false,
    school: 'University of Waterloo',
    credential: 'Bachelor of Applied Science in Software Engineering | Co-op',
    detail: 'Earned President\'s Scholarship of Distinction',
    location: 'Waterloo, ON',
    start: 'Sep 2026',
    end: 'Apr 2031',
  },
  {
    id: 'ubc',
    logo: ubcLogo,
    logoTile: false,
    school: 'University of British Columbia',
    credential: 'Access Studies in Mathematics',
    detail: 'A+ in MATH 200: Multivariable Calculus',
    location: 'Vancouver, BC',
    start: 'Sep 2025',
    end: 'Dec 2025',
  },
  {
    id: 'uhill',
    logo: uhillLogo,
    logoTile: false,
    school: 'University Hill Secondary School',
    credential: 'High School Diploma',
    detail: "Pre-calculus 12: 99\nCalculus 12: 100\nAP Physics 2 Honours 12: 99\nComputer Programming 12: 100",
    location: 'Vancouver, BC',
    start: 'Sep 2022',
    end: 'Jun 2026',
  },
];

export const experience: ExperienceEntry[] = [
  {
    // Incoming co-op; contract signed 2026-12-10. Add bullets once the term starts.
    id: 'avidrone',
    organization: 'Avidrone Aerospace',
    role: 'UAS Firmware Development Intern (Co-op)',
    url: 'https://avidrone.com/',
    tags: ['C++', 'Embedded Firmware'],
    location: 'Breslau, ON',
    start: 'Incoming: May 2027',
    end: 'Aug 2027',
    bullets: [],
  },
  {
    id: 'waterloo-rocketry',
    logo: waterlooRocketryLogo,
    // Black parts turned white so they show on the dark page.
    logoDark: waterlooRocketryLogoWhite,
    logoTile: false,
    organization: 'Waterloo Rocketry',
    role: 'Software Developer',
    url: 'https://www.waterloorocketry.com/',
    tags: ['TypeScript', 'React', 'Electron'],
    location: 'Waterloo, ON',
    start: 'Oct 2026',
    end: 'Present',
    bullets: [
      'Building the grid layout system for the ground station launch app, an Electron and React dashboard that displays live rocket telemetry during launches',
      'Implemented click-and-drag moving and resizing of widgets, with collision detection that relocates overlapping widgets',
    ],
  },
  {
    id: 'vshacks',
    organization: 'vsHacks',
    role: 'Vice Chair',
    url: 'https://vshacks.com/',
    logo: vshacksLogo,
    logoTile: false,
    // vsHacks purple, brightened from the site's #2c046d so it shows on both themes.
    logoColor: '#7c3aed',
    tags: ['Outreach', 'Web Management', 'GitHub', 'Event Operations'],
    location: 'Vancouver, BC',
    start: 'Sep 2024',
    end: 'Present',
    bullets: [
      'Organizer of vsHacks 2025 and 2026',
      'Maintain and build [vsHacks website](https://vshacks.com/)',
      '[vsHacks 2026](https://vshacks-2026.devpost.com/) | Vice Chair:',
      'Scaled the event to 400+ participants and $4K+ in sponsorship, owning outreach, web, GitHub, and operations',
      'Led sponsorship outreach, managed the Devpost registration portal, developed & maintained the event website, and served on the judging panel',
      'Developed a Discord bot to automate user registration and tag assignment',
      'Hosted a career advising workshop featuring a Machine Learning Engineer from Microsoft, managing event logistics and attendee engagement',
      '[vsHacks 2025](https://vshacks-2025.devpost.com/) | Organizer:',
      'Co-organized vsHacks 2025, a two-day online hackathon for high-schoolers, drawing 100+ participants and $3K in sponsorship from 5 companies',
      'Led sponsorship outreach, managed the Devpost registration portal, developed & maintained the event website',
      'Ran a GitHub workshop for beginner participants as part of a multi-track workshop program, served on the judging panel, and coordinated prize announcements and distribution',
    ],
  },
  {
    id: 'learning-buddies',
    logo: learningBuddiesLogo,
    logoTile: false,
    organization: 'Learning Buddies Network',
    role: 'Math Mentor',
    url: 'https://www.learningbuddiesnetwork.com/',
    tags: ['Mathematics', 'Tutoring', 'Communication', 'Lesson Planning'],
    location: 'Remote',
    start: 'Oct 2025',
    end: 'May 2026',
    bullets: [
      'Taught one-on-one math lessons to an elementary student twice weekly, preparing lesson plans and joining post-lesson mentor discussions to refine my teaching',
      'Built strong communication skills through regular contact with students, parents, coordinators, and mentors',
      'Raised my student’s performance in subtraction, division, and multi-step word problems, while introducing beyond-curriculum topics like decimals, area, fractions, and variables',
    ],
  },
  {
    id: 'physineering',
    logo: uhillLogo,
    logoTile: false,
    organization: 'University Hill Secondary School — Physineering Club',
    role: 'Co-Leader',
    tags: ['Physics', 'Engineering', 'Teaching', 'Competition Prep'],
    location: 'Vancouver, BC',
    start: 'Sep 2025',
    end: 'Jun 2026',
    bullets: [
      'Conducted weekly meetings and delivered lectures',
      'Researched physics topics such as NFC and took apart consumer electronics, including a Google Pixel phone and a projector, to prepare hands-on lectures for club members',
      'Coordinated and led teams in competitions including FYKOS, the Kwantlen Science Challenge, and UBC Physics Olympics',
    ],
  },
  {
    id: 'math-challengers',
    logo: uhillLogo,
    logoTile: false,
    organization: 'University Hill Secondary School — Math Challengers',
    role: 'Junior Mentor',
    tags: ['Mathematics', 'Mentorship', 'Competition Prep'],
    location: 'Vancouver, BC',
    start: 'Sep 2024',
    end: 'Jun 2025',
    bullets: [
      'Mentored the Grade 8 Math Challengers team while in Grade 11',
      'Hosted regular practice sessions and taught new concepts',
      'Team placed 2nd at the Math Challengers Regional competition',
    ],
  },
];

export const projects: ProjectEntry[] = [
  {
    id: 'leavy',
    name: 'Leavy: Calendar-Based Departure Alerts',
    affiliation: 'Personal Project',
    tags: ['TypeScript', 'React Native', 'Expo', 'Supabase', 'Google Maps & Calendar APIs'],
    bullets: [
      'Built a mobile and web app that pairs calendars with live Google Maps travel times and a grace period to tell users when to leave, helping them stop arriving late',
      'Added Google and Apple sign-in with Supabase so preferences sync across phone and web, plus a no-account guest mode',
    ],
    githubUrl: 'https://github.com/langchengit/leavy',
    codeLinks: [
      { label: 'Mobile', url: 'https://github.com/langchengit/leavy' },
      { label: 'Web', url: 'https://github.com/langchengit/leavy-web' },
    ],
    liveUrl: 'https://leavy-web.vercel.app',
    imageUrl: '',
  },

  {
    id: 'qlang',
    name: 'qlang: Quantum Constraint Compiler',
    affiliation: 'Qiskit Fall Fest',
    affiliationUrl: 'https://www.ibm.com/quantum/events/fall-fest-2026',
    tags: ['Python', 'Qiskit', 'Qiskit Aer', 'Pytest', 'Jupyter'],
    bullets: [
      'Built a Python library with a 4-person team that compiles rules like x + y == 3 into Qiskit quantum circuits and solves them with Grover search and QAOA',
      'Wrote the Grover search module (phase oracle, diffuser, and search loop), using the BBHT algorithm to choose the number of Grover steps when the number of solutions is unknown',
    ],
    githubUrl: 'https://github.com/asherhe/qlang',
    liveUrl: '',
    imageUrl: '',
  },

  {
    id: 'line-following-vehicle',
    name: 'Autonomous Line-Following Vehicle',
    affiliation: 'University Hill Secondary School',
    location: 'Vancouver, BC',
    tags: ['Arduino', 'C++', 'Embedded Hardware'],
    bullets: [
      'Built an autonomous car that follows black-tape paths with IR sensors and avoids obstacles using an ultrasonic sensor',
      'Programmed the control logic on Arduino and drove the wheels’ speed and direction through a motor driver',
      'Designed and soldered the circuit, gaining hands-on hardware experience',
    ],
    githubUrl: 'https://github.com/langchengit/engineering-car-project',
    liveUrl: '',
    imageUrl: 'https://github.com/langchengit/engineering-car-project/tree/main/photos',
    thumbnail: lineFollowingThumbnail,
  },

   {
    id: 'task-manager-website',
    name: 'Task Manager Website',
    affiliation: 'University Hill Secondary School',
    location: 'Vancouver, BC',
    tags: ['HTML', 'CSS', 'JavaScript'],
    bullets: [
      `Capstone project inspired from toggl.com`,
      'A website that can keep track of your courses, tasks, and time',
      'Key features:',  
      'Dashboard: record courses and tasks; update and monitor the status of each; create folders for courses',
      'Timer: keep track of the time spent on each task',
      'Reports: based on the data from the timer, create pie chart and line graph for time spent per course and per day'
    ],
    githubUrl: 'https://github.com/langchengit/task-manager-project',
    liveUrl: 'https://taskmanager.minglanging.com/taskmanager.html',
    imageUrl: '',
    thumbnail: taskManagerThumnail,
  },
];

export const skills: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages and Frameworks',
    items: ['Java', 'C++', 'Python', 'JavaScript', 'HTML/CSS', 'Tailwind'],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    items: ['Git', 'NodeJS', 'GitHub', 'VS Code', 'Vercel', 'DevPost'],
  },
  {
    id: 'strengths',
    label: 'Technical Strengths',
    items: [
      'Data Structures',
      'Algorithms',
      'Competitive Programming',
      'Mathematics',
      'Problem Solving',
    ],
  },
];

export const awards: AwardCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    items: [
      'USACO Silver Division',
      'Canadian Computing Competition — Junior Honor Roll, full marks (2023)',
      'Canadian Computing Competition — Senior Top 25% (2024)',
    ],
  },
  {
    id: 'mathematics',
    label: 'Mathematics',
    items: [
      'Euclid Contest — Top 25% (2024, 2025)',
      'AIME Participant',
      'CSMC Honor Roll (Group IV 2023, Group V 2025)',
      'Cayley Contest Honor Roll (Group V 2023)',
      'Fermat Contest Honor Roll (Group V 2024)',
      'Stanford Math Tournament — Team Top 40%',
    ],
  },
  {
    id: 'physics',
    label: 'Physics',
    items: ['UBC Physics Olympics — 2nd Place, Quizzics (2024, 2025)'],
  },
];

export const contact: ContactInfo = {
  email: 'minglang.chen@uwaterloo.ca',
  linkedin: 'https://linkedin.com/in/minglang-chen',
  github: '',
  location: 'Vancouver, BC',
};
