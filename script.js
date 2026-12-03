// ---------------------------------------------------------------- i18n
const UI = {
  en: {
    navSkills: 'Skills', navExperience: 'Experience', navEducation: 'Education', navCourses: 'Courses', navProjects: 'Side projects',
    projectsSub: 'Small browser-based tools I built for AI, data and backend work.', allTools: 'All tools', openTool: 'Open tool',
    download: 'Download CV', status: 'Open to new opportunities',
    skillsSub: 'Core technologies and practical proficiency.',
    experienceSub: 'Selected work history and key project contributions.',
    coursesSub: 'Focused training across backend, infrastructure, and AI.',
    familiar: 'Familiar', present: 'Present', year: 'yr', years: 'yrs',
    footer: '© 2026 Do Van Huy. All rights reserved.',
    themeAria: 'Toggle dark mode', downloadAria: 'Download CV', langAria: 'Switch language',
    pageTitle: 'Do Van Huy - Fullstack & AI Engineer',
    pageDesc: 'Do Van Huy - Fullstack & AI Engineer. Java, Angular, data pipelines, LLM/RAG. Open to new opportunities.'
  },
  vi: {
    navSkills: 'Kỹ năng', navExperience: 'Kinh nghiệm', navEducation: 'Học vấn', navCourses: 'Khóa học', navProjects: 'Dự án phụ',
    projectsSub: 'Các công cụ nhỏ chạy trên trình duyệt tôi tự làm cho công việc AI, dữ liệu và backend.', allTools: 'Tất cả công cụ', openTool: 'Mở công cụ',
    download: 'Tải CV', status: 'Sẵn sàng đón nhận cơ hội mới',
    skillsSub: 'Các công nghệ cốt lõi và mức độ thành thạo thực tế.',
    experienceSub: 'Quá trình làm việc và các đóng góp chính trong dự án.',
    coursesSub: 'Đào tạo chuyên sâu về backend, hạ tầng và AI.',
    familiar: 'Quen thuộc', present: 'Hiện tại', year: 'năm', years: 'năm',
    footer: '© 2026 Do Van Huy. Bảo lưu mọi quyền.',
    themeAria: 'Bật/tắt chế độ tối', downloadAria: 'Tải CV', langAria: 'Đổi ngôn ngữ',
    pageTitle: 'Do Van Huy - Fullstack & AI Engineer',
    pageDesc: 'Do Van Huy - Fullstack & AI Engineer. Java, Angular, data pipeline, LLM/RAG. Đang sẵn sàng đón nhận cơ hội mới.'
  }
};

let lang = 'en';
let view = { profile, skills, experiences, courses };
const ui = key => UI[lang][key];

function renderProfile() {
  document.getElementById('heroTagline').textContent = view.profile.tagline;
  document.getElementById('heroSummary').textContent = view.profile.summary;
  document.getElementById('heroLocation').textContent = view.profile.location;
  document.getElementById('companyLine').textContent = `${view.profile.company} · 2019 – ${ui('present')}`;
}

function renderEducation() {
  const edu = view.profile.education;
  document.getElementById('educationCard').innerHTML = `
    <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h3 class="text-xl font-medium">${edu.school}</h3>
        <p class="mt-1 text-primary">${edu.degree}</p>
      </div>
      <span class="badge">${edu.date}</span>
    </div>
    <ul class="bullets mt-5">${edu.points.map(point => `<li>${point}</li>`).join('')}</ul>
  `;
}

function renderTools() {
  document.getElementById('toolGrid').innerHTML = toolsList.map(tool => `
    <a href="tools/${tool.file}" class="cv-card block p-6">
      <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><i class="${tool.icon}"></i></div>
      <h3 class="mt-4 text-lg font-medium leading-snug">${tool.title[lang]}</h3>
      <p class="mt-2 text-sm leading-6 text-muted-foreground">${tool.desc[lang]}</p>
      <span class="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">${ui('openTool')} <i class="fa-solid fa-arrow-right text-xs"></i></span>
    </a>`).join('');
}

function applyLanguage() {
  view = lang === 'vi' ? localizeData({ profile, skills, experiences, courses }, vi) : { profile, skills, experiences, courses };

  document.documentElement.lang = lang;
  document.title = ui('pageTitle');
  document.querySelector('meta[name="description"]').setAttribute('content', ui('pageDesc'));
  document.querySelector('meta[property="og:description"]').setAttribute('content', ui('pageDesc'));

  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = ui(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', ui(el.dataset.i18nAria)));
  document.querySelectorAll('[data-lang-opt]').forEach(el => el.classList.toggle('is-active', el.dataset.langOpt === lang));
  document.getElementById('langToggle').setAttribute('aria-label', ui('langAria'));

  renderProfile();
  renderEducation();
  renderSkills();
  renderExperiences(true);
  renderCourses();
  renderTools();
}

function setupLanguage() {
  let saved = null;
  try { saved = localStorage.getItem('cv-lang'); } catch (e) {}
  lang = saved === 'vi' || saved === 'en' ? saved : (navigator.language || '').toLowerCase().startsWith('vi') ? 'vi' : 'en';

  document.getElementById('langToggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'vi' : 'en';
    try { localStorage.setItem('cv-lang', lang); } catch (e) {}
    applyLanguage();
  });
}

function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  grid.innerHTML = view.skills.map(skill => {
    const core = skill.items.filter(item => item.stars >= 4);
    const familiar = skill.items.filter(item => item.stars < 4);
    const glyph = item => skill.plain ? '' : item.si
      ? `<span class="si" style="--icon:url(assets/icons/${item.si}.svg)" aria-hidden="true"></span>`
      : item.faIcon ? `<i class="${item.faIcon} chip-fa" aria-hidden="true"></i>` : '';
    const chips = (list, cls) => list.map(item => `<span class="chip ${cls}">${glyph(item)}${item.name}</span>`).join('');
    const rows = skill.items.some(item => item.years) ? skill.items.map(item => `
      <li class="skill-row">
        <span class="skill-name">${glyph(item)}${item.name}</span>
        <span class="skill-meta">${item.level}<span class="skill-years">${item.years} ${ui(item.years === 1 ? 'year' : 'years')}</span></span>
      </li>`).join('') : '';
    return `
      <article class="cv-card p-6">
        <div class="flex items-center gap-3">
          <i class="${skill.icon} text-primary"></i>
          <h3 class="text-xl font-medium">${skill.name}</h3>
        </div>
        <p class="mt-2 text-sm text-muted-foreground">${skill.level}</p>
        ${rows ? `<ul class="mt-4">${rows}</ul>` : `<div class="mt-5 flex flex-wrap gap-2">${chips(core, 'chip-core')}</div>`}
        ${!rows && familiar.length ? `
          <p class="mb-2 mt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">${ui('familiar')}</p>
          <div class="flex flex-wrap gap-2">${chips(familiar, 'chip-familiar')}</div>` : ''}
      </article>
    `;
  }).join('');
}

const OPEN_EXPERIENCES = 3;

function renderExperiences(keepState = false) {
  const list = document.getElementById('experienceList');
  // Keep what the visitor expanded or collapsed when the language is switched.
  const prev = keepState && list.children.length ? Array.from(list.querySelectorAll('details'), item => item.open) : null;
  list.innerHTML = view.experiences.map((exp, index) => `
    <details class="exp-item"${(prev ? prev[index] : index < OPEN_EXPERIENCES) ? ' open' : ''}>
      <summary class="exp-summary cv-card">
        <div class="min-w-0">
          <h3 class="text-lg font-medium leading-snug">${exp.project}</h3>
          <p class="mt-0.5 text-sm text-primary">${exp.role}</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="badge hidden sm:inline-flex">${exp.date}</span>
          <i class="fa-solid fa-chevron-down exp-chevron text-xs"></i>
        </div>
      </summary>
      <div class="exp-body cv-card -mt-px rounded-t-none border-t-0 pt-4">
        <p class="mb-3 text-sm text-muted-foreground sm:hidden">${exp.date}</p>
        <p class="mb-3 text-sm leading-6 text-muted-foreground">${exp.description}</p>
        <ul class="bullets">
          ${exp.highlights.map(item => `<li>${item}</li>`).join('')}
        </ul>
        <div class="mt-4 flex flex-wrap gap-2">
          ${exp.stack.map(tag => `<span class="badge">${tag}</span>`).join('')}
        </div>
      </div>
    </details>
  `).join('');
}

function renderCourses() {
  const grid = document.getElementById('courseGrid');
  grid.innerHTML = view.courses.map(course => `
    <article class="cv-card p-6">
      <div class="flex items-center gap-4">
        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <i class="${course.icon}"></i>
        </div>
        <div>
          <h3 class="text-lg font-medium leading-tight">${course.title}</h3>
          <p class="text-sm text-muted-foreground">${course.platform}</p>
        </div>
      </div>
      <ul class="bullets mt-4">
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

function setupDownloadMenu() {
  const menu = document.querySelector('.dl-menu');
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.removeAttribute('open');
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.removeAttribute('open')));
}

// Keep Ctrl+P usable: expand every experience for print, then restore the on-screen state.
let openState = [];
window.addEventListener('beforeprint', () => {
  const items = document.querySelectorAll('#experienceList details');
  openState = Array.from(items, item => item.open);
  items.forEach(item => { item.open = true; });
});
window.addEventListener('afterprint', () => {
  document.querySelectorAll('#experienceList details').forEach((item, i) => { item.open = openState[i]; });
});

document.addEventListener('DOMContentLoaded', () => {
  setupLanguage();
  applyLanguage();
  setupTheme();
  setupDownloadMenu();
});
