// All Beel Officials content — preserved verbatim in pure Vanilla JS

export const navigation = [
  ['Home', 'index.html'],
  ['Services', 'services.html'],
  ['About', 'about.html'],
  ['Portfolio', 'portfolio.html'],
  ['Discuss Project', 'discuss-project.html'],
  ['Contact', 'contact.html']
];

export const services = [
  {
    slug: 'custom-software',
    name: 'Custom Software',
    shortName: 'Custom Software',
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

export const projects = [
  {
    slug: 'nexus-ai-platform',
    name: 'Nexus AI Hub',
    subtitle: 'High-throughput neural pipeline monitoring and enterprise AI orchestration.',
    category: 'Web Projects',
    image: '/projects/web-ai-platform.jpg',
    industry: 'Enterprise AI & Automation',
    platform: 'Enterprise Web Application (Light UI/UX)',
    scope: 'Model Monitoring · Neural Pipelines · Real-time Latency · Cluster Telemetry',
    tags: ['AI & Neural Pipelines', 'Light UI Dashboard', 'Enterprise Web'],
    overview: 'Nexus is an enterprise AI analytics and workflow orchestration platform designed for machine learning teams and tech leadership. Built with a pristine light-theme UI UX architecture, it brings model throughput, GPU resource allocation, and automated inference pipelines into a single glass-crisp cockpit.',
    challenge: 'Engineering teams often struggle to monitor distributed LLM pipelines and automated agents across heterogeneous clouds without losing visibility over inference costs and latency spikes.',
    solution: 'Beel engineered a unified light-theme web dashboard featuring live WebSocket telemetry, predictive latency alerts, and modular pipeline node visualizers, reducing mean-time-to-detection by 78%.',
    features: [
      ['Neural Performance Cockpit', 'Real-time interactive neural weight visualizations, active layer telemetry, and model complexity meters.'],
      ['Automated Inference Pipelines', 'Visual node-based orchestration for data ingestion, feature engineering, and automated container deployment.'],
      ['Hardware & Latency Metrics', 'Live GPU, VRAM, and cluster throughput graphs with microsecond resolution.'],
      ['Model Audit & Governance', 'Comprehensive model accuracy validation, inference drift detection, and automated failover routing.']
    ],
    journey: ['Configure AI model cluster', 'Visualize active inference pipelines', 'Inspect real-time latency anomalies', 'Deploy automated optimization policies'],
    design: 'Clean light-theme workspace featuring high-contrast slate surfaces, emerald-green operational indicators, and crisp tabular typography. The interface optimizes data density while maintaining Figma-caliber visual clarity.'
  },
  {
    slug: 'aether-cloud-manager',
    name: 'Aether Cloud Manager',
    subtitle: 'Native iOS mobile management suite for distributed Kubernetes clusters.',
    category: 'Mobile Apps',
    image: '/projects/mobile-cloud-ui.jpg',
    industry: 'Cloud Architecture & DevOps',
    platform: 'iOS Mobile Application (Light UI/UX)',
    scope: 'Node Health · Cluster Scaling · Workflow Automations · Incident Response',
    tags: ['iOS Mobile App', 'Cloud Operations', 'Light Theme UI'],
    overview: 'Aether brings distributed cloud infrastructure management to the palm of DevOps engineers. Featuring a light-mode mobile UI designed for rapid incident triage, engineers can trigger automated failovers, scale node pools, and monitor uptime on the go.',
    challenge: 'Cloud engineers needed a responsive, lightweight mobile interface that allows mission-critical intervention during off-hours without having to boot a desktop workstation.',
    solution: 'Designed and built native iOS experiences using Flutter with biometrics authentication, instant push alert triage, and one-tap automated remediation runbooks.',
    features: [
      ['Cluster Health Telemetry', '99.9% uptime radar, real-time node cluster status, and CPU/memory pressure indicators.'],
      ['Workflow Automation Toggles', 'One-touch toggles for automated cross-cloud data sync, cluster scaling, and scheduled maintenance.'],
      ['Global Latency Map', 'Multi-region data center latency tracking across North America, EMEA, and APAC points of presence.'],
      ['Instant Incident Triage', 'Direct drill-downs into pod crash loops with interactive log streams and restart triggers.']
    ],
    journey: ['Review cluster health dashboard', 'Inspect active cloud workflows', 'Trigger automated scaling rule', 'Verify latency stability across regions'],
    design: 'Pristine light theme with emerald green toggle states, soft elevation cards, and fluid iOS micro-interactions tailored for high-stakes operational decision making.'
  },
  {
    slug: 'hyperion-analytics',
    name: 'Hyperion Analytics',
    subtitle: 'SaaS enterprise revenue forecasting and multi-tenant resource planner.',
    category: 'Web Projects',
    image: '/projects/web-dashboard-light.jpg',
    industry: 'Fintech & Enterprise SaaS',
    platform: 'Cloud Web Application (Light UI/UX)',
    scope: 'Revenue Analytics · Churn Modeling · Multi-currency Ledger · User Cohorts',
    tags: ['SaaS Web App', 'Financial Analytics', 'Clean Light Design'],
    overview: 'Hyperion is an enterprise financial intelligence web application that transforms fragmented transactional data into predictive growth insights. Its light-theme dashboard pairs sub-second query performance with rich data visualisations.',
    challenge: 'Enterprises managing recurring revenue across global subsidiaries needed a single view of churn dynamics, expansion MRR, and automated cash reconciliation.',
    solution: 'A high-performance React and WebAssembly frontend backed by distributed microservices, rendering complex financial trends and cohort heatmaps with zero UI lag.',
    features: [
      ['Predictive Revenue Wave', 'Smooth curve forecasting powered by historical run-rate analysis and cyclical adjustment algorithms.'],
      ['Cohort & Churn Analytics', 'Detailed breakdown of customer retention, Net Revenue Retention (NRR), and expansion velocity.'],
      ['Live Ledger Feed', 'Real-time incoming transaction ledger with instant status verification and audit trails.'],
      ['Executive Summary Widget', 'Automated monthly executive briefing generator with exportable board-ready reports.']
    ],
    journey: ['Connect billing gateways and ERPs', 'Analyze recurring revenue trajectories', 'Drill down into customer cohorts', 'Export forecasts for financial planning'],
    design: 'Clean light aesthetic using ultra-soft gray backdrops, vibrant emerald growth highlights, and bespoke typography that simplifies complex numerical data.'
  },
  {
    slug: 'novapay-fintech',
    name: 'Novapay Digital Banking',
    subtitle: 'Frictionless digital wallet, multi-currency ledger and biometric security.',
    category: 'Mobile Apps',
    image: '/projects/mobile-app-light.jpg',
    industry: 'Banking & Financial Technology',
    platform: 'Mobile Application (Light UI/UX)',
    scope: 'Digital Wallet · Instant Remittance · Crypto/Fiat Swaps · Expense Analytics',
    tags: ['Fintech Mobile', 'iOS & Android', 'Modern Light UI'],
    overview: 'Novapay delivers a modern retail banking and digital asset management experience. Its clean, light-mode interface strips away banking clutter, giving users instant command over cross-border transfers and savings goals.',
    challenge: 'Traditional mobile banking apps suffer from slow navigation, dense jargon, and fragmented views between traditional fiat and emerging digital assets.',
    solution: 'A modular card-based UI UX architecture featuring biometric instant authentication, sub-second peer-to-peer transfers, and intuitive multi-asset analytics.',
    features: [
      ['Total Balance Telemetry', 'Consolidated view of fiat accounts and crypto holdings with live portfolio yield curves.'],
      ['Quick Actions Ribbon', 'Send, receive, exchange, and scan-to-pay accessible within a single thumb reach.'],
      ['Smart Categorized Ledger', 'Automatic merchant tagging and micro-budgeting with real-time push notifications.'],
      ['Biometric Vault', 'Hardware-backed enclave security for seamless and private transaction authorization.']
    ],
    journey: ['Authenticate via FaceID', 'Review balance and recent gains', 'Initiate instant zero-fee transfer', 'Track real-time transaction confirmation'],
    design: 'Curated light palette with fresh emerald gradients, rounded interactive cards, and high-legibility numerals engineered for rapid financial decisions.'
  },
  {
    slug: 'aetherius-storefront',
    name: 'Aetherius Luxury Storefront',
    subtitle: 'Minimalist luxury tech e-commerce web platform and responsive checkout engine.',
    category: 'Web Projects',
    image: '/projects/ecommerce-web-light.jpg',
    industry: 'E-Commerce & Retail Technology',
    platform: 'Responsive Web Platform (Light UI/UX)',
    scope: 'Catalogue Architecture · Dynamic Cart · One-Click Checkout · Inventory Sync',
    tags: ['E-Commerce Web', 'Cart & Checkout', 'Light Editorial UI'],
    overview: 'Aetherius is a high-conversion editorial commerce experience crafted for premium tech and lifestyle products. With sub-second page transitions, dynamic inventory badges, and an interactive slide-out cart, it sets a new benchmark in digital retail.',
    challenge: 'Luxury brands require a shopping experience that feels as curated as an art gallery while sustaining fast checkout conversion rates under peak holiday traffic.',
    solution: 'Built with headless architecture and edge-rendered catalog layouts, delivering 99+ Google Lighthouse performance scores and a 34% boost in checkout completion.',
    features: [
      ['Minimalist Product Showcase', 'Distraction-free high-resolution product photography with interactive material swatches.'],
      ['Persistent Slide-Out Bag', 'Real-time cart adjustment, shipping estimate calculations, and multiple payment rails.'],
      ['Omnichannel Inventory Sync', 'Live warehouse stock verification with automated back-order notices and pre-order reservation.'],
      ['Responsive Cross-Device Layout', 'Fluid scaling from 4K ultrawide monitors down to mobile viewports without layout distortion.']
    ],
    journey: ['Browse editorial product collections', 'Inspect technical specifications and gallery', 'Add items to dynamic cart', 'Complete seamless one-click checkout'],
    design: 'Architectural minimalism featuring ample white space, refined typography, and purposeful emerald green purchase triggers.'
  },
  {
    slug: 'voyago-travel',
    name: 'Voyago Travel Platform',
    subtitle: 'A complete global travel discovery, flight search and booking engine.',
    category: 'Web Projects',
    image: '/projects/voyago.webp',
    industry: 'Travel & Hospitality',
    platform: 'Responsive Web Application (Light UI)',
    scope: 'Flight Comparison · Hotel Booking · Itinerary Builder · Dynamic Pricing',
    tags: ['Travel Platform', 'Booking Engine', 'Responsive Web'],
    overview: 'Voyago unifies destination exploration, multi-airline flight booking, hotel accommodations, and curated holiday packages into an effortless, responsive web experience.',
    challenge: 'Consolidating complex multi-GDS flight feeds and hotel inventories into an intuitive search interface that loads in under 1 second.',
    solution: 'Engineered a modern web platform with intelligent autocomplete search, faceted filter matrices, and visual itinerary planning.',
    features: [
      ['Multi-Service Search', 'Unified query bar covering flights, luxury stays, car rentals, and curated experiences.'],
      ['Interactive Route Comparison', 'Side-by-side flight durations, layovers, baggage allowances, and live fare trends.'],
      ['Curated Travel Guides', 'Rich editorial photography and local destination recommendations paired with instant booking.'],
      ['Mobile-First Responsive Booking', 'Frictionless checkout journey optimized across desktop, tablet, and mobile browsers.']
    ],
    journey: ['Search global destinations', 'Compare flight & stay bundles', 'Customize itinerary add-ons', 'Confirm instant digital boarding pass'],
    design: 'Clean light background with vibrant blue and emerald accents, legible price tags, and immersive travel photography.'
  },
  {
    slug: 'fitlife-fitness',
    name: 'FitLife Mobile App',
    subtitle: 'Workout planning, nutrition analytics, and daily biometric habits.',
    category: 'Mobile Apps',
    image: '/projects/fitlife.webp',
    industry: 'Health & Fitness Technology',
    platform: 'Cross-Platform Mobile App (Light UI)',
    scope: 'Session Tracking · Macro Calculator · Rest Timers · Habit Analytics',
    tags: ['Fitness App', 'Mobile UI/UX', 'Health Tracking'],
    overview: 'FitLife connects structured strength training, guided exercise rest intervals, and macronutrient logging in a sleek, daily mobile companion.',
    challenge: 'Gym environments require clear, high-contrast, glanceable UI that can be controlled with single-handed thumb interactions.',
    solution: 'Developed with Flutter to deliver 60 FPS animations, persistent bottom navigation, and quick-log exercise sets.',
    features: [
      ['Daily Task Dashboard', 'Glanceable progress rings for daily steps, workout completion, and water intake.'],
      ['Guided Session Player', 'Live countdown timer for rest intervals, exercise demonstration media, and weight logging.'],
      ['Nutritional Breakdown', 'Automatic caloric and macro calculation with meal logging and barcode scanning support.'],
      ['Longitudinal Progress Charts', 'Interactive weight loss curves, strength PR milestones, and streak trackers.']
    ],
    journey: ['Check daily workout program', 'Start guided lifting session', 'Log sets and recovery rest', 'Review weekly nutrition score'],
    design: 'Clean light iOS cards with bold emerald completion indicators, high-contrast typography, and intuitive progress rings.'
  },
  {
    slug: 'primepos-retail',
    name: 'PrimePOS Operations',
    subtitle: 'Point of sale, real-time inventory ledger and store management.',
    category: 'Web Projects',
    image: '/projects/primepos.webp',
    industry: 'Retail & Foodservice',
    platform: 'POS & Enterprise Web App (Light UI)',
    scope: 'Quick Cashier Interface · Stock Alerts · Customer CRM · Daily Audits',
    tags: ['Point of Sale', 'Inventory Ledger', 'Business Web App'],
    overview: 'PrimePOS bridges front-of-house register workflows with back-office inventory replenishment and sales analytics in a lightning-fast web platform.',
    challenge: 'Retailers face bottlenecks when cashier checkout interfaces are clunky or fail to reflect real-time warehouse inventory adjustments.',
    solution: 'Built an offline-capable web application with rapid grid-based SKU selection, split-payment processing, and automated low-stock warnings.',
    features: [
      ['High-Speed Register Screen', 'Visual product catalogue, barcode scanner integration, and one-tap payment triggers.'],
      ['Automated Stock Replenishment', 'Instant inventory reordering rules based on sales velocity and minimum thresholds.'],
      ['Customer Loyalty CRM', 'Integrated customer purchase histories, reward points balance, and digital receipts.'],
      ['Manager Operations Hub', 'End-of-day register balancing, tax reporting, and multi-store revenue comparisons.']
    ],
    journey: ['Select product SKUs', 'Apply promotional discounts', 'Process card or mobile payment', 'Synchronize inventory across warehouses'],
    design: 'Clean, information-dense light layout with crisp data tables, green status badges, and prominent cashier action buttons.'
  },
  {
    slug: 'forma-commerce',
    name: 'Forma',
    subtitle: 'Considered furniture. A considered shopping experience.',
    category: 'E-commerce',
    image: '/projects/forma-original.webp',
    industry: 'Furniture & homewares',
    platform: 'Responsive online store',
    scope: 'Storefront · Catalogue · Product detail · Cart',
    tags: ['E-commerce design', 'Product discovery', 'Shopping journey'],
    overview: 'Forma is a furniture and homewares storefront concept built around the way people choose pieces for their homes. Editorial room photography leads into a catalogue where materials, finishes, prices and delivery details have a clear place.',
    challenge: 'Give customers the atmosphere of an interiors showroom while making product comparison and purchase decisions straightforward.',
    solution: 'A warm editorial homepage connects to filtered collections, detailed product pages and a concise shopping bag. Material swatches and delivery information sit close to the decisions they support.',
    features: [
      ['Editorial storefront', 'Room photography, collection navigation and carefully chosen product stories introduce the range.'],
      ['Collection browsing', 'Compare seating and homewares with material, colour, availability and price filters.'],
      ['Product selection', 'Explore imagery, finishes, upholstery options, quantities and product specifications.'],
      ['Shopping bag', 'Review selected products, order totals, delivery information and the next checkout step.']
    ],
    journey: ['Explore a room or collection', 'Compare products and materials', 'Choose a finish and quantity', 'Review the shopping bag'],
    design: 'Warm ivory, oak textures, restrained rust accents and serif headings create a distinct retail identity. Product photography carries the design while the controls stay quiet and consistent.'
  },
  {
    slug: 'pulse-health',
    name: 'Pulse',
    subtitle: 'A clearer working day for busy clinic teams.',
    category: 'Business Software',
    image: '/projects/pulse-original.webp',
    industry: 'Clinic operations',
    platform: 'Healthcare management web app',
    scope: 'Appointments · Patient records · Daily operations',
    tags: ['Clinic software', 'Scheduling', 'Patient workspace'],
    overview: 'Pulse is a clinic operations interface concept for reception teams and practitioners. A shared workspace brings the appointment calendar, patient directory, visit history and daily queue into a consistent navigation system.',
    challenge: 'Keep a changing appointment schedule and the relevant patient information easy to locate throughout the working day.',
    solution: 'A time-based calendar supports scheduling while searchable patient records and a dedicated visit timeline provide context. A daily overview brings appointment states and the current queue together.',
    features: [
      ['Appointment calendar', 'Review time slots, practitioner columns and visit types in a readable daily calendar.'],
      ['Patient directory', 'Find records using names, identifiers, status filters and upcoming appointment information.'],
      ['Patient workspace', 'Review patient details and a chronological visit timeline from a dedicated profile layout.'],
      ['Daily overview', 'Follow check-in, waiting and appointment states without switching between disconnected screens.']
    ],
    journey: ['Review the daily schedule', 'Find the relevant patient', 'Open the appointment context', 'Follow the visit through the queue'],
    design: 'Muted teal controls and a blue-grey sidebar distinguish Pulse from the other business platforms. Compact tables, calendar blocks and status labels suit an information-heavy operational screen. All patient content shown is fictional.'
  },
  {
    slug: 'dine-ordering',
    name: 'Dine',
    subtitle: 'From finding a favourite to following the delivery.',
    category: 'Mobile Apps',
    image: '/projects/dine-original.webp',
    industry: 'Food ordering & delivery',
    platform: 'Mobile ordering application',
    scope: 'Discovery · Menu · Checkout · Delivery tracking',
    tags: ['Food ordering', 'Mobile commerce', 'Delivery experience'],
    overview: 'Dine is a mobile food-ordering concept that follows the entire customer journey. Restaurant discovery, menus, dish customisation, cart review and delivery tracking each get a focused screen.',
    challenge: 'Let people find an appealing meal and place an order without losing the practical details along the way.',
    solution: 'Photographic menu cards lead to a clear product screen. Add-ons, quantities, delivery choices and the final order breakdown remain explicit as the journey moves towards checkout.',
    features: [
      ['Restaurant discovery', 'Browse restaurants, food categories and featured dishes using appetising photography.'],
      ['Menu & customisation', 'Review dish details and choose the available ingredients or extras before ordering.'],
      ['Cart & checkout', 'Check quantities, delivery details and the order breakdown in dedicated mobile layouts.'],
      ['Delivery tracking', 'Follow an illustrative courier map and order milestones after the order review.']
    ],
    journey: ['Find a restaurant or dish', 'Choose options and add items', 'Review delivery and order totals', 'Follow delivery progress'],
    design: 'Burnt orange, warm cream and bold dark typography create a food-first identity. Distinct photographs, clear price placement and consistent bottom navigation make each screen purposeful.'
  },
  {
    slug: 'nexus-analytics',
    name: 'Nexus',
    subtitle: 'A focused view of product performance.',
    category: 'Business Software',
    image: '/projects/nexus-original.webp',
    industry: 'SaaS & product analytics',
    platform: 'Analytics web application',
    scope: 'Overview · Acquisition · Retention · Reports',
    tags: ['Analytics workspace', 'Data visualisation', 'Reporting'],
    overview: 'Nexus is an analytics workspace concept that gives different business questions their own views. Executive summaries sit alongside acquisition analysis, cohort retention, conversion funnels and a report-building interface.',
    challenge: 'Present several kinds of performance data without reducing every screen to the same collection of chart cards.',
    solution: 'Each analytical task uses an appropriate layout: a trend-led overview, a retention heatmap, a funnel view and a configurable report table. Shared navigation and restrained colour make the views feel connected.',
    features: [
      ['Performance overview', 'Review sample trends and summary indicators alongside acquisition-source comparisons.'],
      ['Retention analysis', 'Explore cohort-based retention in a structured heatmap with aligned labels.'],
      ['Conversion funnels', 'Follow the stages of a sample conversion journey and compare their relative performance.'],
      ['Report workspace', 'Select dimensions and review a tabular reporting layout for deeper analysis.']
    ],
    journey: ['Review the performance overview', 'Identify a segment or trend', 'Inspect retention or conversion', 'Prepare a focused report'],
    design: 'A dark navy workspace with blue and violet chart accents gives Nexus its own identity. Thin gridlines and controlled contrast support dense analytical content. Figures are illustrative sample data.'
  },
  {
    slug: 'roam-booking',
    name: 'Roam',
    subtitle: 'Find a quieter place to get away.',
    category: 'UI/UX',
    image: '/projects/roam-original.webp',
    industry: 'Outdoor stays & hospitality',
    platform: 'Mobile booking experience',
    scope: 'Discovery · Stay detail · Dates · Booking review',
    tags: ['Booking app', 'Travel experience', 'Mobile product design'],
    overview: 'Roam is a mobile booking concept for cabins, nature stays and short escapes. Large photographs help people discover a place while practical layouts explain amenities, availability and booking details.',
    challenge: 'Preserve the sense of exploring somewhere special while making dates, guests and costs easy to review.',
    solution: 'A photography-led discovery screen connects to stay listings, cabin details and a dedicated date selector. The booking review collects the important decisions into one readable summary.',
    features: [
      ['Stay discovery', 'Explore woodland cabins, mountain retreats and lakeside stays with individual photography.'],
      ['Cabin details', 'Review the gallery, amenities and nightly price before choosing a stay.'],
      ['Dates & guests', 'Choose dates and guest details through focused selection layouts.'],
      ['Booking & saved trips', 'Review the cost breakdown and revisit saved or upcoming trip information.']
    ],
    journey: ['Discover a destination or cabin', 'Review the stay and amenities', 'Choose dates and guests', 'Check the booking summary'],
    design: 'Forest green controls, warm ivory and editorial headings distinguish Roam from a conventional airline booking interface. Cabin photography provides a coherent outdoor identity across six screens.'
  },
  {
    slug: 'studio-website',
    name: 'Studio',
    subtitle: 'Architecture presented with clarity and confidence.',
    category: 'Websites',
    image: '/projects/studio-original.webp',
    industry: 'Architecture & interior design',
    platform: 'Responsive studio website',
    scope: 'Brand website · Project index · Editorial case studies',
    tags: ['Architecture website', 'Editorial design', 'Project portfolio'],
    overview: 'Studio is an architecture practice website concept that makes the work the centre of the experience. A photographic homepage introduces a project index, individual architectural case studies and a concise studio profile.',
    challenge: 'Build a distinctive creative identity while keeping project navigation and enquiries direct.',
    solution: 'Strong typographic hierarchy and large architectural imagery give each page a clear role. The project index supports exploration while case studies combine photographs, project facts and design context.',
    features: [
      ['Practice homepage', 'Introduce the studio through a strong architectural image, a concise statement and selected projects.'],
      ['Project index', 'Explore residential and interior projects through a structured editorial grid.'],
      ['Project case study', 'Combine photographs, plans and key project facts in a dedicated long-form layout.'],
      ['Studio & contact', 'Present the practice, its approach and a clear route to start a conversation.']
    ],
    journey: ['Discover the practice', 'Browse the project index', 'Read a project case study', 'Start an enquiry'],
    design: 'Off-white, charcoal and a restrained red accent pair with bold Swiss-style typography. Concrete, oak interiors and courtyard photography give Studio a completely different character from a retail storefront.'
  }
];

export const solutionAreas = [
  ['Custom Software Engineering', 'High-performance distributed backend architectures, microservices, and bespoke software tailored to complex enterprise workflows.'],
  ['AI & Machine Learning', 'Production LLM applications, retrieval-augmented generation (RAG), computer vision, and predictive automated decision systems.'],
  ['Cloud Architecture & DevOps', 'Resilient AWS, Google Cloud, and Azure infrastructures, Kubernetes orchestrations, CI/CD automation, and 99.99% uptime engineering.'],
  ['Intelligent Automation', 'End-to-end business process automation, API integrations, data sync pipelines, and operational efficiency tools.'],
  ['Modern Web Applications', 'Ultra-fast, responsive web applications built with React, Next.js, and TypeScript, engineered for speed, SEO, and user engagement.'],
  ['Native & Cross-Platform Mobile', 'Stunning iOS and Android mobile apps crafted with Flutter and native frameworks, engineered for fluidity and offline resilience.'],
  ['Enterprise Systems & ERP', 'Mission-critical enterprise workspaces, POS systems, inventory management, and financial ledgers built with bank-grade security.'],
  ['UI/UX Product Design', 'Human-centered user journeys, design systems, interactive prototypes, and light & dark digital product interfaces that elevate brand equity.']
];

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

export const team = [
  {
    name: 'Muhammad Tasbeel',
    role: 'CEO',
    title: 'Chief Executive Officer',
    expertise: ['Executive Strategy', 'Global Growth', 'Technology Vision'],
    bio: 'Directs strategic vision, global enterprise partnerships, and client success initiatives at Beel Officials.',
    image: '/team/muhammad-tasbeel.jpg'
  },
  {
    name: 'Muhammad Anfal',
    role: 'Founder & CTO',
    title: 'Founder & Chief Technology Officer',
    expertise: ['System Architecture', 'Mobile & Backend', 'Cloud Infrastructure'],
    bio: 'Leads engineering rigor, distributed system design, and technical governance across all production ecosystems.',
    image: '/team/muhammad-anfal.webp'
  },
  {
    name: 'Muhammad Takmeel',
    role: 'COO',
    title: 'Chief Operating Officer',
    expertise: ['Engineering Operations', 'AI/ML Engineering', 'Fullstack Delivery'],
    bio: 'Oversees operational workflows, cross-functional sprints, and mission-critical AI/ML implementation roadmaps.',
    image: '/team/muhammad-takmeel.webp'
  }
];

export const clientHighlights = [
  ['Open communication', 'A conversation, not a handoff.', 'We start by understanding your business, keep decisions clear and make space for your feedback throughout the project.'],
  ['Design & development', 'Care in the details.', 'From the first screen to the final handover, we focus on useful design, readable code and the way your product will work every day.'],
  ['Launch & support', 'A clear next chapter.', 'We plan the handover with you, explain what comes next and scope ongoing support around the needs of your product.']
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
  ]
};
