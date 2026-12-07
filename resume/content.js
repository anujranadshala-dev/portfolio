module.exports = {
  name: 'ANUJ RANA',
  headline: 'AI-Native Frontend Engineer | Angular, TypeScript, RxJS & GitHub Actions',
  // One line with icons. `icon` is used by the HTML/PDF build; Word shows text only.
  contactLines: [
    [
      { icon: 'mail', text: 'anujranadshala@gmail.com', url: 'mailto:anujranadshala@gmail.com' },
      // Phone is kept out of the public repo. Add it only for copies you send directly:
      //   RESUME_PHONE="+91 xxxxxxxxxx" npm run build
      ...(process.env.RESUME_PHONE ? [{ icon: 'phone', text: process.env.RESUME_PHONE }] : []),
      { icon: 'globe', text: 'anuj-rana-dev.vercel.app', url: 'https://anuj-rana-dev.vercel.app' },
      { icon: 'linkedin', text: 'in/anuj-rana-dshala', url: 'https://www.linkedin.com/in/anuj-rana-dshala' },
      { icon: 'github', text: 'anujranadshala-dev', url: 'https://github.com/anujranadshala-dev' },
    ],
  ],
  summary:
    'AI-native frontend engineer with 3+ years of experience building enterprise Angular applications, from v13 ' +
    'to the latest releases (Signals, Signal Store, zoneless). I work agentically with Claude Code across the whole ' +
    'cycle: planning features, generating and refactoring code, writing tests and reviewing changes, while I own ' +
    'the architecture and verify every change. That lets me ship faster without lowering quality. I care about clean ' +
    'architecture, performance and accessibility. Comfortable with React.js and Node.js; learning Python and FastAPI.',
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
      title: 'Myntra Clone: Full-stack E-commerce with an AI Shopping Assistant',
      tech: 'React 19 | TypeScript | Node.js | Express | MongoDB Atlas | Gemini API | Razorpay | Playwright',
      links: [
        { text: 'Live: myntra-e-commerce-amber.vercel.app', url: 'https://myntra-e-commerce-amber.vercel.app' },
        { text: 'Code: github.com/anujranadshala-dev/myntra-e-commerce', url: 'https://github.com/anujranadshala-dev/myntra-e-commerce' },
        { text: 'API docs', url: 'https://myntra-api-hk37.onrender.com/api/docs/' },
      ],
      bullets: [
        'Built "Myra", a Gemini shopping assistant that searches products, tracks orders and fills the bag through tool calling over the store’s APIs, with hybrid vector + keyword retrieval (Atlas Vector Search), streamed answers (SSE) and live LLM evals.',
        'Checkout that can’t oversell: stock reserved in MongoDB multi-document transactions; Razorpay payments with HMAC-verified webhooks and idempotency keys.',
        'JWT auth with rotating refresh cookies and reuse detection, Sign in with Google and RBAC; 147 API tests, 18 Playwright E2E tests with axe accessibility audits, GitHub Actions CI; deployed on Vercel, Render and Atlas.',
      ],
    },
    {
      title: 'GatedPulse: Invitation-only B2B2C Marketplace (Monorepo)',
      tech: 'Angular 22 | React 19 | Redux Toolkit | Node.js | Express | MongoDB | Razorpay | Vitest | GitHub Actions',
      links: [
        { text: 'Live: gated-market-place-client-portal.vercel.app', url: 'https://gated-market-place-client-portal.vercel.app' },
        { text: 'Console', url: 'https://gated-market-place-admin-portal.vercel.app' },
        { text: 'Code: github.com/anujranadshala-dev/gated-market-place', url: 'https://github.com/anujranadshala-dev/gated-market-place' },
      ],
      bullets: [
        'Express/MongoDB API, Angular 22 console (zoneless, Signals) and React 19 shop in one monorepo; invite-only stores gate products by loyalty tier, with server-side pricing (tier discounts, GST) and atomic stock reservation.',
        'Razorpay payments confirmed only by HMAC-verified signatures and webhooks, with auto-refunds; role and tenant isolation (JWT cookies, CSRF, Zod); 59 Vitest + Supertest tests, GitHub Actions CI, Vercel deploy.',
      ],
    },
    {
      title: 'Developer Portfolio',
      tech: 'Angular 22 | FastAPI | Python | GitHub Actions | Claude Code',
      bullets: [
        'Angular 22 (zoneless, Signals) frontend and FastAPI backend, built with AI-assisted development and tested in CI.',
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
    ['Frontend', 'Angular (13–22), TypeScript, JavaScript (ES6+), RxJS, Angular Signals / Signal Store, Reactive Forms, React.js, Redux Toolkit / RTK Query, HTML5, SCSS, Tailwind CSS, Bootstrap'],
    ['Backend', 'Node.js, Express.js, RESTful APIs, MongoDB / Mongoose, JWT auth; currently learning Python and FastAPI'],
    ['DevOps & Tools', 'GitHub Actions (CI/CD), Vitest, Playwright, Git, Vite, Webpack, Postman, Vercel, Render'],
    ['AI Tools', 'Claude Code for AI-assisted scaffolding, refactoring, writing tests and code review; Gemini API (tool calling, embeddings)'],
    ['Cloud', 'AWS, basic hands-on exposure (S3, EC2, IAM, CloudWatch, Lambda, SQS, SNS); MongoDB Atlas'],
  ],
  education: [
    { degree: 'Master of Computer Applications (MCA)', school: 'Government College Dharamshala', dates: 'June 2021 – July 2023' },
    { degree: 'Bachelor of Computer Applications (BCA)', school: 'Dronacharya PG College of Education (Rait)', dates: 'June 2016 – July 2019' },
  ],
};
