// All site text lives here, so future edits only touch this file.

export const profile = {
  name: 'Syed Mohamad Iqmal',
  shortName: 'Syed Iqmal',
  fullName: 'Syed Mohamad Iqmal Bin Syed Mohammad Ariffin',
  role: 'Multimedia Computing Student',
  intro:
    'I am a final-year Multimedia Computing student with hands-on experience in Flutter, Supabase, Unity, C#, Blender, and UI/UX design.',
  // Set to e.g. 'images/profile.jpg' (inside public/) when the photo is ready.
  photo: null as string | null,
  email: 'syediqmal51@gmail.com',
  phone: '+60 11-5545 6153',
  phoneHref: 'tel:+601155456153',
  location: 'Malaysia',
  github: 'https://github.com/Yedlol',
  githubLabel: 'github.com/Yedlol',
}

export const about = {
  paragraphs: [
    'I am a final-year Bachelor of Computer Science Multimedia Computing student with experience in mobile application development, educational games, VR projects, and interactive multimedia systems.',
    'I have worked with technologies such as Flutter, Supabase, Unity, C#, Blender, HTML, CSS, PHP, Java, and MySQL. My main interests are software development, UI/UX design, game development, and IT roles where I can build things people use.',
  ],
  facts: [
    { label: 'Full Name', value: 'Syed Mohamad Iqmal Bin Syed Mohammad Ariffin', icon: 'user' },
    { label: 'University', value: 'Universiti Tun Hussein Onn Malaysia', icon: 'school' },
    { label: 'Course', value: 'Bachelor of Computer Science Multimedia Computing', icon: 'book' },
    { label: 'Focus Area', value: 'Mobile App Development, Game Development, UI/UX, VR', icon: 'target' },
  ] as const,
}

export type Project = {
  title: string
  description: string
  tools: string[]
  image?: string
  imageFit?: 'cover' | 'contain'
  /** Shown when there is no screenshot yet. */
  banner?: { label: string; from: string; to: string }
  tag?: string
  glow: string
  links?: { label: string; href: string }[]
}

export const featuredProjects: Project[] = [
  {
    title: 'LifeSync: Tasks & Finance App',
    description:
      'A personal productivity app for Windows and Android that keeps daily tasks (kanban board), bills, savings and salary in one place. Data syncs between devices through Supabase and keeps working offline. I also built the download website and the Windows installer and Android release builds.',
    tools: ['Flutter', 'Dart', 'Supabase', 'Inno Setup', 'HTML'],
    image: 'images/lifesync.png',
    imageFit: 'contain',
    glow: '#22C55E',
  },
  {
    title: 'Restaurant Ordering & Payment System',
    description:
      'A web-based point-of-sale system for restaurants with admin and worker roles. Staff take table orders, send dishes to a live kitchen screen and record cash, card or DuitNow payments with printable receipts. Admins manage the menu, tables, staff, SST/service charge and daily sales reports.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL (Supabase)', 'Auth.js'],
    banner: { label: 'Restaurant POS', from: '#EA580C', to: '#FACC15' },
    glow: '#EA580C',
  },
  {
    title: 'PDF Merger',
    description:
      'A web application that combines several PDF files into one. Users drag and drop up to 10 PDFs, reorder them, remove files and download a single merged document, with page order, size and orientation preserved. Includes input validation and automated tests.',
    tools: ['Laravel', 'PHP', 'Blade', 'JavaScript', 'FPDI/FPDF', 'PHPUnit'],
    banner: { label: 'PDF Merger', from: '#0EA5E9', to: '#6366F1' },
    glow: '#6366F1',
  },
]

export const otherProjects: Project[] = [
  {
    title: 'Misi Sihat: Development of Dietary Game',
    description:
      'A game-based application that focuses on health awareness among university students. The project includes user interaction flow, score system, coin collection, and health-related indicators.',
    tools: ['Unity', 'C#', 'Blender', 'Canva'],
    image: 'images/misi-sihat.png',
    tag: 'Final Year Project',
    glow: '#38BDF8',
  },
  {
    title: 'Fragments of the Fall',
    description:
      'A game development project using Unity. I contributed to gameplay mechanics, 2D and 3D asset creation, scene setup, object placement, and player interaction flow.',
    tools: ['Unity', 'C#', 'Blender'],
    image: 'images/fragments.png',
    glow: '#38BDF8',
  },
  {
    title: '3D Animation Coursework',
    description:
      'A multimedia coursework project involving 3D modelling and animation. I worked on object modelling, animation timing, camera movement, lighting, material setup, rendering, and video editing.',
    tools: ['Blender', 'CapCut'],
    image: 'images/animation.png',
    glow: '#38BDF8',
  },
  {
    title: 'JariJawi',
    description:
      'A Unity-based quiz application about Jawi learning. I helped develop the quiz mechanics and worked with team members to complete the application.',
    tools: ['Unity', 'C#'],
    image: 'images/jari-jawi.png',
    glow: '#38BDF8',
  },
]

export type TimelineEntry = {
  kind: 'Experience' | 'Education'
  title: string
  org: string
  date: string
  points: string[]
  tags?: string[]
  placeholder?: boolean
}

export const timeline: TimelineEntry[] = [
  {
    kind: 'Experience',
    title: 'IT Intern, ERP and AI Systems',
    org: 'TSK Invent Sdn. Bhd., Johor Bahru, Johor',
    date: '3 Aug 2026 – 15 Jan 2027 · 24-week industrial training',
    points: [
      "Built and improved features for the company's AI assistant (IRIS), which answers staff questions using ERP data, including production run rate reports, follow-up question handling and Excel exports.",
      'Mapped ERP modules to their database tables, models and relationships, and traced production data (BoM, work orders, manufacturing flow) back to its source.',
      "Handled IT support: software installs, email setup, network cabling, access door hardware, and updating the company's Information Security Procedure.",
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'HeidiSQL', 'Cursor AI', 'Laravel Herd'],
  },
  {
    kind: 'Education',
    title: 'Bachelor of Computer Science Multimedia Computing with Honours',
    org: 'Universiti Tun Hussein Onn Malaysia',
    date: 'October 2023 – Present',
    points: [
      'Focusing on game development, application development, and 3D animation.',
      'Final Year Project: Misi Sihat: Development of Dietary Game.',
    ],
  },
]

// span = columns out of 6 on large screens (each row adds up to 6)
export const skills = [
  { title: 'Programming', items: ['C#', 'C', 'Java', 'PHP', 'Laravel', 'HTML', 'CSS'], icon: 'code', span: 4 },
  { title: 'Mobile Development', items: ['Flutter', 'Visual Studio Code', 'Unity'], icon: 'phone', span: 2 },
  { title: 'Game Development', items: ['Unity', 'C#', 'XR Interaction Toolkit'], icon: 'gamepad', span: 2 },
  { title: 'Design & Multimedia', items: ['Figma', 'Blender', 'Canva', 'CapCut'], icon: 'palette', span: 4 },
  { title: 'Database', items: ['MySQL', 'Supabase', 'PostgreSQL'], icon: 'database', span: 3 },
  { title: 'Soft Skills', items: ['Teamwork', 'Problem-solving', 'Communication', 'Documentation'], icon: 'users', span: 3 },
] as const

export const contact = {
  heading: 'Get In Touch',
  text: 'I am open to graduate and full-time opportunities in IT, software development, mobile application development, UI/UX design, multimedia, and game development.',
  availableFor: [
    'Graduate & Full-Time IT Roles',
    'Software Development',
    'Mobile App Development',
    'Web Development (Next.js, Laravel)',
    'Full-Stack & Database Development (Supabase, PostgreSQL)',
    'Cross-Platform Apps for Windows & Android (Flutter)',
    'Game Development',
    'UI/UX Design',
    'Multimedia Projects',
    '3D Modelling & Animation',
    'VR / XR Development',
  ],
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
