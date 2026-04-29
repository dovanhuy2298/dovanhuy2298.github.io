tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      boxShadow: {
        soft: '0 20px 60px -35px rgba(15, 23, 42, 0.35)'
      }
    }
  }
};

const skills = [
  {
    name: 'Coding Skills',
    icon: 'fa-solid fa-code',
    level: 'Backend, frontend, data, and AI engineering',
    items: [
      { name: 'Java / Spring Boot', icon: 'spring', level: 'Expert', stars: 5 },
      { name: 'Angular', icon: 'angular', level: 'Advanced', stars: 4 },
      { name: 'NestJS', icon: 'nestjs', level: 'Advanced', stars: 4 },
      { name: 'Python', icon: 'python', level: 'Advanced', stars: 4 },
      { name: 'HTML / CSS', icon: 'html,css', level: 'Expert', stars: 5 },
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
      { name: 'Docker', icon: 'docker', level: 'Advanced', stars: 4 },
      { name: 'Kubernetes', icon: 'kubernetes', level: 'Intermediate', stars: 3 },
      { name: 'GitLab CI/CD', icon: 'gitlab', level: 'Advanced', stars: 4 },
      { name: 'AWS', icon: 'aws', level: 'Intermediate', stars: 3 },
      { name: 'Linux Terminal', icon: 'linux', level: 'Advanced', stars: 4 },
      { name: 'Monitoring', faIcon: 'fa-solid fa-chart-line', level: 'Intermediate', stars: 3 }
    ]
  },
  {
    name: 'Other Professional Skills',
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
      'Implemented RAG architecture with open-source LLAMA model integration.',
      'Developed custom telecom KPI knowledge base and retrieval workflows.',
      'Integrated MCP for accurate real-time data retrieval and API orchestration.',
      'Improved context handling, response relevance, caching, and monitoring.'
    ],
    stack: ['LLAMA', 'LangChain', 'Vector DB', 'FastAPI', 'MCP', 'Redis']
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

function getLevelClass(level) {
  return level.toLowerCase().replace(/\s+/g, '-');
}

function renderSkillIcon(item) {
  if (item.icon) {
    return `<img src="https://skillicons.dev/icons?i=${item.icon}" alt="${item.name}" class="h-7 w-7" loading="lazy" />`;
  }

  return `<i class="${item.faIcon}"></i>`;
}

function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  grid.innerHTML = `
    <div class="col-span-full">
      <div class="mb-4 grid gap-2 rounded-xl border border-border bg-muted/40 p-2 md:grid-cols-3" role="tablist" aria-label="Skill categories">
        ${skills.map((skill, index) => `
          <button class="skill-tab ${index === 0 ? 'is-active' : ''}" type="button" role="tab" aria-selected="${index === 0}" data-skill-tab="${index}">
            <i class="${skill.icon}"></i>
            <span>${skill.name}</span>
          </button>
        `).join('')}
      </div>

      ${skills.map((skill, index) => `
        <article class="skill-panel cv-card p-6 ${index === 0 ? '' : 'hidden'}" data-skill-panel="${index}">
          <p class="mb-5 max-w-2xl text-sm leading-6 text-muted-foreground">${skill.level}</p>
          <div class="grid gap-3 md:grid-cols-2">
            ${skill.items.map(item => `
              <div class="skill-item rounded-xl border border-border bg-muted/40 p-3">
                <div class="flex items-start gap-3">
                  <div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-background text-lg text-primary">
                    ${renderSkillIcon(item)}
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-3">
                      <span class="text-sm font-semibold">${item.name}</span>
                      <span class="level-pill level-${getLevelClass(item.level)}">${item.level}</span>
                    </div>
                    <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-border/70" aria-hidden="true">
                      <div class="skill-meter level-${getLevelClass(item.level)}" style="width: ${item.stars * 20}%"></div>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </article>
      `).join('')}
    </div>
  `;

  grid.querySelectorAll('[data-skill-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const selectedIndex = tab.dataset.skillTab;

      grid.querySelectorAll('[data-skill-tab]').forEach(item => {
        const isActive = item.dataset.skillTab === selectedIndex;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });

      grid.querySelectorAll('[data-skill-panel]').forEach(panel => {
        panel.classList.toggle('hidden', panel.dataset.skillPanel !== selectedIndex);
      });
    });
  });
}

function renderExperiences() {
  const list = document.getElementById('experienceList');
  list.innerHTML = experiences.map((exp, index) => `
    <article class="timeline-item relative flex gap-5">
      <div class="timeline-rail relative hidden sm:flex">
        <div class="timeline-dot mt-7">
          <span>${String(index + 1).padStart(2, '0')}</span>
        </div>
        <div class="timeline-line"></div>
      </div>
      <div class="cv-card timeline-card w-full p-6">
        <div class="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h3 class="text-xl font-bold">${exp.project}</h3>
            <p class="mt-1 font-medium text-primary">${exp.role}</p>
            <p class="mt-1 text-sm text-muted-foreground">${exp.company}</p>
          </div>
          <span class="badge w-fit"><i class="fa-regular fa-calendar"></i>${exp.date}</span>
        </div>
        <ul class="mt-5 list-inside list-disc space-y-2 text-muted-foreground">
          ${exp.highlights.map(item => `<li>${item}</li>`).join('')}
        </ul>
        <div class="mt-5 flex flex-wrap gap-2">
          ${exp.stack.map(tag => `<span class="badge">${tag}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');
}

function renderCourses() {
  const grid = document.getElementById('courseGrid');
  grid.innerHTML = courses.map(course => `
    <article class="cv-card p-6">
      <div class="flex gap-4">
        <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary">
          <i class="${course.icon}"></i>
        </div>
        <div>
          <h3 class="text-lg font-bold">${course.title}</h3>
          <p class="mt-1 text-sm font-medium text-primary">${course.platform}</p>
        </div>
      </div>
      <ul class="mt-5 list-inside list-disc space-y-2 text-muted-foreground">
        ${course.items.map(item => `<li>${item}</li>`).join('')}
      </ul>
    </article>
  `).join('');
}

function setupTheme() {
  const root = document.documentElement;
  const button = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('cv-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    root.classList.add('dark');
    button.innerHTML = '<i class="fa-regular fa-sun"></i>';
  }

  button.addEventListener('click', () => {
    root.classList.toggle('dark');
    const isDark = root.classList.contains('dark');
    localStorage.setItem('cv-theme', isDark ? 'dark' : 'light');
    button.innerHTML = isDark ? '<i class="fa-regular fa-sun"></i>' : '<i class="fa-regular fa-moon"></i>';
  });
}

function setupPrintButton() {
  const button = document.getElementById('printButton');
  button.addEventListener('click', () => window.print());
}

document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderExperiences();
  renderCourses();
  setupTheme();
  setupPrintButton();
});
