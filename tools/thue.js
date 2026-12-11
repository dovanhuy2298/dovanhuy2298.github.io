(() => {
  const C = window.ThueCore;
  const $ = id => document.getElementById(id);
  const locale = () => (Tool.lang() === 'vi' ? 'vi-VN' : 'en-US');
  const money = n => Math.round(n).toLocaleString(locale()) + ' ₫';
  const pct = (r, d = 1) => (r * 100).toLocaleString(locale(), { maximumFractionDigits: d }) + '%';
  const val = id => Number(String($(id).value).replace(/\D/g, '')) || 0;
  const row = (label, value, strong) =>
    `<tr class="border-t border-border"><td class="py-2 pr-4 text-muted-foreground">${label}</td><td class="py-2 text-right mono ${strong ? 'font-semibold' : 'font-medium'}">${value}</td></tr>`;
  const fill = (s, map) => Object.keys(map).reduce((acc, k) => acc.split('{' + k + '}').join(map[k]), s);

  // ---------- Excel export data (filled by the calc functions) ----------
  const exportData = {};
  const xn = v => ({ t: 'n', v: Math.round(v), z: '#,##0' });
  const xp = (v, d = 2) => ({ t: 'n', v, z: d ? '0.' + '0'.repeat(d) + '%' : '0%' });
  const xHead = (title) => {
    const t = Tool.t;
    return [[t('xTitle') + ' - ' + title], [t('xDate'), new Date().toLocaleDateString(locale())], []];
  };
  const xFoot = () => [[], [Tool.t('disclaimer')]];

  // ---------- Salary ----------
  function calcSalary() {
    const t = Tool.t;
    const n2g = $('sMode').value === 'n2g';
    $('sAmountL').textContent = n2g ? t('sAmountNet') : t('sAmountGross');
    const hasIns = $('sHasIns').checked;
    $('sInsBox').classList.toggle('hidden', !hasIns);

    const opts = {
      deps: Number($('sDeps').value) || 0,
      resident: $('sRes').value === '1',
      hasInsurance: hasIns,
      region: Number($('sRegion').value),
      insBase: val('sInsBase'),
      exempt: val('sExempt'),
      otherDed: val('sOtherDed')
    };
    const amount = val('sAmount');
    const gross = n2g ? C.grossFromNet(amount, opts) : amount;
    const r = C.salary(Object.assign({}, opts, { gross }));
    const resident = opts.resident;

    $('rNet').textContent = money(r.net);
    $('rTax').textContent = money(r.tax);

    // [label, signed value, strong]
    const lines = [[t('rGross'), r.gross, n2g]];
    if (r.exempt) lines.push([t('rExempt'), -r.exempt]);
    if (hasIns) {
      lines.push([`${t('rBhxh')} (8%)`, -r.ins.bhxh], [`${t('rBhyt')} (1,5%)`, -r.ins.bhyt], [`${t('rBhtn')} (1%)`, -r.ins.bhtn]);
    }
    if (resident) {
      lines.push([t('rPersonal'), -r.personal]);
      if (r.depDed) lines.push([fill(t('rDeps'), { n: opts.deps }), -r.depDed]);
      if (r.otherDed) lines.push([t('rOtherDed'), -r.otherDed]);
    }
    lines.push([t('rTaxable'), r.taxable, true], [resident ? t('rPit') : t('rPitNr'), r.tax, true], [t('rNetFull'), r.net, true]);
    $('sRows').innerHTML = lines.map(([l, v, s]) => row(l, (v < 0 ? '- ' : '') + money(Math.abs(v)), s)).join('');

    const rate = r.gross > 0 ? r.tax / r.gross : 0;
    $('sRate').textContent = fill(t('sRateNote'), { r: pct(rate), y: money(r.net * 12) });

    $('sBracketCard').classList.toggle('hidden', !resident);
    $('sBracketBody').innerHTML = r.rows.map(b => {
      const range = b.to === Infinity ? fill(t('over'), { a: money(b.from) }) : `${money(b.from)} – ${money(b.to)}`;
      const dim = b.base === 0 ? ' class="border-t border-border text-muted-foreground/60"' : ' class="border-t border-border"';
      return `<tr${dim}><td class="py-2 pr-4">${b.index}</td><td class="py-2 pr-4 mono">${range}</td><td class="py-2 pr-4">${pct(b.rate, 0)}</td><td class="py-2 pr-4 mono">${money(b.base)}</td><td class="py-2 mono">${money(b.tax)}</td></tr>`;
    }).join('');

    const yes = hasIns ? t('xYes') : t('xNo');
    const rows = [].concat(
      xHead(t('tabSalary')),
      [[t('xInputs')],
       [t('sModeL'), t(n2g ? 'sModeN' : 'sModeG')],
       [n2g ? t('sAmountNet') : t('sAmountGross'), xn(amount)],
       [t('sDepsL'), opts.deps],
       [t('sResL'), t(resident ? 'sResY' : 'sResN')],
       [t('sHasInsL'), yes]],
      hasIns ? [[t('sRegionL'), t('region' + opts.region)], [t('sInsBaseL'), xn(opts.insBase || r.gross)]] : [],
      [[t('sExemptL'), xn(opts.exempt)], [t('sOtherDedL'), xn(opts.otherDed)], [], [t('results')]],
      lines.map(([l, v]) => [l, xn(v)]),
      resident ? [[], [t('sBrackets')], [t('bBand'), t('xFrom'), t('xTo'), t('bRate'), t('bBase'), t('bTax')]].concat(
        r.rows.map(b => [b.index, xn(b.from), b.to === Infinity ? '' : xn(b.to), xp(b.rate, 0), xn(b.base), xn(b.tax)])) : [],
      xFoot()
    );
    exportData.salary = { rows, file: t('xFileSalary'), sheet: t('tabSalary') };
  }

  // ---------- Household business ----------
  function calcBiz() {
    const t = Tool.t;
    const group = $('bGroup').value;
    const gr = C.LAW.business.groups[group];
    $('bGroupRates').textContent = fill(t('groupRates'), { vat: pct(gr.vat), pit: pct(gr.pit) });

    const r = C.business({ revenue: val('bRev'), group, expenses: val('bExp') });
    const B = C.LAW.business;
    const status = $('bStatus');
    const lines = []; // [label, value, strong, mark]
    let note = '';

    if (r.exempt) {
      status.innerHTML = `<span class="pill-ok"><i class="fa-solid fa-circle-check"></i>${fill(t('bExempt'), { a: money(B.exemptRevenue) })}</span>`;
      $('bTotal').textContent = money(0);
      $('bEff').textContent = '0%';
      $('bRows').innerHTML = '';
      note = t('bExemptNote');
      $('bNote').textContent = note;
    } else {
      status.innerHTML = `<span class="pill-warn"><i class="fa-solid fa-circle-info"></i>${fill(t('bTaxable'), { a: money(B.exemptRevenue) })}</span>`;
      lines.push([`${t('bVat')} (${pct(r.group.vat)} × ${t('bRevShort')})`, r.vat]);
      if (r.revenue <= B.profitBand1) {
        lines.push([`${t('bPitA')} (${pct(r.group.pit)} × (${t('bRevShort')} − ${money(B.exemptRevenue)}))`, r.pitRevenue, r.chosen === 'revenue', r.chosen === 'revenue']);
        lines.push([`${t('bPitB')} (${pct(r.profitRate, 0)} × (${t('bRevShort')} − ${t('bCosts')}))`, r.pitProfit, r.chosen === 'profit', r.chosen === 'profit']);
        note = t(r.chosen === 'revenue' ? 'bNoteA' : 'bNoteB');
      } else {
        lines.push([`${t('bPitB')} (${pct(r.profitRate, 0)} × (${t('bRevShort')} − ${t('bCosts')}))`, r.pitProfit, true]);
        note = t('bNoteMust');
      }
      const total = r.vat + r.pit;
      lines.push([t('bPitPay'), r.pit, true], [t('bTotalL'), total, true]);
      if (group === 'agent') note += ' ' + t('bAgentNote');
      $('bRows').innerHTML = lines.map(([l, v, s, m]) => row(l, money(v) + (m ? ' ✓' : ''), s)).join('');
      $('bTotal').textContent = money(total);
      $('bEff').textContent = pct(r.revenue ? total / r.revenue : 0, 2);
      $('bNote').textContent = note;
    }

    const total = r.exempt ? 0 : r.vat + r.pit;
    const rows = [].concat(
      xHead(t('tabBiz')),
      [[t('xInputs')],
       [t('bRevL') + ' (' + t('perYear') + ')', xn(r.revenue)],
       [t('bGroupL'), t('g' + group.charAt(0).toUpperCase() + group.slice(1))],
       [t('bExpL') + ' (' + t('perYear') + ')', xn(val('bExp'))],
       [], [t('results')]],
      r.exempt ? [[fill(t('bExempt'), { a: money(B.exemptRevenue) })]] : lines.map(([l, v, s, m]) => [l + (m ? ' ✓' : ''), xn(v)]),
      [[t('bEffL'), xp(r.revenue ? total / r.revenue : 0)], [], [note]],
      xFoot()
    );
    exportData.biz = { rows, file: t('xFileBiz'), sheet: t('tabBiz') };
  }

  // ---------- Other income ----------
  function calcOther() {
    const t = Tool.t;
    const kind = $('oKind').value;
    $('oAmountL').textContent = t(kind === 'invest' ? 'oAmountIncome' : 'oAmountPrice');
    $('oCostBox').classList.toggle('hidden', kind !== 'capital');
    const r = C.other(kind, val('oAmount'), val('oCost'));
    $('oTax').textContent = money(r.tax);
    $('oRate').textContent = pct(r.rate, 2);
    let note = t('note_' + kind);
    if (kind === 'capital') note = t(val('oCost') > 0 ? 'note_capital_profit' : 'note_capital_gross');
    $('oNote').textContent = note;

    const rows = [].concat(
      xHead(t('tabOther')),
      [[t('xInputs')],
       [t('oKindL'), t('k' + kind.charAt(0).toUpperCase() + kind.slice(1))],
       [t(kind === 'invest' ? 'oAmountIncome' : 'oAmountPrice'), xn(val('oAmount'))]],
      kind === 'capital' ? [[t('oCostL'), xn(val('oCost'))]] : [],
      [[], [t('results')], [t('rTaxL'), xn(r.tax)], [t('oRateL'), xp(r.rate)], [], [note]],
      xFoot()
    );
    exportData.other = { rows, file: t('xFileOther'), sheet: t('tabOther') };
  }

  const calcAll = () => { calcSalary(); calcBiz(); calcOther(); };

  // ---------- Excel export (SheetJS, loaded on first click) ----------
  let xlsxLoading = null;
  function loadXlsx() {
    if (window.XLSX) return Promise.resolve();
    if (!xlsxLoading) {
      xlsxLoading = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
        s.onload = resolve;
        s.onerror = () => { xlsxLoading = null; reject(new Error('load')); };
        document.head.appendChild(s);
      });
    }
    return xlsxLoading;
  }

  async function exportExcel(tab, button) {
    const label = button.querySelector('span');
    const original = label.textContent;
    try {
      label.textContent = '...';
      await loadXlsx();
      calcAll();
      const d = exportData[tab];
      const ws = XLSX.utils.aoa_to_sheet(d.rows);
      const widest = d.rows.reduce((m, r) => Math.max(m, String(r[0] ?? '').length), 0);
      ws['!cols'] = [{ wch: Math.min(Math.max(widest, 24), 70) }, { wch: 22 }, { wch: 22 }, { wch: 10 }, { wch: 22 }, { wch: 18 }];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, d.sheet.slice(0, 31));
      XLSX.writeFile(wb, d.file + '.xlsx');
      label.textContent = original;
    } catch (e) {
      label.textContent = Tool.t('xError');
      setTimeout(() => { label.textContent = original; }, 2500);
    }
  }

  // Money inputs: show thousand separators while typing, keep the caret in place.
  function bindMoney(el) {
    el.addEventListener('input', () => {
      const caret = el.selectionStart;
      const digitsBefore = el.value.slice(0, caret).replace(/\D/g, '').length;
      const digits = el.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
      el.value = digits ? Number(digits).toLocaleString('vi-VN') : '';
      let pos = 0, seen = 0;
      while (pos < el.value.length && seen < digitsBefore) { if (/\d/.test(el.value[pos])) seen++; pos++; }
      el.setSelectionRange(pos, pos);
    });
  }

  function showTab(name) {
    document.querySelectorAll('[data-panel]').forEach(p => p.classList.toggle('hidden', p.id !== 'tab-' + name));
    document.querySelectorAll('[data-tab]').forEach(b => {
      const on = b.dataset.tab === name;
      b.classList.toggle('button-primary', on);
      b.classList.toggle('button-outline', !on);
      b.setAttribute('aria-selected', on);
    });
  }

  Tool.init({
    defaultLang: 'vi',
    vi: {
      title: 'Thuế đơn giản cho người dân 2026 - Do Van Huy',
      description: 'Tính thuế TNCN từ tiền lương (gross/net), thuế hộ kinh doanh và thuế thu nhập khác theo luật Việt Nam 2026. Chạy trên trình duyệt, không gửi dữ liệu.',
      h1: 'Thuế đơn giản cho người dân',
      intro: 'Tính nhanh thuế thu nhập cá nhân từ tiền lương, thuế của hộ kinh doanh và thuế các khoản thu nhập khác, dành cho người lao động và cá nhân không có kế toán riêng.',
      legal: 'Cập nhật theo Luật 109/2025/QH15 (hiệu lực 1/7/2026, áp dụng kỳ tính thuế 2026), Nghị quyết 110/2025/UBTVQH15, Nghị định 68/2026/NĐ-CP và 141/2026/NĐ-CP.',
      btnExport: 'Xuất Excel', xFrom: 'Từ (₫)', xTo: 'Đến (₫)', xTitle: 'Thuế đơn giản 2026', xDate: 'Ngày tính', xInputs: 'Thông tin đầu vào', xYes: 'Có', xNo: 'Không', xError: 'Không tải được thư viện Excel',
      xFileSalary: 'thue-tien-luong-2026', xFileBiz: 'thue-ho-kinh-doanh-2026', xFileOther: 'thue-thu-nhap-khac-2026',
      tabSalary: 'Tiền lương', tabBiz: 'Hộ kinh doanh', tabOther: 'Thu nhập khác',
      perMonth: 'tháng', perYear: 'năm', results: 'Kết quả',
      sInputs: 'Thông tin lương', sModeL: 'Cách tính', sModeG: 'Từ lương Gross sang Net', sModeN: 'Từ lương Net sang Gross',
      sAmountGross: 'Lương Gross (tổng thu nhập)', sAmountNet: 'Lương Net mong muốn',
      sDepsL: 'Số người phụ thuộc', sResL: 'Cư trú', sResY: 'Cá nhân cư trú', sResN: 'Không cư trú (thuế 20%)',
      sHasInsL: 'Có đóng BHXH, BHYT, BHTN bắt buộc', sRegionL: 'Vùng (để tính trần BHTN)',
      region1: 'Vùng I (5.310.000 ₫)', region2: 'Vùng II (4.730.000 ₫)', region3: 'Vùng III (4.140.000 ₫)', region4: 'Vùng IV (3.700.000 ₫)',
      sInsBaseL: 'Lương đóng bảo hiểm (₫/tháng)', sInsBasePh: 'Để trống = bằng lương Gross',
      sMore: 'Tùy chọn nâng cao',
      sExemptL: 'Thu nhập được miễn thuế trong Gross (₫/tháng)', sExemptHint: 'Ví dụ: phần tiền làm thêm giờ, làm đêm, ăn trưa trong mức được miễn.',
      sOtherDedL: 'Giảm trừ khác (₫/tháng)', sOtherDedHint: 'Từ thiện, nhân đạo, khuyến học, quỹ hưu trí tự nguyện... theo hướng dẫn của Chính phủ.',
      rNetL: 'Lương Net (thực nhận)', rTaxL: 'Thuế phải nộp',
      rGross: 'Lương Gross', rExempt: 'Thu nhập miễn thuế', rBhxh: 'BHXH', rBhyt: 'BHYT', rBhtn: 'BHTN',
      rPersonal: 'Giảm trừ bản thân', rDeps: 'Giảm trừ {n} người phụ thuộc', rOtherDed: 'Giảm trừ khác',
      rTaxable: 'Thu nhập tính thuế', rPit: 'Thuế TNCN', rPitNr: 'Thuế TNCN (20%)', rNetFull: 'Lương Net',
      sRateNote: 'Thuế bằng {r} lương Gross. Thực nhận khoảng {y} mỗi năm (chưa tính thưởng, tháng 13).',
      sBrackets: 'Chi tiết biểu thuế lũy tiến 5 bậc (theo tháng)', bBand: 'Bậc', bRange: 'Thu nhập tính thuế', bRate: 'Thuế suất', bBase: 'Phần thu nhập trong bậc', bTax: 'Thuế',
      over: 'Trên {a}',
      bInputs: 'Thông tin kinh doanh', bRevL: 'Doanh thu', bGroupL: 'Ngành nghề', bExpL: 'Chi phí hợp lý',
      bExpHint: 'Chỉ dùng khi tính thuế theo lợi nhuận (có hóa đơn, chứng từ; chi từ 5 triệu trở lên phải qua ngân hàng).',
      gGoods: 'Phân phối, bán lẻ hàng hóa', gProduce: 'Sản xuất, vận tải, dịch vụ gắn với hàng hóa, xây dựng có bao thầu nguyên vật liệu',
      gService: 'Dịch vụ, xây dựng không bao thầu nguyên vật liệu', gOther: 'Hoạt động kinh doanh khác',
      gRental: 'Cho thuê tài sản (nhà, mặt bằng...)', gAgent: 'Đại lý bảo hiểm, xổ số, bán hàng đa cấp',
      groupRates: 'Tỷ lệ trên doanh thu: GTGT {vat}, TNCN {pit}.',
      bExempt: 'Doanh thu ≤ {a}/năm: không phải nộp thuế GTGT và TNCN',
      bExemptNote: 'Vẫn cần thông báo doanh thu hằng năm cho cơ quan thuế. Nếu bán qua sàn thương mại điện tử, hãy cộng doanh thu của mọi kênh để xét ngưỡng.',
      bTaxable: 'Doanh thu > {a}/năm: phải nộp thuế',
      bVat: 'Thuế GTGT', bRevShort: 'doanh thu', bCosts: 'chi phí',
      bPitA: 'TNCN cách 1: theo tỷ lệ trên doanh thu', bPitB: 'TNCN theo lợi nhuận', bPitPay: 'Thuế TNCN phải nộp', bTotalL: 'Tổng thuế GTGT + TNCN', bEffL: 'Thuế / doanh thu',
      bNoteA: 'Cách tính theo doanh thu đang có lợi hơn. Đã chọn phương pháp nào thì giữ tối thiểu 2 năm.',
      bNoteB: 'Cách tính theo lợi nhuận đang có lợi hơn nhưng cần sổ sách, hóa đơn chứng từ đầy đủ. Đã chọn phương pháp nào thì giữ tối thiểu 2 năm.',
      bNoteMust: 'Doanh thu trên 3 tỷ đồng bắt buộc tính TNCN theo lợi nhuận (17% đến 50 tỷ, 20% trên 50 tỷ).',
      bAgentNote: 'Chưa tính GTGT cho nhóm này, hãy hỏi cơ quan thuế.',
      oInputs: 'Thu nhập khác', oKindL: 'Loại thu nhập',
      kRealEstate: 'Chuyển nhượng bất động sản', kSecurities: 'Chuyển nhượng chứng khoán', kInvest: 'Đầu tư vốn (cổ tức, lãi cho vay)', kCapital: 'Chuyển nhượng phần vốn góp',
      oAmountPrice: 'Giá chuyển nhượng', oAmountIncome: 'Khoản thu nhập nhận được', oCostL: 'Giá vốn / giá mua (nếu xác định được)',
      oCostHint: 'Để trống nếu không xác định được giá mua, khi đó tính 2% giá chuyển nhượng.',
      oRateL: 'Thuế suất áp dụng',
      note_realEstate: 'Thuế TNCN 2% trên giá chuyển nhượng mỗi lần chuyển nhượng. Chưa gồm lệ phí trước bạ, và không áp dụng cho trường hợp được miễn (ví dụ nhà ở duy nhất giữa vợ chồng, cha mẹ con).',
      note_securities: '0,1% trên giá chuyển nhượng mỗi lần bán, kể cả khi lỗ.',
      note_invest: '5% trên cổ tức, lãi cho vay nhận được. Lãi tiền gửi ngân hàng được miễn thuế.',
      note_capital_profit: '20% trên phần chênh lệch giữa giá chuyển nhượng và giá vốn (chưa trừ chi phí chuyển nhượng hợp lệ).',
      note_capital_gross: '2% trên giá chuyển nhượng khi không xác định được giá mua.',
      rules: 'Quy tắc đang áp dụng',
      r1: 'Giảm trừ bản thân 15,5 triệu/tháng, mỗi người phụ thuộc 6,2 triệu/tháng. Biểu thuế lũy tiến 5 bậc: 5%, 10%, 20%, 30%, 35% với các mốc thu nhập tính thuế 10, 30, 60, 100 triệu/tháng.',
      r2: 'Bảo hiểm bắt buộc phía người lao động: BHXH 8%, BHYT 1,5% (trần 20 lần lương cơ sở 2,34 triệu = 46,8 triệu), BHTN 1% (trần 20 lần lương tối thiểu vùng).',
      r3: 'Cá nhân không cư trú chịu thuế 20% trên thu nhập từ tiền lương, không được giảm trừ.',
      r4: 'Hộ kinh doanh, cá nhân kinh doanh: doanh thu từ 1 tỷ đồng/năm trở xuống không chịu GTGT và không nộp TNCN (Nghị định 141/2026/NĐ-CP, áp dụng từ 1/1/2026). Thuế khoán và lệ phí môn bài đã bãi bỏ từ 1/1/2026.',
      r5: 'Doanh thu trên 1 đến 3 tỷ đồng: chọn một trong hai cách, TNCN = tỷ lệ theo ngành × (doanh thu - 1 tỷ), hoặc 15% × (doanh thu - chi phí). Trên 3 đến 50 tỷ: 17% trên lợi nhuận. Trên 50 tỷ: 20%.',
      r6: 'Tỷ lệ trên doanh thu: phân phối hàng hóa GTGT 1%, TNCN 0,5%; sản xuất, vận tải, xây dựng có bao thầu 3% và 1,5%; dịch vụ 5% và 2%; ngành khác 2% và 1%; cho thuê tài sản, đại lý bảo hiểm, xổ số, đa cấp TNCN 5%.',
      disclaimer: 'Công cụ chỉ mang tính tham khảo, không phải tư vấn thuế. Một số điểm (giảm trừ từ thiện, giáo dục, y tế, GTGT của đại lý, cho thuê tài sản, trường hợp được miễn) còn chờ hướng dẫn hoặc cần kiểm tra theo hoàn cảnh cụ thể. Số liệu được tổng hợp từ nhiều nguồn báo chí và tư vấn thuế, hãy đối chiếu văn bản gốc hoặc hỏi cơ quan thuế khi kê khai thật.'
    },
    en: {
      title: 'Simple Tax for Individuals (Vietnam 2026) - Do Van Huy',
      description: 'Calculate Vietnamese personal income tax on salary (gross/net), household business tax and other income under the 2026 rules. Runs in your browser.',
      h1: 'Simple Tax for Individuals',
      intro: 'Quickly estimate personal income tax on salary, household business tax and tax on other income, for employees and individuals without a dedicated accountant.',
      legal: 'Based on Law 109/2025/QH15 (effective 1 Jul 2026, applied to the 2026 tax period), Resolution 110/2025/UBTVQH15, Decrees 68/2026/NĐ-CP and 141/2026/NĐ-CP.',
      btnExport: 'Export Excel', xFrom: 'From (₫)', xTo: 'To (₫)', xTitle: 'Simple Tax 2026', xDate: 'Date', xInputs: 'Inputs', xYes: 'Yes', xNo: 'No', xError: 'Could not load the Excel library',
      xFileSalary: 'tax-salary-2026', xFileBiz: 'tax-household-business-2026', xFileOther: 'tax-other-income-2026',
      tabSalary: 'Salary', tabBiz: 'Household business', tabOther: 'Other income',
      perMonth: 'month', perYear: 'year', results: 'Results',
      sInputs: 'Salary details', sModeL: 'Direction', sModeG: 'Gross to Net', sModeN: 'Net to Gross',
      sAmountGross: 'Gross salary (total income)', sAmountNet: 'Desired net salary',
      sDepsL: 'Dependents', sResL: 'Residency', sResY: 'Resident', sResN: 'Non-resident (20% flat)',
      sHasInsL: 'Pays mandatory social, health and unemployment insurance', sRegionL: 'Region (for unemployment cap)',
      region1: 'Region I (5,310,000 ₫)', region2: 'Region II (4,730,000 ₫)', region3: 'Region III (4,140,000 ₫)', region4: 'Region IV (3,700,000 ₫)',
      sInsBaseL: 'Insurance salary (₫/month)', sInsBasePh: 'Empty = same as gross',
      sMore: 'Advanced options',
      sExemptL: 'Tax-exempt part of gross (₫/month)', sExemptHint: 'For example overtime, night work and lunch allowance within the exempt limit.',
      sOtherDedL: 'Other deductions (₫/month)', sOtherDedHint: 'Charity, humanitarian, education promotion, voluntary pension... as set by the Government.',
      rNetL: 'Net salary (take-home)', rTaxL: 'Tax payable',
      rGross: 'Gross salary', rExempt: 'Tax-exempt income', rBhxh: 'Social insurance', rBhyt: 'Health insurance', rBhtn: 'Unemployment insurance',
      rPersonal: 'Personal deduction', rDeps: 'Deduction for {n} dependents', rOtherDed: 'Other deductions',
      rTaxable: 'Taxable income', rPit: 'Personal income tax', rPitNr: 'Personal income tax (20%)', rNetFull: 'Net salary',
      sRateNote: 'Tax is {r} of gross. About {y} take-home per year (bonuses and a 13th month not included).',
      sBrackets: 'Progressive tax breakdown, 5 brackets (monthly)', bBand: 'Bracket', bRange: 'Taxable income', bRate: 'Rate', bBase: 'Income in bracket', bTax: 'Tax',
      over: 'Over {a}',
      bInputs: 'Business details', bRevL: 'Revenue', bGroupL: 'Business line', bExpL: 'Deductible expenses',
      bExpHint: 'Only used for the profit method (needs invoices and documents; payments of 5 million or more go through a bank).',
      gGoods: 'Goods distribution and retail', gProduce: 'Manufacturing, transport, services tied to goods, construction supplying materials',
      gService: 'Services, construction without supplying materials', gOther: 'Other business activities',
      gRental: 'Property rental (house, premises...)', gAgent: 'Insurance, lottery and multi-level marketing agents',
      groupRates: 'Rates on revenue: VAT {vat}, PIT {pit}.',
      bExempt: 'Revenue ≤ {a}/year: no VAT and no personal income tax',
      bExemptNote: 'You still notify annual revenue to the tax office. If you sell on e-commerce platforms, add up revenue from every channel to test the threshold.',
      bTaxable: 'Revenue > {a}/year: tax is payable',
      bVat: 'VAT', bRevShort: 'revenue', bCosts: 'expenses',
      bPitA: 'PIT option 1: rate on revenue', bPitB: 'PIT on profit', bPitPay: 'Personal income tax payable', bTotalL: 'Total VAT + PIT', bEffL: 'Tax / revenue',
      bNoteA: 'The revenue method is cheaper. Whichever method you pick, keep it for at least 2 years.',
      bNoteB: 'The profit method is cheaper but needs complete books, invoices and documents. Whichever method you pick, keep it for at least 2 years.',
      bNoteMust: 'Above 3 billion ₫ revenue the profit method is mandatory (17% up to 50 billion, 20% above).',
      bAgentNote: 'VAT is not included for this group; ask the tax office.',
      oInputs: 'Other income', oKindL: 'Type of income',
      kRealEstate: 'Real estate transfer', kSecurities: 'Securities transfer', kInvest: 'Capital investment (dividends, loan interest)', kCapital: 'Capital contribution transfer',
      oAmountPrice: 'Transfer price', oAmountIncome: 'Income received', oCostL: 'Cost / purchase price (if known)',
      oCostHint: 'Leave empty if the purchase price cannot be determined; 2% of the transfer price applies.',
      oRateL: 'Rate applied',
      note_realEstate: '2% of the transfer price per transfer. Registration fees are extra, and exempt cases (for example the only home between spouses or parent and child) are not handled.',
      note_securities: '0.1% of the transfer price on each sale, even at a loss.',
      note_invest: '5% on dividends and loan interest received. Bank deposit interest is exempt.',
      note_capital_profit: '20% of the gain between the transfer price and cost (valid transfer expenses not deducted here).',
      note_capital_gross: '2% of the transfer price when the purchase price cannot be determined.',
      rules: 'Rules applied',
      r1: 'Personal deduction 15.5 million per month, 6.2 million per dependent per month. Five progressive brackets: 5%, 10%, 20%, 30%, 35% with taxable income limits of 10, 30, 60 and 100 million per month.',
      r2: 'Employee-side mandatory insurance: social 8%, health 1.5% (cap 20 times the 2.34 million base salary = 46.8 million), unemployment 1% (cap 20 times regional minimum wage).',
      r3: 'Non-residents pay 20% on salary income with no deductions.',
      r4: 'Household and individual businesses: revenue up to 1 billion ₫ per year pays no VAT and no personal income tax (Decree 141/2026/NĐ-CP, from 1 Jan 2026). Lump-sum tax and the business licence fee ended on 1 Jan 2026.',
      r5: 'Revenue above 1 and up to 3 billion ₫: choose PIT = industry rate × (revenue - 1 billion), or 15% × (revenue - expenses). Above 3 and up to 50 billion: 17% on profit. Above 50 billion: 20%.',
      r6: 'Rates on revenue: goods distribution VAT 1%, PIT 0.5%; manufacturing, transport, construction with materials 3% and 1.5%; services 5% and 2%; other 2% and 1%; property rental and insurance, lottery, MLM agents PIT 5%.',
      disclaimer: 'For reference only, not tax advice. Some items (charity, education and medical deductions, agent VAT, property rental, exempt cases) await guidance or depend on your circumstances. Figures were compiled from several news and tax-advisory sources, so check the original legal text or ask the tax office before a real filing.'
    },
    onLang: () => { if ($('sAmount')) calcAll(); },
    ready: () => {
      document.querySelectorAll('[data-money]').forEach(bindMoney);
      document.querySelectorAll('[data-calc]').forEach(el => {
        el.addEventListener('input', calcAll);
        el.addEventListener('change', calcAll);
      });
      document.querySelectorAll('[data-export]').forEach(b => b.addEventListener('click', () => exportExcel(b.dataset.export, b)));
      document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));
      calcAll();
    }
  });
})();
