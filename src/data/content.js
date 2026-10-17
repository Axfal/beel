import {originalProjects} from './originalProjects.js';
import {featuredProjects} from './featuredProjects.js';

export const navigation = [
  ['Home', '/'],
  ['Services', '/services'],
  ['About', '/about'],
  ['Portfolio', '/portfolio'],
  ['Discuss Project', '/discuss-project'],
  ['Contact', '/contact']
];

export const services = [
  {
    slug: 'custom-software',
    name: 'Custom Software',
    shortName: 'Custom Software',
    icon: 'Code2',
    tagline: 'Tailored architecture engineered for high scale and resilience.',
    description: 'We engineer purpose-built custom software systems, distributed microservices, and enterprise backends designed around your unique operational demands.',
    capabilities: [
      'Distributed systems & microservices',
      'High-throughput API architectures',
      'Database engineering & data pipelines',
      'Legacy modernization & system integration'
    ],
    tech: ['Node.js', 'Go', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB'],
    stat: '99.99%',
    statLabel: 'Target SLA reliability'
  },
  {
    slug: 'ai-machine-learning',
    name: 'Artificial Intelligence',
    shortName: 'AI',
    icon: 'Brain',
    tagline: 'Intelligent models and automated neural pipelines built for enterprise impact.',
    description: 'From generative AI solutions and LLM fine-tuning to predictive analytics and computer vision, we implement intelligent systems that automate decisions and multiply productivity.',
    capabilities: [
      'Production LLM & agent workflows',
      'Retrieval-augmented generation (RAG)',
      'Predictive analytics & forecasting',
      'Computer vision & automated classification'
    ],
    tech: ['Python', 'PyTorch', 'OpenAI', 'LangChain', 'TensorFlow', 'Hugging Face'],
    stat: '10x',
    statLabel: 'Decision throughput increase'
  },
  {
    slug: 'cloud-architecture',
    name: 'Cloud Infrastructure',
    shortName: 'Cloud',
    icon: 'Cloud',
    tagline: 'Cloud-native infrastructure built for infinite scale and zero downtime.',
    description: 'We architect, deploy, and manage secure cloud foundations across AWS, GCP, and Azure using Kubernetes, serverless paradigms, and automated DevOps pipelines.',
    capabilities: [
      'Kubernetes cluster orchestration',
      'Multi-cloud & hybrid architecture',
      'Automated CI/CD pipelines',
      'Cloud security & cost optimization'
    ],
    tech: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    stat: '45ms',
    statLabel: 'Global edge response latency'
  },
  {
    slug: 'intelligent-automation',
    name: 'Intelligent Automation',
    shortName: 'Automation',
    icon: 'Workflow',
    tagline: 'Eliminate friction and connect operational ecosystems effortlessly.',
    description: 'We build end-to-end automation engines that bridge disconnected enterprise software, eliminate manual data entry, and streamline high-volume business workflows.',
    capabilities: [
      'End-to-end workflow automation',
      'Real-time data synchronization',
      'Robotic Process Automation (RPA)',
      'Custom webhook & event orchestrations'
    ],
    tech: ['TypeScript', 'RabbitMQ', 'Kafka', 'Redis', 'Python', 'REST APIs'],
    stat: '85%',
    statLabel: 'Manual effort reduction'
  },
  {
    slug: 'web-development',
    name: 'Modern Web Applications',
    shortName: 'Web',
    icon: 'Globe',
    tagline: 'High-performance digital platforms with immersive UI/UX design.',
    description: 'We build ultra-fast web applications, client portals, and SaaS platforms that merge aesthetic sophistication with sub-second responsiveness.',
    capabilities: [
      'High-performance React & Next.js apps',
      'Scalable SaaS architectures',
      'Interactive design systems & UI/UX',
      'SEO optimization & Web Vitals excellence'
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Vite'],
    stat: '<1s',
    statLabel: 'Lighthouse target load time'
  },
  {
    slug: 'mobile-development',
    name: 'Mobile App Development',
    shortName: 'Mobile',
    icon: 'Smartphone',
    tagline: 'Fluid iOS and Android experiences built for engagement.',
    description: 'We engineer native and cross-platform mobile apps that put your business in the palm of millions, featuring offline capabilities and biometric security.',
    capabilities: [
      'Cross-platform Flutter & React Native',
      'Native iOS (Swift) & Android (Kotlin)',
      'Offline-first sync & local database caching',
      'App Store & Play Store publication'
    ],
    tech: ['Flutter', 'Dart', 'React Native', 'Swift', 'Kotlin', 'Firebase'],
    stat: '60fps',
    statLabel: 'Silky smooth mobile animations'
  },
  {
    slug: 'enterprise-software',
    name: 'Enterprise Systems',
    shortName: 'Enterprise',
    icon: 'Layers',
    tagline: 'Mission-critical software powering modern business operations.',
    description: 'From ERPs and customized inventory management to financial POS engines, we build secure software that scales reliably as your organization grows.',
    capabilities: [
      'Custom ERP & operational suites',
      'POS & real-time inventory systems',
      'Role-based security & audit logging',
      'Enterprise API integrations'
    ],
    tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL'],
    stat: '100%',
    statLabel: 'Data integrity & compliance'
  }
];

export const projects = [...featuredProjects, ...originalProjects];

export const stacks = {
  Core: ['Custom Software', 'AI & ML', 'Cloud Architecture', 'Process Automation', 'Web Apps', 'Mobile Apps', 'Enterprise ERP'],
  Frontend: ['React', 'TypeScript', 'Next.js', 'JavaScript', 'Tailwind CSS', 'GSAP Motion', 'HTML5 & CSS3'],
  Backend: ['Node.js', 'Python', 'Go', 'Express.js', 'GraphQL', 'REST APIs', 'WebSockets'],
  CloudDevOps: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD Pipelines'],
  Mobile: ['Flutter', 'Dart', 'React Native', 'iOS Swift', 'Android Kotlin', 'Firebase'],
  Database: ['PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'Elasticsearch', 'Supabase'],
  Design: ['Figma', 'UI/UX Design Systems', 'Interactive Prototyping', 'Light & Dark UI Design']
};

export const steps = [
  ['01. Architectural Discovery', 'We analyze your strategic vision, technical constraints, data architecture, and user workflows to construct an uncompromising development blueprint.'],
  ['02. Systems Design & UI/UX', 'We engineer detailed technical specifications and design high-fidelity light & dark interactive user experiences with pixel-perfect design systems.'],
  ['03. Agile Engineering Sprint', 'Our senior engineers write clean, modular, and rigorously tested code using modern continuous integration and automated code reviews.'],
  ['04. Rigorous Quality & Stress Testing', 'We run comprehensive end-to-end integration tests, automated load testing, security audits, and cross-platform performance validations.'],
  ['05. Zero-Downtime Deployment', 'We orchestrate seamless containerized rollouts across cloud infrastructure with automated rollbacks and real-time observability.'],
  ['06. Ongoing Evolution & Scaling', 'We provide dedicated SLAs, system telemetry monitoring, performance optimizations, and feature enhancements to sustain your market leadership.']
];

export const faqs = [
  ['What services does Beel Officials provide?', 'Beel specializes in modern software engineering: Custom Software, Artificial Intelligence, Cloud Infrastructure, Intelligent Automation, Modern Web Platforms, Mobile Applications (iOS & Android), and Enterprise Systems.'],
  ['How is Beel comparable to elite firms like Arbisoft and Cogent Labs?', 'Like Arbisoft and Cogent Labs, Beel adheres to rigorous computer science principles, clean software architectures, high data density UI/UX standards, and transparent engineering execution. We partner with companies that demand world-class technical execution without compromises.'],
  ['Do you build custom mobile apps and web platforms?', 'Yes. We build responsive web platforms in React/Next.js/TypeScript and high-performance cross-platform mobile apps in Flutter and native frameworks, engineered for high concurrency, security, and offline resilience.'],
  ['How can we discuss and initiate a project?', 'You can use our interactive "Discuss Project" portal to configure your project scope, timeline, and deliverables, or reach out directly via our contact form, email at anfal.dev.12@gmail.com, or WhatsApp at +92 310 7855785.'],
  ['What is your pricing and engagement model?', 'We work via dedicated agile engineering squads, fixed-scope milestone delivery, and time-and-materials arrangements tailored to startup MVPs as well as enterprise platform modernization.'],
  ['Do you provide post-launch maintenance and DevOps support?', 'Yes. We offer 24/7 infrastructure observability, cloud cost optimization, continuous security patching, and dedicated engineering sprints post-launch.']
];

export const contactConfig = {
  email: 'anfal.dev.12@gmail.com',
  phone: '+92 310 7855785',
  phoneHref: 'tel:+923107855785',
  whatsapp: 'https://wa.me/923107855785',
  linkedin: 'https://www.linkedin.com/company/145048993/',
  instagram: 'https://www.instagram.com/beel_officials/',
  location: 'Lahore, Pakistan',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Lahore%2C%20Pakistan',
  mapEmbed: 'https://www.google.com/maps?q=Lahore%2C%20Pakistan&output=embed',
  formEndpoint: 'https://formsubmit.co/ajax/anfal.dev.12@gmail.com',
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/145048993/' },
    { name: 'WhatsApp', url: 'https://wa.me/923107855785' },
    { name: 'Instagram', url: 'https://www.instagram.com/beel_officials/' }
  ],
};
