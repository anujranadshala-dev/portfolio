module.exports = {
  name: 'ANUJ RANA',
  headline: 'AI-Driven Frontend Engineer | Angular, TypeScript, RxJS & GitHub Actions',
  contact: [
    { text: 'anujranadshala@gmail.com', url: 'mailto:anujranadshala@gmail.com' },
    { text: 'linkedin.com/in/anuj-rana-dshala', url: 'https://www.linkedin.com/in/anuj-rana-dshala' },
    { text: 'github.com/anujranadshala-dev', url: 'https://github.com/anujranadshala-dev' },
    // Phone is kept out of the public repo. Add it only for copies you send directly:
    //   RESUME_PHONE="+91 xxxxxxxxxx" npm run build
    ...(process.env.RESUME_PHONE ? [{ text: process.env.RESUME_PHONE }] : []),
  ],
  summary:
    'AI-driven frontend engineer with 3+ years of experience building enterprise Angular applications, ' +
    'from v13 to the latest releases (Signals, Signal Store, zoneless), using AI tools like Claude Code ' +
    'to ship faster. I care about clean architecture, performance and accessibility. Comfortable with React.js and ' +
    'Node.js; learning Python and FastAPI.',
  experience: [
    {
      role: 'Frontend Developer',
      company: 'Amazecoders',
      dates: 'April 2025 – June 2026',
      bullets: [
        'Led the CI/CD migration from Bamboo to GitHub Actions, building reusable workflows that automate linting, testing, builds and releases across multiple repositories.',
        'Upgraded enterprise apps to Angular 21 and adopted Signals and Signal Store for state management.',
        'Introduced Vitest test suites across the main repositories, giving faster test runs and catching regressions earlier.',
        'Gained hands-on AWS exposure (S3, EC2, IAM, CloudWatch, Lambda, SQS, SNS) supporting deployments alongside senior engineers; published packages to private registries.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Gladhand Technologies',
      dates: 'March 2023 – March 2025',
      bullets: [
        'Built UI modules and REST API integrations for enterprise banking platforms using Angular, TypeScript, SCSS, Bootstrap and Tailwind CSS.',
        'Created dynamic multi-step Reactive Forms and handled complex asynchronous flows with RxJS operators.',
        'Designed a side-by-side PDF comparison tool using a custom vanilla JavaScript diffing algorithm that detects layout, structural and text changes.',
        'Developed landing-page animations in React.js with smooth, viewport-triggered sticky components.',
      ],
    },
  ],
  projects: [
    {
      title: 'Developer Portfolio',
      tech: 'Angular 22 | FastAPI | Python | GitHub Actions | Claude Code',
      bullets: [
        'Angular 22 (zoneless, Signals) frontend and FastAPI backend, built with AI-assisted development and tested in CI.',
      ],
    },
    {
      title: 'Gated Marketplace (B2B2C Monorepo)',
      tech: 'Angular | React.js | Express | TypeScript',
      bullets: [
        'Full-stack monorepo with an Express backend, an Angular admin panel and a React client portal, featuring three-tier role-based access control, JWT rotation and deployment on Vercel.',
      ],
    },
    {
      title: 'Enterprise Employee Management Portal',
      tech: 'React.js | TypeScript | Context API | SCSS',
      bullets: [
        'React Hooks, React Hook Form and Zod validation; lazy-loaded routes and code-splitting for faster loads.',
      ],
    },
  ],
  skills: [
    ['Frontend', 'Angular (13–22), TypeScript, JavaScript (ES6+), RxJS, Angular Signals / Signal Store, Reactive Forms, React.js, HTML5, SCSS, Tailwind CSS, Bootstrap'],
    ['Backend', 'Node.js, Express.js, RESTful APIs; currently learning Python and FastAPI'],
    ['DevOps & Tools', 'GitHub Actions (CI/CD), Vitest, Git, Vite, Webpack, Postman'],
    ['AI Tools', 'Claude Code for AI-assisted scaffolding, refactoring, writing tests and code review'],
    ['Cloud', 'AWS, basic hands-on exposure (S3, EC2, IAM, CloudWatch, Lambda, SQS, SNS)'],
  ],
  education: [
    { degree: 'Master of Computer Applications (MCA)', school: 'Government College Dharamshala', dates: 'June 2021 – July 2023' },
    { degree: 'Bachelor of Computer Applications (BCA)', school: 'Dronacharya PG College of Education (Rait)', dates: 'June 2016 – July 2019' },
  ],
};
