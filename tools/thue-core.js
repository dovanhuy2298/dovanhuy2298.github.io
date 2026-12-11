// Pure tax rules for the "Thuế đơn giản" tool (no DOM). Vietnam, 2026.
// Sources: Luật 109/2025/QH15 (PIT, effective 1/7/2026, applied from tax period 2026),
// Nghị quyết 110/2025/UBTVQH15 (deductions), Nghị định 68/2026/NĐ-CP and 141/2026/NĐ-CP
// (household / individual business), Nghị định 293/2025/NĐ-CP (regional minimum wage).
(function (root) {
  const LAW = {
    personalDeduction: 15500000,   // per month
    dependentDeduction: 6200000,   // per dependent per month
    // [upper bound of taxable income per month, rate]
    brackets: [[10e6, 0.05], [30e6, 0.10], [60e6, 0.20], [100e6, 0.30], [Infinity, 0.35]],
    nonResidentRate: 0.20,
    insurance: { bhxh: 0.08, bhyt: 0.015, bhtn: 0.01 },
    baseSalary: 2340000,           // lương cơ sở; BHXH/BHYT cap = 20x
    capMultiplier: 20,
    regionMinWage: { 1: 5310000, 2: 4730000, 3: 4140000, 4: 3700000 },
    business: {
      exemptRevenue: 1e9,          // <= 1 tỷ/year: no VAT, no PIT (NĐ 141/2026)
      profitBand1: 3e9,
      profitBand2: 50e9,
      profitRates: { mid: 0.15, high: 0.17, top: 0.20 }, // 1-3 tỷ (optional), 3-50 tỷ, >50 tỷ
      // vat / pit rates on revenue by industry group
      groups: {
        goods:    { vat: 0.01, pit: 0.005 },
        produce:  { vat: 0.03, pit: 0.015 },
        service:  { vat: 0.05, pit: 0.02 },
        other:    { vat: 0.02, pit: 0.01 },
        rental:   { vat: 0.05, pit: 0.05 },
        agent:    { vat: 0,    pit: 0.05 }
      }
    },
    other: { realEstate: 0.02, securities: 0.001, invest: 0.05, capitalProfit: 0.20, capitalGross: 0.02 }
  };

  const pos = n => (Number.isFinite(n) && n > 0 ? n : 0);

  function progressive(taxable) {
    let prev = 0, total = 0;
    const rows = [];
    LAW.brackets.forEach(([upper, rate], i) => {
      const inBand = Math.max(0, Math.min(taxable, upper) - prev);
      rows.push({ index: i + 1, from: prev, to: upper, rate, base: inBand, tax: inBand * rate });
      total += inBand * rate;
      prev = upper;
    });
    return { total, rows };
  }

  function insurance(base, region) {
    const capSocial = LAW.baseSalary * LAW.capMultiplier;
    const capUnemp = (LAW.regionMinWage[region] || LAW.regionMinWage[1]) * LAW.capMultiplier;
    const bhxh = Math.min(base, capSocial) * LAW.insurance.bhxh;
    const bhyt = Math.min(base, capSocial) * LAW.insurance.bhyt;
    const bhtn = Math.min(base, capUnemp) * LAW.insurance.bhtn;
    return { bhxh, bhyt, bhtn, total: bhxh + bhyt + bhtn, capSocial, capUnemp };
  }

  // o: { gross, insBase (optional, 0 = gross), resident, deps, region, hasInsurance, exempt, otherDed }
  function salary(o) {
    const gross = pos(o.gross);
    const exempt = Math.min(pos(o.exempt), gross);
    const deps = Math.max(0, Math.floor(o.deps || 0));
    const base = pos(o.insBase) || gross;
    const ins = o.hasInsurance === false ? { bhxh: 0, bhyt: 0, bhtn: 0, total: 0 } : insurance(base, o.region || 1);
    const personal = o.resident === false ? 0 : LAW.personalDeduction;
    const depDed = o.resident === false ? 0 : deps * LAW.dependentDeduction;
    const otherDed = o.resident === false ? 0 : pos(o.otherDed);
    let taxable, tax, rows = [];
    if (o.resident === false) {
      taxable = Math.max(0, gross - exempt);
      tax = taxable * LAW.nonResidentRate;
    } else {
      taxable = Math.max(0, gross - exempt - ins.total - personal - depDed - otherDed);
      const p = progressive(taxable);
      tax = p.total; rows = p.rows;
    }
    return { gross, exempt, ins, personal, depDed, otherDed, taxable, tax, rows, net: gross - ins.total - tax };
  }

  // Find the gross that produces a wanted net (net is monotonic in gross).
  function grossFromNet(net, o) {
    const target = pos(net);
    let lo = target, hi = Math.max(target * 3, 1e6);
    const f = g => salary(Object.assign({}, o, { gross: g })).net;
    while (f(hi) < target && hi < 1e13) hi *= 2;
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (f(mid) < target) lo = mid; else hi = mid;
    }
    return Math.round(hi);
  }

  // o: { revenue (per year), group, expenses (per year) }
  function business(o) {
    const B = LAW.business;
    const revenue = pos(o.revenue), expenses = pos(o.expenses);
    const g = B.groups[o.group] || B.groups.goods;
    const res = { revenue, group: g, exempt: revenue <= B.exemptRevenue, vat: 0, pitRevenue: null, pitProfit: null, profitRate: 0, chosen: null, pit: 0 };
    if (res.exempt) return res;

    res.vat = revenue * g.vat;
    const profit = Math.max(0, revenue - expenses);
    if (revenue <= B.profitBand1) {
      res.profitRate = B.profitRates.mid;
      res.pitRevenue = g.pit * (revenue - B.exemptRevenue);
      res.pitProfit = profit * res.profitRate;
      res.chosen = res.pitRevenue <= res.pitProfit ? 'revenue' : 'profit';
    } else {
      res.profitRate = revenue <= B.profitBand2 ? B.profitRates.high : B.profitRates.top;
      res.pitProfit = profit * res.profitRate;
      res.chosen = 'profit';
    }
    res.pit = res.chosen === 'revenue' ? res.pitRevenue : res.pitProfit;
    return res;
  }

  // kind: realEstate | securities | invest | capital ; amount = price / income, cost = purchase price (capital only)
  function other(kind, amount, cost) {
    const a = pos(amount), c = pos(cost), R = LAW.other;
    switch (kind) {
      case 'realEstate': return { rate: R.realEstate, base: a, tax: a * R.realEstate };
      case 'securities': return { rate: R.securities, base: a, tax: a * R.securities };
      case 'invest':     return { rate: R.invest, base: a, tax: a * R.invest };
      case 'capital':
        if (c > 0) { const profit = Math.max(0, a - c); return { rate: R.capitalProfit, base: profit, tax: profit * R.capitalProfit }; }
        return { rate: R.capitalGross, base: a, tax: a * R.capitalGross };
      default: return { rate: 0, base: 0, tax: 0 };
    }
  }

  const api = { LAW, progressive, insurance, salary, grossFromNet, business, other };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ThueCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
