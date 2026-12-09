(() => {
  const $ = id => document.getElementById(id);
  const lib = () => window.bcrypt || (window.dcodeIO && window.dcodeIO.bcrypt);
  const bytes = s => new TextEncoder().encode(s).length;

  const hashAsync = (password, cost, onProgress) => new Promise((resolve, reject) =>
    lib().hash(password, cost, (err, hash) => (err ? reject(err) : resolve(hash)), onProgress));
  const compareAsync = (password, hash) => new Promise((resolve, reject) =>
    lib().compare(password, hash, (err, ok) => (err ? reject(err) : resolve(ok))));

  function setLength() {
    $('costValue').textContent = $('cost').value;
    const n = Number($('cost').value);
    $('costWarn').classList.toggle('hidden', n < 13);
    $('costInfo').textContent = Tool.t('costInfo').replace('{n}', (2 ** n).toLocaleString(Tool.lang()));
  }

  function checkLimit(inputId, warnId) {
    $(warnId).classList.toggle('hidden', bytes($(inputId).value) <= 72);
  }

  function describe(hash) {
    // $2b$10$<22 char salt><31 char hash>
    const m = /^\$(2[abxy])\$(\d{2})\$([./A-Za-z0-9]{22})([./A-Za-z0-9]{31})$/.exec(hash.trim());
    if (!m) return '';
    return `<dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
      <dt class="text-muted-foreground">${Tool.t('version')}</dt><dd class="mono">$${m[1]}$</dd>
      <dt class="text-muted-foreground">${Tool.t('costLabel')}</dt><dd class="mono">${Number(m[2])}</dd>
      <dt class="text-muted-foreground">${Tool.t('salt')}</dt><dd class="mono break-all">${m[3]}</dd>
      <dt class="text-muted-foreground">${Tool.t('digest')}</dt><dd class="mono break-all">${m[4]}</dd></dl>`;
  }

  async function generate() {
    const out = $('hashOut');
    const btn = $('hashBtn');
    if (!lib()) { out.textContent = Tool.t('libError'); return; }
    btn.disabled = true;
    $('hashStatus').textContent = Tool.t('working');
    const started = performance.now();
    try {
      const hash = await hashAsync($('password').value, Number($('cost').value), p => {
        $('hashStatus').textContent = `${Tool.t('working')} ${Math.round(p * 100)}%`;
      });
      out.textContent = hash;
      $('hashParts').innerHTML = describe(hash);
      $('hashResult').classList.remove('hidden');
      $('hashStatus').textContent = Tool.t('tookMs').replace('{ms}', Math.round(performance.now() - started).toLocaleString(Tool.lang()));
    } catch (e) {
      $('hashStatus').textContent = String(e.message || e);
    } finally {
      btn.disabled = false;
    }
  }

  async function check() {
    const box = $('verifyResult');
    if (!lib()) { box.innerHTML = `<span class="pill-bad">${Tool.t('libError')}</span>`; return; }
    const hash = $('verifyHash').value.trim();
    if (!/^\$2[abxy]\$\d{2}\$.{53}$/.test(hash)) { box.innerHTML = `<span class="pill-warn">${Tool.t('badHash')}</span>`; return; }
    $('verifyBtn').disabled = true;
    box.innerHTML = `<span class="text-sm text-muted-foreground">${Tool.t('working')}</span>`;
    try {
      const ok = await compareAsync($('verifyPassword').value, hash);
      box.innerHTML = ok ? `<span class="pill-ok">${Tool.t('match')}</span>` : `<span class="pill-bad">${Tool.t('noMatch')}</span>`;
    } catch (e) {
      box.innerHTML = `<span class="pill-bad">${Tool.t('badHash')}</span>`;
    } finally {
      $('verifyBtn').disabled = false;
    }
  }

  Tool.init({
    en: {
      title: 'bcrypt Hash & Verify - Do Van Huy',
      description: 'Generate bcrypt password hashes with a chosen cost factor and check a password against a bcrypt hash, all in your browser.',
      h1: 'bcrypt Hash & Verify',
      intro: 'Create a bcrypt hash with the cost factor you choose, or check whether a password matches an existing hash.',
      hashTitle: 'Generate a hash', verifyTitle: 'Check a password',
      passwordLabel: 'Password', costTitle: 'Cost factor',
      costInfo: 'Each +1 doubles the work: {n} rounds.', costWarn: 'High cost values can take many seconds in a browser.',
      generate: 'Generate hash', working: 'Working...', tookMs: 'Done in {ms} ms',
      version: 'Version', costLabel: 'Cost', salt: 'Salt (22 chars)', digest: 'Digest (31 chars)',
      limitWarn: 'bcrypt only uses the first 72 bytes of a password; the rest is ignored.',
      hashLabel: 'bcrypt hash', check: 'Check', match: 'Match: the password is correct', noMatch: 'No match',
      badHash: 'That does not look like a valid bcrypt hash.', libError: 'The bcrypt library failed to load. Check your connection and reload.'
    },
    vi: {
      title: 'Tạo & kiểm tra hash bcrypt - Do Van Huy',
      description: 'Tạo hash mật khẩu bcrypt với cost tùy chọn và kiểm tra mật khẩu có khớp với hash bcrypt không, hoàn toàn trên trình duyệt.',
      h1: 'Tạo & kiểm tra hash bcrypt',
      intro: 'Tạo hash bcrypt với cost bạn chọn, hoặc kiểm tra một mật khẩu có khớp với hash đã có hay không.',
      hashTitle: 'Tạo hash', verifyTitle: 'Kiểm tra mật khẩu',
      passwordLabel: 'Mật khẩu', costTitle: 'Cost factor',
      costInfo: 'Mỗi lần +1 là gấp đôi khối lượng tính: {n} vòng.', costWarn: 'Cost cao có thể mất nhiều giây trên trình duyệt.',
      generate: 'Tạo hash', working: 'Đang xử lý...', tookMs: 'Xong trong {ms} ms',
      version: 'Phiên bản', costLabel: 'Cost', salt: 'Salt (22 ký tự)', digest: 'Digest (31 ký tự)',
      limitWarn: 'bcrypt chỉ dùng 72 byte đầu của mật khẩu; phần còn lại bị bỏ qua.',
      hashLabel: 'Hash bcrypt', check: 'Kiểm tra', match: 'Khớp: mật khẩu đúng', noMatch: 'Không khớp',
      badHash: 'Chuỗi này không giống một hash bcrypt hợp lệ.', libError: 'Không tải được thư viện bcrypt. Kiểm tra kết nối và tải lại trang.'
    },
    onLang: () => { if ($('cost')) setLength(); },
    ready: () => {
      $('cost').addEventListener('input', setLength);
      $('password').addEventListener('input', () => checkLimit('password', 'limitWarn1'));
      $('verifyPassword').addEventListener('input', () => checkLimit('verifyPassword', 'limitWarn2'));
      $('hashBtn').addEventListener('click', generate);
      $('verifyBtn').addEventListener('click', check);
      Tool.copyButton($('copyHash'), () => $('hashOut').textContent);
      setLength();
    }
  });
})();
