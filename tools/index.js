(() => {
  function render() {
    const lang = Tool.lang();
    document.getElementById('toolGrid').innerHTML = toolsList.map(tool => `
      <a href="${tool.file}" class="cv-card block p-6">
        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><i class="${tool.icon}"></i></div>
        <h2 class="mt-4 text-xl font-medium leading-snug">${tool.title[lang]}</h2>
        <p class="mt-2 text-sm leading-6 text-muted-foreground">${tool.desc[lang]}</p>
        <span class="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">${Tool.t('open')} <i class="fa-solid fa-arrow-right text-xs"></i></span>
      </a>`).join('');
  }

  Tool.init({
    en: {
      title: 'Tools - Do Van Huy',
      description: 'Small browser-based tools: LLM token counter and RAG chunk preview, Kafka sizing calculator, JWT decoder, bcrypt hash generator and a Vietnam 2026 tax calculator.',
      h1: 'Tools',
      intro: 'Small utilities I built, mostly for working on AI, data and backend systems, plus a tax calculator for everyday use. They all run in your browser.',
      open: 'Open tool'
    },
    vi: {
      title: 'Công cụ - Do Van Huy',
      description: 'Các công cụ nhỏ chạy trên trình duyệt: đếm token LLM và xem trước chunk RAG, tính kích thước cụm Kafka, giải mã JWT, tạo hash bcrypt và tính thuế cho người dân theo luật 2026.',
      h1: 'Công cụ',
      intro: 'Những tiện ích nhỏ tôi tự làm, chủ yếu cho công việc với hệ thống AI, dữ liệu và backend, kèm một công cụ tính thuế dùng hằng ngày. Tất cả đều chạy trên trình duyệt của bạn.',
      open: 'Mở công cụ'
    },
    onLang: render
  });
})();
