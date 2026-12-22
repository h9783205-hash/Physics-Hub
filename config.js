/* ============================================================================
   HPG PHYSICS HUB — CENTRAL CONFIGURATION (config.js)
   Edit this single file to update branding, bio, links, courses, or API URL.
   ============================================================================ */

window.SITE_CONFIG = {
  // Backend Apps Script Web App URL
  API_URL: 'https://script.google.com/macros/s/AKfycbw7U6JLwWAxfOEUzOguG9_R7NeiaxRTsL6a4FLyQX-w0BbRir34KFJv8LchLpojUFKT/exec',

  // Portal Branding
  siteName: 'HPG Physics Hub',
  shortMark: 'HPG',
  subtitle: 'Physics Resource Portal by Dr. Hari Prasad Goutam',
  tagline: 'Structured FYUGP E-Content, Quick Exam Notes, Previous Year Papers & Online Assignments — aligned with NEP 2020 and Gauhati University.',
  academicSession: '2026-27',
  maxUploadMB: 15,

  // Faculty Profile (Public)
  faculty: {
    name: 'Dr. Hari Prasad Goutam',
    designation: 'Assistant Professor',
    department: 'Department of Physics',
    institution: 'Pandit Deendayal Upadhyaya Adarsha Mahavidyalaya (PDUAM), Amjonga',
    address: 'Amjonga – 783124, Goalpara, Assam, India',
    affiliation: 'Affiliated to Gauhati University',
    photo: 'assets/profile.jpg',
    // Stored split to reduce automated email scraping; revealed on click
    emailUser: 'h9783205',
    emailDomain: 'gmail.com',
    scholarUrl: 'https://scholar.google.com/citations?user=15UiFxIAAAAJ&hl=en',
    thesisTitle: 'Astrophysical Plasmas: Equilibrium and Stability',
    thesisUrl: 'https://drive.google.com/file/d/1LvFvH_gg36c_I1RQIeqBTKThA6JInjs0/view',
    teachingSummary: 'Undergraduate Physics (FYUGP Major, Minor, SEC & MDC)',
    researchInterests: [
      'Plasma Physics',
      'Astrophysical & Solar Plasma',
      'Quantum Plasma & Debye Shielding',
      'Mathematical Physics'
    ],
    qualifications: [
      {
        degree: 'Ph.D. in Physics (Astrophysical Plasma Physics)',
        detail: 'Tezpur University, 2017',
        note: 'Thesis: Astrophysical Plasmas: Equilibrium and Stability'
      },
      {
        degree: 'M.Sc. in Physics (Specialization: High Energy Physics)',
        detail: 'Tezpur University, 2012'
      },
      {
        degree: 'B.Sc. in Physics',
        detail: 'Science College, Kokrajhar (Gauhati University), 2010'
      },
      {
        degree: 'SLET (North-East Region)',
        detail: 'Qualified in 2016'
      },
      {
        degree: 'DST Junior Research Fellowship (JRF)',
        detail: 'Awarded by Department of Science & Technology, Govt. of India, 2012'
      }
    ],
    coursesTaught: [
      'Mathematical Physics',
      'Mechanics and Dynamics',
      'Waves and Optics',
      'Electromagnetic Theory',
      'Atomic and Molecular Physics',
      'Nuclear Physics',
      'Astronomy and Astrophysics',
      'Physics Workshop Skill (SEC)'
    ]
  },

  // Primary Navbar (5 clean tabs — profile.html & admin.html stay unlisted)
  navItems: [
    { id: 'index',              label: 'Home',               href: 'index.html' },
    { id: 'e-content',          label: 'E-Content',          href: 'e-content.html' },
    { id: 'learning-resources', label: 'Learning Resources', href: 'learning-resources.html' },
    { id: 'previous-papers',    label: 'Question Papers',    href: 'previous-papers.html' },
    { id: 'assignments',        label: 'Assignments',        href: 'assignments.html' }
  ],

  // Homepage Feature Cards
  homeCards: [
    {
      title: 'E-Content (4-Quadrant)',
      badge: 'FYUGP Modules',
      desc: 'Structured module-wise e-tutorials (YouTube), notes, web resources, and self-assessments aligned with UGC guidelines.',
      href: 'e-content.html',
      cta: 'Explore Modules'
    },
    {
      title: 'Learning Resources',
      badge: 'Notes & E-Books',
      desc: 'Concise exam-oriented quick notes and reference e-books organized by semester and paper for fast revision.',
      href: 'learning-resources.html',
      cta: 'Browse Resources'
    },
    {
      title: 'Question Papers',
      badge: 'Past Exams',
      desc: 'Semester-wise Gauhati University previous year question papers for Physics Major, Minor, and MDC papers.',
      href: 'previous-papers.html',
      cta: 'View Archive'
    },
    {
      title: 'Assignments',
      badge: 'Submit Online',
      desc: 'View assignment questions with formatted equations, upload your submission securely, and check grading status.',
      href: 'assignments.html',
      cta: 'Open Portal'
    }
  ],

  // External Academic Quick Links
  quickLinks: [
    { label: 'HyperPhysics',                url: 'https://hyperphysics.gsu.edu' },
    { label: 'NPTEL Physics',               url: 'https://nptel.ac.in' },
    { label: 'PhET Interactive Simulations', url: 'https://phet.colorado.edu' },
    { label: 'Wolfram Alpha',               url: 'https://www.wolframalpha.com' }
  ],

  // Shared Dropdown Options (used across public filters & admin.html)
  semesters: ['1st', '2nd', '3rd', '4th', '5th', '6th', 'MDC'],
  sessions: ['2024-25', '2025-26', '2026-27', '2027-28'],
  paperTypes: ['Major', 'Minor', 'SEC', 'MDC', 'VAC'],
  studentCategories: ['Major', 'Minor', 'MDC', 'Lateral'],

  // Suggested Papers for Quick Selection in Admin (free-text also allowed)
  suggestedPapers: [
    { semester: '1st', code: 'PHY0100104',  name: 'Mathematical Physics & Mechanics' },
    { semester: '1st', code: 'SEC0121703N', name: 'Physics Workshop Skill' },
    { semester: '2nd', code: 'PHY0200104',  name: 'Mathematical Physics, Electricity & Magnetism' },
    { semester: '3rd', code: 'PHY0300104',  name: 'Waves and Optics' },
    { semester: '3rd', code: 'PHY0300204',  name: 'Electromagnetic Theory' },
    { semester: '5th', code: 'PHY0500104',  name: 'Atomic and Molecular Physics' }
  ],

  quadrants: [
    { id: 'Q1', label: 'Quadrant I: e-Tutorial',       short: 'e-Tutorial (Video)' },
    { id: 'Q2', label: 'Quadrant II: e-Content',       short: 'e-Content (PDF/PPT)' },
    { id: 'Q3', label: 'Quadrant III: Web Resources',  short: 'Web Resources' },
    { id: 'Q4', label: 'Quadrant IV: Self-Assessment', short: 'Self-Assessment' }
  ],

  publicationCategories: [
    'Journal Paper',
    'Conference Paper',
    'Book Chapter',
    'Book Author',
    'Conference Presentation'
  ]
};