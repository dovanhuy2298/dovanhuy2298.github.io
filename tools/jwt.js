(() => {
  const $ = id => document.getElementById(id);
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const HASH = { HS256: 'SHA-256', HS384: 'SHA-384', HS512: 'SHA-512' };

  const b64urlToBytes = s => {
    let b = s.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    return Uint8Array.from(atob(b), c => c.charCodeAt(0));
  };
  const bytesToB64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  const jsonToB64url = obj => bytesToB64url(enc.encode(JSON.stringify(obj)));

  const hmacKey = (alg, secret, usage) =>
    crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: HASH[alg] }, false, [usage]);

  let decoded = null; // { header, payload, signingInput, signature }

  function parse(raw) {
    const token = raw.trim().replace(/^Bearer\s+/i, '');
    const parts = token.split('.');
    if (parts.length !== 3) throw new Error('errFormat');
    try {
      return {
        header: JSON.parse(dec.decode(b64urlToBytes(parts[0]))),
        payload: JSON.parse(dec.decode(b64urlToBytes(parts[1]))),
        signingInput: parts[0] + '.' + parts[1],
        signature: parts[2]
      };
    } catch (e) {
      throw new Error('errJson');
    }
  }

  function relative(seconds) {
    const diff = seconds - Date.now() / 1000;
    const rtf = new Intl.RelativeTimeFormat(Tool.lang(), { numeric: 'auto' });
    const units = [['year', 31536000], ['month', 2592000], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]];
    for (const [unit, size] of units) {
      if (Math.abs(diff) >= size || unit === 'second') return rtf.format(Math.round(diff / size), unit);
    }
  }

  function claimsRows() {
    const now = Date.now() / 1000;
    const p = decoded.payload;
    const rows = [];
    [['iat', 'claimIat'], ['nbf', 'claimNbf'], ['exp', 'claimExp']].forEach(([key, label]) => {
      if (typeof p[key] !== 'number') return;
      let pill = '';
      if (key === 'exp') pill = p.exp < now ? `<span class="pill-bad">${Tool.t('expired')}</span>` : `<span class="pill-ok">${Tool.t('notExpired')}</span>`;
      if (key === 'nbf' && p.nbf > now) pill = `<span class="pill-warn">${Tool.t('notYet')}</span>`;
      rows.push(`<tr class="border-t border-border">
        <td class="py-2 pr-4 font-medium">${key} <span class="text-muted-foreground">· ${Tool.t(label)}</span></td>
        <td class="py-2 pr-4 mono">${new Date(p[key] * 1000).toLocaleString(Tool.lang())}</td>
        <td class="py-2 pr-4 text-muted-foreground">${relative(p[key])}</td>
        <td class="py-2">${pill}</td></tr>`);
    });
    return rows.join('');
  }

  async function verify() {
    const box = $('verifyResult');
    const alg = decoded.header.alg;
    $('secretWrap').classList.toggle('hidden', !HASH[alg]);
    if (alg === 'none') { box.innerHTML = `<span class="pill-warn">${Tool.t('algNone')}</span>`; return; }
    if (!HASH[alg]) { box.innerHTML = `<span class="pill-warn">${Tool.t('verifyUnsupported')} (${alg})</span>`; return; }
    const secret = $('secret').value;
    if (!secret) { box.innerHTML = `<span class="pill-warn">${Tool.t('verifyNeed')}</span>`; return; }
    try {
      const key = await hmacKey(alg, secret, 'verify');
      const ok = await crypto.subtle.verify('HMAC', key, b64urlToBytes(decoded.signature), enc.encode(decoded.signingInput));
      box.innerHTML = ok ? `<span class="pill-ok">${Tool.t('verifyOk')}</span>` : `<span class="pill-bad">${Tool.t('verifyBad')}</span>`;
    } catch (e) {
      box.innerHTML = `<span class="pill-bad">${Tool.t('verifyBad')}</span>`;
    }
  }

  function render() {
    const error = $('error');
    const result = $('result');
    const raw = $('token').value;
    if (!raw.trim()) { error.classList.add('hidden'); result.classList.add('hidden'); decoded = null; return; }
    try {
      decoded = parse(raw);
    } catch (e) {
      decoded = null;
      result.classList.add('hidden');
      error.textContent = Tool.t(e.message);
      error.classList.remove('hidden');
      return;
    }
    error.classList.add('hidden');
    result.classList.remove('hidden');
    $('header').textContent = JSON.stringify(decoded.header, null, 2);
    $('payload').textContent = JSON.stringify(decoded.payload, null, 2);
    $('signature').textContent = decoded.signature || '(empty)';
    const rows = claimsRows();
    $('claimsCard').classList.toggle('hidden', !rows);
    $('claimsBody').innerHTML = rows;
    verify();
  }

  async function sample() {
    const now = Math.floor(Date.now() / 1000);
    const header = { alg: 'HS256', typ: 'JWT' };
    const payload = { sub: '1234567890', name: 'Do Van Huy', role: 'admin', iat: now, exp: now + 3600 };
    const input = jsonToB64url(header) + '.' + jsonToB64url(payload);
    const key = await hmacKey('HS256', 'your-256-bit-secret', 'sign');
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(input)));
    $('token').value = input + '.' + bytesToB64url(sig);
    $('secret').value = 'your-256-bit-secret';
    render();
  }

  Tool.init({
    en: {
      title: 'JWT Decoder & Verifier - Do Van Huy',
      description: 'Decode a JSON Web Token in your browser, read its claims, check expiry and verify HS256/384/512 signatures. Nothing is uploaded.',
      h1: 'JWT Decoder & Verifier',
      intro: 'Paste a JSON Web Token to read its header and claims, see whether it has expired, and verify an HMAC signature with your secret.',
      tokenLabel: 'Encoded token', tokenPh: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...', sample: 'Load sample',
      errFormat: 'This is not a JWT: expected three parts separated by dots.',
      errJson: 'The header or payload is not valid Base64URL-encoded JSON.',
      headerTitle: 'Header', payloadTitle: 'Payload', claimsTitle: 'Time claims', signatureTitle: 'Signature & verification',
      claimIat: 'issued at', claimNbf: 'not before', claimExp: 'expires',
      expired: 'Expired', notExpired: 'Not expired', notYet: 'Not valid yet',
      secretLabel: 'Secret (HS256/384/512)', secretPh: 'your-256-bit-secret',
      verifyOk: 'Signature valid', verifyBad: 'Signature invalid', verifyNeed: 'Enter the secret to verify',
      verifyUnsupported: 'Only HMAC (HS*) can be verified here; RS*/ES* need a public key',
      algNone: 'alg is "none": this token is unsigned'
    },
    vi: {
      title: 'Giải mã & xác minh JWT - Do Van Huy',
      description: 'Giải mã JSON Web Token ngay trên trình duyệt, đọc các claim, kiểm tra hạn dùng và xác minh chữ ký HS256/384/512. Không tải dữ liệu lên đâu cả.',
      h1: 'Giải mã & xác minh JWT',
      intro: 'Dán một JSON Web Token để đọc header và các claim, xem token đã hết hạn chưa, và xác minh chữ ký HMAC bằng secret của bạn.',
      tokenLabel: 'Token đã mã hóa', tokenPh: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...', sample: 'Nạp token mẫu',
      errFormat: 'Đây không phải JWT: cần ba phần cách nhau bởi dấu chấm.',
      errJson: 'Header hoặc payload không phải JSON mã hóa Base64URL hợp lệ.',
      headerTitle: 'Header', payloadTitle: 'Payload', claimsTitle: 'Các claim về thời gian', signatureTitle: 'Chữ ký & xác minh',
      claimIat: 'thời điểm cấp', claimNbf: 'có hiệu lực từ', claimExp: 'hết hạn',
      expired: 'Đã hết hạn', notExpired: 'Còn hạn', notYet: 'Chưa có hiệu lực',
      secretLabel: 'Secret (HS256/384/512)', secretPh: 'your-256-bit-secret',
      verifyOk: 'Chữ ký hợp lệ', verifyBad: 'Chữ ký không hợp lệ', verifyNeed: 'Nhập secret để xác minh',
      verifyUnsupported: 'Ở đây chỉ xác minh được HMAC (HS*); RS*/ES* cần public key',
      algNone: 'alg là "none": token này không có chữ ký'
    },
    onLang: () => { if ($('token')) render(); },
    ready: () => {
      $('token').addEventListener('input', render);
      $('secret').addEventListener('input', () => decoded && verify());
      $('sampleBtn').addEventListener('click', sample);
      document.querySelectorAll('[data-copy]').forEach(btn => Tool.copyButton(btn, () => $(btn.dataset.copy).textContent));
    }
  });
})();
