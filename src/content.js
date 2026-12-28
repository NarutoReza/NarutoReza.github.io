// Everything the site says lives here. Edit this file to update the portfolio.
// Links left as '' are hidden on the page.

export const profile = {
  name: 'Hesham Reza',
  role: 'Full stack software engineer',
  location: 'West Bengal, India',
  headline: 'I build full stack web apps, from secure login to AI automation.',
  intro:
    'I’m a software engineer at CyWift. I’ve also built an online store for Google Workspace plans and admission portals for two colleges.',
  email: 'mtreza59@gmail.com',
  github: 'https://github.com/NarutoReza',
  linkedin: 'https://www.linkedin.com/in/hesham-reza/',
  // Work experience is counted from this month and updates by itself.
  workingSince: '2024-04',
  // The contact form sends here, and FormSubmit forwards each message to this inbox.
  // The first message from a new web address triggers a confirmation email to click.
  formEndpoint: 'https://formsubmit.co/ajax/mtreza59@gmail.com',
  resume: './Hesham_Reza_Resume.pdf',
}

export const projects = [
  {
    name: 'CyWift',
    slug: 'cywift',
    url: 'https://www.cywift.com/',
    image: './projects/cywift.webp',
    text: 'Cyber risk platform that shows teams which security exposures to fix first. I work on access control, tenant isolation, login and automation.',
    tags: ['React', 'Node.js', 'Python', 'AI/LLM'],
  },
  {
    name: 'SRMB Real Fabrica',
    slug: 'srmb-real-fabrica',
    url: 'https://www.srmbrealfabrica.com/',
    image: './projects/srmb.webp',
    text: 'Company website for a steel hollow section manufacturer, with its product range, applications and quote requests.',
    tags: [],
  },
  {
    name: 'Artist Profile Page',
    slug: 'artist-profile',
    url: 'https://sanatandinda.com/',
    image: './projects/artist.webp',
    text: 'Portfolio website for the Indian visual artist Sanatan Dinda.',
    tags: [],
  },
  {
    name: 'College Admission Portals',
    slug: 'college-admission',
    // http on purpose: the site's security certificate has expired. Change to https once it is renewed.
    url: 'http://vmadmission.in/',
    image: './projects/college.webp',
    text: 'Students apply, pay semester fees and download admit cards. Staff manage records and admissions from an admin portal.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
]

export const experience = [
  {
    role: 'Full Stack Engineer',
    company: 'CyWift Enterprise Division',
    start: '2025-06',
    end: '',
    points: [
      'Redesigned the role-based access control system, with support for custom roles.',
      'Improved multi-tenancy so each tenant’s data and features stay separate.',
      'Built login with passkeys, Microsoft accounts, email and two-factor authentication.',
      'Developed risk management features and extended the automation framework.',
      'Integrated AI and LLM features and automation using Python.',
      'Improved application performance and carried out data migrations.',
    ],
  },
  {
    role: 'Jr. Full Stack Developer',
    company: 'Schemaphic Systems Pvt. Ltd.',
    start: '2024-10',
    end: '2025-06',
    points: [
      'Built a Google Workspace reseller site where customers buy plans and register domains, plus its admin portal.',
      'Worked on several React Native projects and improved existing products.',
      'Guided interns and regularly reviewed their code.',
    ],
  },
  {
    role: 'Project Coordinator Intern',
    company: 'iB Arts Pvt. Ltd.',
    start: '2024-08',
    end: '2024-10',
    points: [
      'Ran client meetings, gathered requirements and turned them into clear work for developers.',
      'Tracked timelines across multiple projects.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'GenNext Information Technology',
    start: '2024-04',
    end: '2024-07',
    points: [
      'Built admission portals for two colleges and worked on a college discovery site in React.',
      'Stood in as team lead for about 20 days, meeting clients and coordinating requirements.',
    ],
  },
]

export const skills = [
  ['Languages', 'JavaScript, TypeScript, Python'],
  ['Frontend', 'React, Redux, HTML, CSS'],
  ['Backend', 'Node.js, Express'],
  ['Mobile', 'React Native'],
  ['Databases', 'MongoDB, MySQL, PostgreSQL'],
  ['AI and automation', 'LLM integration, AI automation, Python automation'],
  ['Tools', 'Git, Cypress, VS Code'],
]

export const education = {
  degree: 'B.Tech in Information Technology',
  school: 'Indian Institute of Engineering Science and Technology, Shibpur',
  dates: '2018 to 2022',
  certification: 'Certified Full Stack Developer (MERN stack)',
  languages: 'Bengali, English and Hindi, all fluent',
}
