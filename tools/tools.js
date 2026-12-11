// Shared shell for the tool pages: nav, footer, theme and the vi/en switch.
// Each page calls Tool.init({ en: {...}, vi: {...}, onLang }) with its own strings.
(function () {
  const COMMON = {
    en: {
      back: 'Back to CV', tools: 'Tools', themeAria: 'Toggle dark mode', langAria: 'Switch language',
      privacy: 'Runs entirely in your browser. Nothing you type is sent to a server.',
      footer: '© 2026 Do Van Huy. All rights reserved.', allTools: 'All tools', copy: 'Copy', copied: 'Copied'
    },
    vi: {
      back: 'Về trang CV', tools: 'Công cụ', themeAria: 'Bật/tắt chế độ tối', langAria: 'Đổi ngôn ngữ',
      privacy: 'Chạy hoàn toàn trên trình duyệt của bạn. Không có dữ liệu nào được gửi lên máy chủ.',
      footer: '© 2026 Do Van Huy. Bảo lưu mọi quyền.', allTools: 'Tất cả công cụ', copy: 'Sao chép', copied: 'Đã chép'
    }
  };

  let lang = 'en';
  let page = { en: {}, vi: {} };
  let onLang = null;
  let defaultLang = null;

  const t = key => (page[lang] && page[lang][key]) || COMMON[lang][key] || key;

  function mountShell() {
    const nav = document.getElementById('siteNav');
    if (nav) {
      nav.outerHTML = `
        <nav class="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
          <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <a href="../index.html" class="font-serif text-lg font-medium tracking-tight">Do Van Huy</a>
            <div class="flex items-center gap-2">
              <a class="button button-ghost" href="index.html" data-i18n="tools">Tools</a>
              <a class="button button-ghost hidden sm:inline-flex" href="../index.html"><i class="fa-solid fa-arrow-left"></i><span data-i18n="back">Back to CV</span></a>
              <button id="langToggle" class="button button-outline gap-1.5" type="button">
                <span data-lang-opt="en">EN</span><span class="text-muted-foreground">/</span><span data-lang-opt="vi">VI</span>
              </button>
              <button id="themeToggle" class="button button-outline" type="button"><i class="fa-regular fa-moon"></i></button>
            </div>
          </div>
        </nav>`;
    }
    const footer = document.getElementById('siteFooter');
    if (footer) {
      footer.outerHTML = `
        <footer class="mt-16 border-t border-border bg-muted/30 py-8">
          <div class="mx-auto flex max-w-5xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between">
            <p class="text-sm text-muted-foreground"><i class="fa-solid fa-shield-halved mr-1.5"></i><span data-i18n="privacy"></span></p>
            <p class="text-sm text-muted-foreground" data-i18n="footer"></p>
          </div>
        </footer>`;
    }
  }

  function setupTheme() {
    const root = document.documentElement;
    const button = document.getElementById('themeToggle');
    const icon = () => { button.innerHTML = root.classList.contains('dark') ? '<i class="fa-regular fa-sun"></i>' : '<i class="fa-regular fa-moon"></i>'; };
    icon();
    button.addEventListener('click', () => {
      root.classList.toggle('dark');
      try { localStorage.setItem('cv-theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
      icon();
    });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    if (page[lang].title) document.title = page[lang].title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && page[lang].description) meta.setAttribute('content', page[lang].description);

    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder)));
    document.querySelectorAll('[data-lang-opt]').forEach(el => el.classList.toggle('is-active', el.dataset.langOpt === lang));
    document.getElementById('langToggle').setAttribute('aria-label', t('langAria'));
    document.getElementById('themeToggle').setAttribute('aria-label', t('themeAria'));
    if (onLang) onLang(lang);
  }

  function setupLang() {
    let saved = null;
    try { saved = localStorage.getItem('cv-lang'); } catch (e) {}
    lang = saved === 'vi' || saved === 'en' ? saved : defaultLang ? defaultLang : (navigator.language || '').toLowerCase().startsWith('vi') ? 'vi' : 'en';
    document.getElementById('langToggle').addEventListener('click', () => {
      lang = lang === 'en' ? 'vi' : 'en';
      try { localStorage.setItem('cv-lang', lang); } catch (e) {}
      applyLang();
    });
  }

  // Small helpers the tool pages share.
  function copyButton(button, getText) {
    button.addEventListener('click', async () => {
      const original = button.innerHTML;
      try { await navigator.clipboard.writeText(getText()); button.textContent = t('copied'); }
      catch (e) { button.textContent = '!'; }
      setTimeout(() => { button.innerHTML = original; }, 1200);
    });
  }

  function init(config) {
    page = { en: config.en || {}, vi: config.vi || {} };
    onLang = config.onLang || null;
    defaultLang = config.defaultLang || null;
    const start = () => {
      mountShell();
      setupTheme();
      setupLang();
      applyLang();
      if (config.ready) config.ready();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }

  window.Tool = { init, t, copyButton, lang: () => lang };
})();
