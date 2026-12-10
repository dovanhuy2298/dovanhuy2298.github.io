// Single source of truth for the website and the generated Word/PDF CV.
const profile = {
  name: 'Do Van Huy',
  tagline: 'Fullstack Developer & AI Engineer',
  summary: 'Fullstack Developer with strong Java/Spring, Angular, DevOps, and AI engineering experience. Experienced in building enterprise platforms, IoT systems, analytics products, and AI-assisted data workflows.',
  email: 'dovanhuy2298@gmail.com',
  phone: '+84 339 948 132',
  phoneHref: '+84339948132',
  location: 'Hanoi, Vietnam',
  dob: '20/02/1998',
  github: 'https://github.com/dovanhuy2298',
  linkedin: 'https://linkedin.com/in/dovanhuy2298',
  company: 'DFT Vietnam JSC',
  education: {
    school: 'Academy of Cryptography Techniques',
    degree: 'Graduated as Engineer in Information Security (Good classification)',
    date: '2016 - 2021',
    points: [
      'Completed a comprehensive curriculum in cybersecurity, cryptographic protocols, and system security.',
      'Participated in CTF competitions and research seminars related to information security.',
      'Graduation project focused on developing a secure web-based communication system.',
      'Built a solid foundation in secure coding, ethical hacking, and incident response.'
    ]
  }
};

const skills = [
  {
    name: 'Coding Skills',
    icon: 'fa-solid fa-code',
    level: 'Backend, frontend, data, and AI engineering',
    items: [
      { name: 'Java / Spring Boot', years: 7, si: 'spring', level: 'Expert', stars: 5 },
      { name: 'Node.js', years: 3, faIcon: 'fa-brands fa-node-js', level: 'Advanced', stars: 4 },
      { name: 'Python', years: 3, si: 'python', level: 'Advanced', stars: 4 },
      { name: 'Angular', years: 5, si: 'angular', level: 'Advanced', stars: 4 },
      { name: 'HTML / CSS', years: 7, si: 'html5', level: 'Expert', stars: 5 },
      { name: 'SQL (PostgreSQL, MSSQL)', years: 7, faIcon: 'fa-solid fa-database', level: 'Advanced', stars: 4 },
      { name: 'AI Engineering', years: 3, faIcon: 'fa-solid fa-wand-magic-sparkles', level: 'Expert', stars: 5 },
      { name: 'Other: Kafka, Redis, RabbitMQ, Apache Airflow, Spark', faIcon: 'fa-solid fa-layer-group', stars: 4 }
    ]
  },
  {
    name: 'DevOps Skills',
    icon: 'fa-solid fa-server',
    level: 'Deployment, CI/CD, cloud, and container platforms',
    items: [
      { name: 'Docker', years: 3, si: 'docker', level: 'Advanced', stars: 4 },
      { name: 'Kubernetes', years: 2, si: 'kubernetes', level: 'Intermediate', stars: 3 },
      { name: 'GitLab CI/CD', years: 2, si: 'gitlab', level: 'Advanced', stars: 4 },
      { name: 'AWS', years: 2, si: 'amazonaws', level: 'Intermediate', stars: 3 },
      { name: 'Linux Terminal', years: 7, si: 'linux', level: 'Advanced', stars: 4 },
      { name: 'Monitoring', years: 2, faIcon: 'fa-solid fa-chart-line', level: 'Intermediate', stars: 3 }
    ]
  },
  {
    name: 'Other Professional Skills',
    plain: true,
    icon: 'fa-solid fa-people-arrows',
    level: 'Project collaboration, leadership, and delivery',
    items: [
      { name: 'Technical research & solution design', faIcon: 'fa-solid fa-magnifying-glass-chart', level: 'Advanced', stars: 4 },
      { name: 'Project team leadership', faIcon: 'fa-solid fa-people-group', level: 'Advanced', stars: 4 },
      { name: 'Problem solving', faIcon: 'fa-solid fa-lightbulb', level: 'Advanced', stars: 4 },
      { name: 'System design', faIcon: 'fa-solid fa-diagram-project', level: 'Advanced', stars: 4 },
      { name: 'Documentation', faIcon: 'fa-regular fa-file-lines', level: 'Advanced', stars: 4 },
      { name: 'Mentoring', faIcon: 'fa-solid fa-chalkboard-user', level: 'Intermediate', stars: 3 },
      { name: 'Team collaboration', faIcon: 'fa-regular fa-handshake', level: 'Advanced', stars: 4 },
      { name: 'Requirement analysis', faIcon: 'fa-solid fa-list-check', level: 'Advanced', stars: 4 },
      { name: 'Agile workflow', faIcon: 'fa-solid fa-rotate', level: 'Advanced', stars: 4 }
    ]
  }
];

const experiences = [
  {
    company: 'DFT Vietnam JSC',
    role: 'Fullstack Developer / AI Engineer',
    date: '02/2026 - 12/2026',
    project: 'Intelligent Document Management System',
    description: 'Enterprise platform that combines classic document management with an AI knowledge layer, so employees can store, find and understand large volumes of internal documents (including scans and foreign-language files) through search and chat.',
    highlights: [
      'Built the core DMS in Next.js and Java (Spring Boot): user, role and department management, document upload/versioning, folder structure and permission-based access, with Keycloak for SSO and role-based authorization.',
      'Designed the RAG ingestion pipeline: uploaded files go through OCR and text extraction, chunking, embedding generation and indexing into Qdrant, running asynchronously so uploads stay fast.',
      'Built LLM-powered chatbot features for document search, summarization, side-by-side comparison and contextual Q&A, grounded in retrieved chunks with source references.',
      'Added a graph-based knowledge layer in Neo4j to link documents, entities and departments, improving retrieval beyond pure vector similarity.',
      'Implemented multilingual translation backed by domain-specific dictionaries, keeping specialised terminology consistent in foreign-language documents.',
      'Designed supporting services: MinIO object storage, Redis caching, PostgreSQL relational data, and Python AI workers separated from the main API.'
    ],
    stack: ['Next.js', 'Java', 'Spring Boot', 'MinIO', 'Python', 'Redis', 'PostgreSQL', 'Qdrant', 'Neo4j', 'Keycloak']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Senior Java Developer / Data Engineer',
    date: '08/2025 - 02/2026',
    project: '4G Datacollect for Telecommunications Enterprise',
    description: 'Real-time data platform for a telecom operator that collects raw 4G signalling events from the network, rebuilds complete communication flows and computes network-quality KPIs for analysis by area and time.',
    highlights: [
      'Designed and configured Kafka ingestion (topics, partitioning, retention, consumer groups) to collect hundreds of millions of real-time 4G protocol events.',
      'Developed Java 21 Apache Flink ETL jobs that correlate fragmented protocol events into complete 4G flows, handling out-of-order and late events with event-time windows and keyed state.',
      'Calculated telecom KPIs from reconstructed flows: setup time, drop rate, success rate and failure rate, aggregated by time window and base-station area.',
      'Designed ClickHouse table schemas (partitioning, ordering keys, materialized aggregates) and batched ingestion for high-volume real-time analytical queries; used PostgreSQL for metadata and Redis to cache the reference data needed during correlation.',
      'Owned end-to-end Kubernetes deployment of the whole platform: Kafka, Flink, ClickHouse, PostgreSQL and Redis, including configuration, resource sizing and rollout.'
    ],
    stack: ['Java 21', 'Microservices', 'Kafka', 'Apache Flink', 'ClickHouse', 'PostgreSQL', 'Redis', 'Kubernetes']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Senior Java Developer / AI Engineer',
    date: '03/2025 - 08/2025',
    project: 'Advanced KPI Analytics Chatbot 2.0',
    description: 'Second generation of the telecom KPI chatbot: moved from intent-based NLU to an LLM-driven assistant that answers business questions from live KPI data and a curated knowledge base.',
    highlights: [
      'Designed and implemented the RAG architecture with LangChain, including prompt templates and conversation memory.',
      'Built a custom telecom KPI knowledge base (metric definitions, formulas, business rules) with retrieval workflows over a vector database.',
      'Integrated MCP (Model Context Protocol) tools so the model fetches accurate real-time data and orchestrates internal APIs instead of guessing answers.',
      'Exposed the service through FastAPI and improved context handling and answer relevance across multi-turn conversations.',
      'Added Redis caching and monitoring to reduce latency and repeated LLM calls, and to track response quality.'
    ],
    stack: ['Python', 'LangChain', 'Vector DB', 'FastAPI', 'MCP', 'Redis']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Senior Java Developer / DevOps & AI Engineer',
    date: '04/2024 - 03/2025',
    project: 'Kizukai - Enterprise AI Analytics Platform',
    description: 'Enterprise analytics platform that uses generative AI to speed up data work for business users and analysts, running as microservices on AWS.',
    highlights: [
      'Developed the MetaGPT module that uses the OpenAI API to automatically generate Apache Spark ETL code from natural-language requirements.',
      'Built FastAPI endpoints and real-time data processing pipelines that serve the AI services.',
      'Designed backend APIs with Java and Spring Boot for the basic management features of the system.',
      'Architected and deployed scalable AWS infrastructure for the microservice platform, with containers orchestrated on Kubernetes.',
      'Built CI/CD pipelines for automated build, test and deployment of microservices, and owned the environments from development to production.'
    ],
    stack: ['Java', 'Spring Boot', 'Node.js', 'Apache Spark', 'Python', 'FastAPI', 'OpenAI API', 'Microservices', 'AWS', 'Docker', 'Kubernetes']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Middle Level Java Developer / Data Engineer',
    date: '01/2024 - 03/2024',
    project: 'Customer Churn Prediction System',
    description: 'Data and machine-learning system that predicts which telecom customers are likely to churn, so retention teams can act early.',
    highlights: [
      'Designed automated ETL pipelines with Apache Airflow (scheduled DAGs, retries, dependency management).',
      'Built data cleaning and transformation workflows and stored datasets in AWS S3.',
      'Developed the predictive model end to end: feature engineering, training, evaluation and reuse of the pipeline for retraining.',
      'Packaged the pipeline with Docker for reproducible runs across environments.'
    ],
    stack: ['Python', 'Apache Airflow', 'AWS S3', 'Scikit-learn', 'Pandas', 'Docker']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Middle Level Java Developer / AI Engineer',
    date: '10/2023 - 12/2023',
    project: 'KPI Analytics Chatbot',
    description: 'Conversational assistant that lets telecom staff ask for network KPIs in natural language instead of building reports by hand.',
    highlights: [
      'Built a custom NLU pipeline with the RASA framework: intents, entities, slots and dialogue stories for KPI questions.',
      'Implemented fast KPI retrieval and analysis over PostgreSQL for telecom metrics.',
      'Exposed chatbot actions through FastAPI and integrated with existing business intelligence systems.',
      'Containerised the services with Docker for deployment.'
    ],
    stack: ['RASA', 'Python', 'PostgreSQL', 'FastAPI', 'Docker']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Middle Level Java Developer',
    date: '01/2023 - 05/2023',
    project: 'IoT Platform for Agriculture 2.0',
    description: 'Major upgrade of an IoT platform for smart farming that monitors sensors in the field and alerts farmers to abnormal conditions.',
    highlights: [
      'Led the platform upgrade, redesigning the UI/UX with Angular Material.',
      'Implemented interactive maps with Leaflet to show farms, devices and live sensor status.',
      'Built reporting dashboards and a configurable alert system for abnormal sensor readings.',
      'Optimised database queries, caching and real-time data synchronisation to keep dashboards responsive as device count grew.'
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'ThingsBoard', 'Angular', 'PostgreSQL', 'Leaflet Maps']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Junior Java Developer',
    date: '10/2021 - 12/2022',
    project: 'Cloud Camera Platform',
    description: 'Cloud platform to connect, view and manage cameras from different vendors in one place, with live video and intelligent alerts.',
    highlights: [
      'Developed multi-vendor camera integration on ThingsBoard and Spring Boot, handling different device protocols behind one API.',
      'Implemented real-time video streaming with Ant Media Server and WebSocket.',
      'Integrated computer-vision features with OpenCV: face detection, motion alerts and object tracking.',
      'Stored device and event data in PostgreSQL for history and alert review.'
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'ThingsBoard', 'PostgreSQL', 'Ant Media Server', 'OpenCV']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Junior Java Developer',
    date: '01/2021 - 10/2021',
    project: 'IoT Platform for Aquaculture',
    description: 'IoT monitoring platform for fish and shrimp farms that tracks water-quality sensors in real time and supports data-driven decisions.',
    highlights: [
      'Built the scalable IoT monitoring backend with ThingsBoard and Spring Boot.',
      'Developed the real-time monitoring UI with Angular and WebSocket for live sensor values and charts.',
      'Integrated IoT sensors and built PostgreSQL time-series analytics for historical trends.'
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'ThingsBoard', 'Angular', 'WebSocket', 'PostgreSQL']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Fresher Java Developer',
    date: '11/2019 - 06/2020',
    project: 'Payment Gateway, Fraud Detection, Internal HR System',
    description: 'Three early projects covering payments, security and internal tooling: a Google Play payment gateway, a fraud-detection workflow and an internal HR system. Role focused on maintenance and production support.',
    highlights: [
      'Maintained the high-volume Google Play payment gateway (Spring Boot): investigated and fixed production transaction errors and kept payment processing stable.',
      'Maintained the real-time fraud detection workflow (Node.js, MongoDB): handled incidents and fixed bugs that came up in operation.',
      'Maintained the internal HR system (Spring Boot, Angular, MariaDB): resolved user-reported bugs and operational issues.'
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'Node.js', 'MongoDB', 'MariaDB']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Java Research Intern',
    date: '09/2019 - 10/2019',
    project: 'Internal Research Web Applications',
    description: 'Internship research projects used to learn the company stack and prototype web applications.',
    highlights: [
      'Built web applications with Spring MVC and Node.js.',
      'Implemented RESTful APIs and MongoDB-backed real-time processing.'
    ],
    stack: ['Java', 'Spring MVC', 'Node.js', 'MongoDB', 'REST API']
  }
];

const courses = [
  {
    icon: 'fa-brands fa-java',
    title: 'Spring Boot Masterclass',
    platform: 'Udemy',
    items: ['Advanced Spring Boot concepts', 'Microservices architecture', 'Security, testing, and performance optimization']
  },
  {
    icon: 'fa-solid fa-dharmachakra',
    title: 'Kubernetes for Developers',
    platform: 'Udemy',
    items: ['Container orchestration', 'Kubernetes architecture', 'CI/CD pipeline integration']
  },
  {
    icon: 'fa-solid fa-robot',
    title: 'Computer Vision and AI',
    platform: 'Udemy',
    items: ['Image processing', 'Deep learning for computer vision', 'Real-world AI applications']
  },
  {
    icon: 'fa-solid fa-brain',
    title: 'Large Language Models',
    platform: 'Udemy',
    items: ['Foundation models', 'Prompt engineering and fine-tuning', 'LLM integration in applications']
  }
];

if (typeof module !== 'undefined') module.exports = { profile, skills, experiences, courses };
