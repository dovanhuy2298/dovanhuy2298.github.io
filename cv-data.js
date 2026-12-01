// Single source of truth for the website and the generated Word/PDF CV.
const profile = {
  name: 'Do Van Huy',
  tagline: 'Fullstack & AI Engineer · Java, Angular, Data pipelines, LLM/RAG',
  summary: 'Fullstack Developer with strong Java/Spring, Angular, DevOps, and AI engineering experience. Experienced in building enterprise platforms, IoT systems, analytics products, and AI-assisted data workflows.',
  email: 'dovanhuy2298@gmail.com',
  phone: '+84 339 948 132',
  phoneHref: '+84339948132',
  location: 'Hanoi, Vietnam',
  github: 'https://github.com/dovanhuy2298',
  linkedin: 'https://linkedin.com/in/dovanhuy2298',
  company: 'DFT Vietnam JSC',
  education: {
    school: 'Academy of Cryptography Techniques',
    degree: 'B.Eng. in Information Security',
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
      { name: 'Java / Spring Boot', si: 'spring', level: 'Expert', stars: 5 },
      { name: 'Angular', si: 'angular', level: 'Advanced', stars: 4 },
      { name: 'NestJS', si: 'nestjs', level: 'Advanced', stars: 4 },
      { name: 'Python', si: 'python', level: 'Advanced', stars: 4 },
      { name: 'HTML / CSS', si: 'html5', level: 'Expert', stars: 5 },
      { name: 'SQL', faIcon: 'fa-solid fa-database', level: 'Advanced', stars: 4 },
      { name: 'Prompt / Skills Engineering', faIcon: 'fa-solid fa-wand-magic-sparkles', level: 'Expert', stars: 5 },
      { name: 'Vibe Coding Agent', faIcon: 'fa-solid fa-robot', level: 'Expert', stars: 5 }
    ]
  },
  {
    name: 'DevOps Skills',
    icon: 'fa-solid fa-server',
    level: 'Deployment, CI/CD, cloud, and container platforms',
    items: [
      { name: 'Docker', si: 'docker', level: 'Advanced', stars: 4 },
      { name: 'Kubernetes', si: 'kubernetes', level: 'Intermediate', stars: 3 },
      { name: 'GitLab CI/CD', si: 'gitlab', level: 'Advanced', stars: 4 },
      { name: 'AWS', si: 'amazonaws', level: 'Intermediate', stars: 3 },
      { name: 'Linux Terminal', si: 'linux', level: 'Advanced', stars: 4 },
      { name: 'Monitoring', faIcon: 'fa-solid fa-chart-line', level: 'Intermediate', stars: 3 }
    ]
  },
  {
    name: 'Other Professional Skills',
    plain: true,
    icon: 'fa-solid fa-people-arrows',
    level: 'Project collaboration, leadership, and delivery',
    items: [
      { name: 'Technical leadership', faIcon: 'fa-solid fa-people-group', level: 'Advanced', stars: 4 },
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
    date: '02/2026 - Present',
    project: 'Intelligent Document Management System',
    highlights: [
      'Developed a full-featured DMS platform covering user, role, department, and document management workflows.',
      'Integrated RAG pipelines to process uploaded documents through OCR, embedding generation, and knowledge-base indexing.',
      'Built LLM-powered chatbot capabilities for document search, summarization, comparison, and contextual question answering.',
      'Implemented multilingual translation features backed by domain-specific dictionaries to improve access to foreign-language documents.',
      'Designed supporting backend services for authentication, object storage, vector retrieval, graph-based knowledge representation, caching, and relational data management.'
    ],
    stack: ['Next.js', 'NestJS', 'MinIO', 'Python', 'Redis', 'PostgreSQL', 'Qdrant', 'Neo4j', 'Keycloak']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Data Engineer / Flink ETL & Kubernetes Deployment Engineer',
    date: '08/2025 - 02/2026',
    project: '4G Datacollect for Telecommunications Enterprise',
    highlights: [
      'Designed and configured Kafka-based ingestion pipelines to collect hundreds of millions of real-time 4G protocol events.',
      'Developed Java 21 Flink ETL jobs to correlate fragmented protocol events into complete 4G communication flows.',
      'Calculated telecom KPIs from reconstructed flows, including setup time, drop rate, success rate, and failure rate across time and base-station area dimensions.',
      'Designed ClickHouse tables and ingestion patterns for high-volume real-time analytical storage.',
      'Owned end-to-end Kubernetes deployment for the full data collection and processing platform.'
    ],
    stack: ['Kafka', 'Apache Flink', 'Java 21', 'ClickHouse', 'PostgreSQL', 'Redis', 'Kubernetes']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Senior Java Developer / AI Engineer',
    date: '03/2025 - 08/2025',
    project: 'Advanced KPI Analytics Chatbot 2.0',
    highlights: [
      'Implemented RAG architecture with LangChain integration.',
      'Developed custom telecom KPI knowledge base and retrieval workflows.',
      'Integrated MCP for accurate real-time data retrieval and API orchestration.',
      'Improved context handling, response relevance, caching, and monitoring.'
    ],
    stack: ['LangChain', 'Vector DB', 'FastAPI', 'MCP', 'Redis']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Senior Java Developer / DevOps & AI Engineer',
    date: '04/2024 - 03/2025',
    project: 'Kizukai - Enterprise AI Analytics Platform',
    highlights: [
      'Architected and deployed scalable AWS infrastructure.',
      'Implemented CI/CD pipelines for microservices deployment.',
      'Developed MetaGPT module for automated Spark ETL code generation.',
      'Built API endpoints and real-time data processing pipelines for AI services.'
    ],
    stack: ['AWS', 'Docker', 'Kubernetes', 'OpenAI API', 'Apache Spark', 'Python', 'FastAPI']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Middle Level Java Developer / Data Engineer',
    date: '01/2024 - 03/2024',
    project: 'Customer Churn Prediction System',
    highlights: [
      'Designed automated ETL pipelines using Apache Airflow.',
      'Built data transformation, cleaning, and AWS S3 storage workflows.',
      'Developed predictive models, feature engineering, training, and evaluation pipeline.'
    ],
    stack: ['Python', 'Apache Airflow', 'AWS S3', 'Scikit-learn', 'Pandas', 'Docker']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Middle Level Java Developer / AI Engineer',
    date: '10/2023 - 12/2023',
    project: 'KPI Analytics Chatbot',
    highlights: [
      'Built custom NLU pipeline using RASA framework.',
      'Implemented fast KPI retrieval and analysis for telecom metrics.',
      'Integrated chatbot with business intelligence systems.'
    ],
    stack: ['RASA', 'Python', 'PostgreSQL', 'FastAPI', 'Docker']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Middle Level Java Developer',
    date: '01/2023 - 05/2023',
    project: 'IoT Platform for Agriculture 2.0',
    highlights: [
      'Led platform upgrade with Angular Material UI/UX improvements.',
      'Implemented interactive maps, reporting dashboards, and alert system.',
      'Optimized database queries, caching, and real-time data synchronization.'
    ],
    stack: ['ThingsBoard', 'Spring Boot', 'PostgreSQL', 'Angular', 'Leaflet Maps']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Junior Java Developer',
    date: '10/2021 - 12/2022',
    project: 'Cloud Camera Platform',
    highlights: [
      'Developed multi-vendor camera integration using ThingsBoard and Spring Boot.',
      'Implemented real-time video streaming with Ant Media Server and WebSocket.',
      'Integrated computer vision features such as face detection, motion alerts, and object tracking.'
    ],
    stack: ['ThingsBoard', 'Spring Boot', 'PostgreSQL', 'Ant Media Server', 'OpenCV']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Junior Java Developer',
    date: '01/2021 - 10/2021',
    project: 'IoT Platform for Aquaculture',
    highlights: [
      'Built scalable IoT monitoring platform using ThingsBoard and Spring Boot.',
      'Developed real-time monitoring UI with Angular and WebSocket.',
      'Integrated IoT sensors and PostgreSQL time-series analytics.'
    ],
    stack: ['ThingsBoard', 'Spring Boot', 'Angular', 'WebSocket', 'PostgreSQL']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Fresher Java Developer',
    date: '11/2019 - 06/2020',
    project: 'Payment Gateway, Fraud Detection, Internal HR System',
    highlights: [
      'Handled high-volume Google Play payment gateway transactions.',
      'Built real-time fraud detection workflow with Node.js and MongoDB.',
      'Developed internal HR system with Spring Boot, Angular, and MariaDB.'
    ],
    stack: ['Spring Boot', 'Angular', 'Node.js', 'MongoDB', 'MariaDB']
  },
  {
    company: 'DFT Vietnam JSC',
    role: 'Java Research Intern',
    date: '09/2019 - 10/2019',
    project: 'Internal Research Web Applications',
    highlights: [
      'Built web applications with Spring MVC and Node.js.',
      'Implemented RESTful APIs and MongoDB-backed real-time processing.'
    ],
    stack: ['Spring MVC', 'Node.js', 'MongoDB', 'REST API']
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
