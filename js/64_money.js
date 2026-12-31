/* GJ App 5.5 (round 151, owner 31 Dec 2026): "My money" - only the owner. The figure on top, what is missing before it is exact, and the boxes to
   fill it in. A price saves itself when the owner leaves the box or presses Enter. Nothing of this page is kept on the device. */
'use strict';
Object.assign(T, {
  moTitle: 'My money', moExact: 'Your exact money today', moSoFar: 'Counted so far', moNotExact: 'Not exact yet. Finish the steps below and this becomes your exact figure.', moIsExact: 'Everything is filled in. This figure is exact by your records.',
  moLaptops: 'Laptops ({n})', moGREADY: 'Ready to sell', moGREPAIR: 'Repair and checking', moGOUTSIDE: 'Outside', moGUSE: 'In shop use', moParts: 'Parts', moAcc: 'Accessories', moHave: 'Cash, bank and other', moDue: 'Customers have to pay', moAssets: 'Everything you have', moTake: 'Other people have to pay you', moStUd: 'Write down whom you have to pay and who has to pay you', moStUdOld: 'Check the udhaar list', moOwe: 'Udhaar, loans and dues', moAdv: 'Booking advances taken', moNet: 'Left after paying everyone', moLeftLine: 'After loans and dues: {n}', moLost: '{n} missing laptops, {v}, are not counted.', moNoPrice: '{n} without price',
  moSteps: 'To get the exact figure', moStLap: 'Enter the price of {n} laptops', moStPart: 'Enter the price of {n} parts', moStAcc: 'Enter the price of {n} accessories', moStNew: 'Fill in {n} amounts (cash, bank, deposit)', moStOld: 'Update: {names}', moFill: 'Fill in',
  moTLap: 'Laptops', moTPart: 'Parts', moTAcc: 'Accessories', moTOwn: 'Cash and bank', moFMiss: 'Price missing ({n})', moFAll: 'All ({n})', moFSold: 'Sold without price ({n})', moFind: 'GJ number or model', moHowLap: 'Type what you paid for the laptop. It saves by itself. Press Enter for the next one. Got it free? Type 1.', moHowPart: 'One price for each kind. It goes on every part of that kind that has no price.', moHowAcc: 'Price of one piece. The number of pieces comes from the accessories list.', moHowOwn: 'Only you can see these amounts. Type 0 if there is nothing.',
  moPaid: 'Price paid', moSame: 'Same model was {rate}', moSameP: 'Same kind was {rate}', moUse: 'Use {rate}', moSaving: 'Saving…', moSaved: 'Saved', moFail: 'Not saved: {msg}', moRetry: 'Try again', moLow: '{rate} looks very low. Is it right?', moHigh: '{rate} looks very high. Is it right?', moYes: 'Yes, save {rate}', moMore: 'Same price for {n} more {title}', moDoneAll: 'All prices are filled in.', moNoMatch: 'Nothing found.', moPcs: 'Pieces: {n}', moSoldLine: 'Sold {date} for {price}', moArr: 'came {date}', moFrom: 'from {name}',
  moYouHave: 'What you have', moYouOwe: 'What you have to pay', moAsOn: 'as on {date}', moNotFilled: 'Not filled in', moOldAmt: 'Old, please update', moAdd: 'Add another', moAddName: 'Name', moAddKind: 'Kind', moAmount: 'Amount', moRemove: 'Remove', moRemoveAsk: 'Remove "{name}" from this page?', moLeft: '{n} prices are not saved yet.'
});
function moneyPage(root, arg) {
  const state = { d: null, tab: ['laptops', 'parts', 'acc', 'own'].indexOf(arg) >= 0 ? arg : 'laptops', filter: 'miss', q: '' }, queue = new Map(), saved = new Map(); let timer = 0, sending = false, again = 0, seq = 0;
  const head = h('div', { id: 'moHead' }), tabs = h('div', { class: 'tabs', role: 'tablist' }), pane = h('div', { id: 'moPane' });
  append(root, [head, tabs, pane]); head.appendChild(skeleton(3));
  const alive = () => root.isConnected && head.isConnected, dirty = () => { S.dirty = queue.size > 0 || sending; };
  async function pull(first) {
    const my = ++seq, r = await api('own.money', {}); if (!alive() || my !== seq) return;
    if (!r.ok) { if (first) { clear(head).appendChild(errorCard(r.msg, () => pull(true))); } return; }
    state.d = r; drawHead(); if (first) { drawTabs(); drawPane(); } else drawTabs();
  }
  const line = (l, v, sub, cls) => h('div', { class: 'mo-line' + (cls ? ' ' + cls : '') }, h('span', null, l, sub ? h('small', { text: sub }) : null), h('b', { text: v }));
  function drawHead() {
    const d = state.d, L1 = d.laptops, g = L1.groups, todo = k => d.items.filter(i => i.todo === k), names = a => a.map(i => i.name).join(', '), steps = [];
    if (L1.missing) steps.push([fmt(T.moStLap, { n: L1.missing }), 'laptops']); if (d.parts.missing) steps.push([fmt(T.moStPart, { n: d.parts.missing }), 'parts']); if (d.acc.missing) steps.push([fmt(T.moStAcc, { n: d.acc.missing }), 'acc']);
    if (todo('NEW').length) steps.push([fmt(T.moStNew, { n: todo('NEW').length }), 'own']); if (todo('OLD').length) steps.push([fmt(T.moStOld, { names: names(todo('OLD')) }), 'own']);
    if (d.udhaar.todo) steps.push([d.udhaar.todo === 'NEW' ? T.moStUd : T.moStUdOld, '#udhaar']);
    clear(head); append(head, [h('div', { class: 'card mo-sum' + (d.exact ? ' exact' : '') }, h('p', { class: 'mo-cap', text: d.exact ? T.moExact : T.moSoFar }), h('p', { class: 'mo-big', id: 'moNet', text: money(d.assets) }), d.owe || d.advances.value || d.udhaar.give ? h('p', { class: 'mo-left', text: fmt(T.moLeftLine, { n: money(d.net) }) }) : null, h('p', { class: 'mo-why', text: d.exact ? T.moIsExact : T.moNotExact }),
      line(fmt(T.moLaptops, { n: L1.n }), money(L1.value), L1.missing ? fmt(T.moNoPrice, { n: L1.missing }) : ''), h('div', { class: 'mo-sub' }, ['READY', 'REPAIR', 'OUTSIDE', 'USE'].filter(k => g[k].n).map(k => line(T['moG' + k] + ' (' + g[k].n + ')', money(g[k].v)))),
      line(T.moParts, money(d.parts.value), d.parts.missing ? fmt(T.moNoPrice, { n: d.parts.missing }) : ''), line(T.moAcc, money(d.acc.value)), line(T.moHave, money(d.have)), d.due.bills + d.due.jobs > 0 ? line(T.moDue, money(d.due.bills + d.due.jobs)) : null,
      d.udhaar.take ? line(T.moTake, money(d.udhaar.take)) : null, line(T.moAssets, money(d.assets), '', 'tot'), line(T.moOwe, money(-d.owe - d.udhaar.give)), d.advances.value ? line(T.moAdv, money(-d.advances.value)) : null, line(T.moNet, money(d.net), '', 'tot'), L1.lost.n ? h('p', { class: 'muted', text: fmt(T.moLost, { n: L1.lost.n, v: money(L1.lost.v) }) }) : null),
      steps.length ? h('div', { class: 'card', id: 'moSteps' }, h('h2', { class: 'card-title', text: T.moSteps }), steps.map(s => h('div', { class: 'mo-step' }, h('span', { text: s[0] }), btn(T.moFill, () => { if (s[1] === '#udhaar') { go('udhaar'); return; } state.tab = s[1]; state.filter = 'miss'; state.q = ''; drawTabs(); drawPane(); tabs.scrollIntoView({ block: 'start' }); const i = $('input', pane); if (i && s[1] === 'laptops') { const f = $('.mo-in', pane); if (f) f.focus({ preventScroll: true }); } }, 'sm', { 'data-go': s[1] })))) : null]);
  }
  function drawTabs() {
    clear(tabs); const d = state.d;
    [['laptops', T.moTLap, d.laptops.missing], ['parts', T.moTPart, d.parts.missing], ['acc', T.moTAcc, d.acc.missing], ['own', T.moTOwn, d.items.filter(i => i.todo).length]].forEach(t => tabs.appendChild(h('button', { type: 'button', class: 'tab', role: 'tab', 'aria-selected': state.tab === t[0] ? 'true' : 'false', 'data-tab': t[0], onclick: () => { state.tab = t[0]; drawTabs(); drawPane(); } }, t[1] + (t[2] ? ' (' + t[2] + ')' : ''))));
  }
  /* ---- saving by itself ---- */
  function put(key, job) { queue.set(key, job); job.say('saving'); dirty(); clearTimeout(timer); timer = setTimeout(flush, 900); }
  async function flush() {
    if (sending || !queue.size) return; sending = true; const batch = [...queue.entries()].slice(0, 40); batch.forEach(b => queue.delete(b[0])); dirty();
    let r; try { r = await api('own.prices', { rows: batch.map(b => b[1].row) }); } catch (e) { r = { ok: false, msg: T.errUnexpected }; }
    const by = {}; if (r.ok) (r.results || []).forEach(x => { by[x.id] = x; });
    batch.forEach(([k, j]) => { if (queue.has(k)) return; const x = r.ok ? by[j.id] : null; if (x && x.ok) { saved.set(k, j.row.rate); j.say('saved'); } else j.say('fail', (x && x.msg) || r.msg || T.errUnexpected); });
    sending = false; dirty(); if (queue.size) flush(); else { clearTimeout(again); again = setTimeout(() => { if (alive() && !queue.size && !sending) pull(false); }, 700); }
  }
  /* one price box. o: key, id, title, sub, extra, rate, hint, row(rate), same() = other empty boxes of the same model */
  const boxes = new Map();
  function priceRow(o) {
    const now = saved.has(o.key) ? saved.get(o.key) : o.rate, inp = h('input', { type: 'text', inputmode: 'numeric', class: 'mo-in', 'aria-label': T.moPaid + ' ' + o.id, placeholder: T.rs, maxlength: 10, autocomplete: 'off', value: now ? grp(now) : '', enterkeyhint: 'next' }), st = h('div', { class: 'mo-st', 'aria-live': 'polite' });
    let last = now ? Number(now) : 0;
    const el = h('div', { class: 'mo-row', dataset: { row: o.key } }, h('div', { class: 'mo-what' }, h('b', { text: o.title }), h('span', { class: 'muted', text: o.sub }), o.extra || null, st), h('div', { class: 'mo-box' }, inp));
    const say = (k, msg) => { clear(st); el.classList.toggle('done', k === 'saved');
      if (k === 'saving') st.appendChild(h('span', { class: 'muted', text: T.moSaving }));
      if (k === 'fail') append(st, [h('span', { class: 'mo-bad', text: fmt(T.moFail, { msg }) }), btn(T.moRetry, () => { last = 0; take(true); }, 'sec sm')]);
      if (k === 'saved') { st.appendChild(h('span', { class: 'mo-ok', text: '✓ ' + T.moSaved })); const more = o.same ? o.same().filter(b => b.key !== o.key && b.empty()) : []; if (more.length) st.appendChild(btn(fmt(T.moMore, { n: more.length, title: o.model }), () => { const v = last; more.forEach(b => b.fill(v)); say('saved'); }, 'sec sm', { 'data-more': o.key })); }
      if (!k) hint(); };
    const hint = () => { clear(st); if (o.hint && !inp.value) append(st, [h('span', { class: 'muted', text: fmt(o.part ? T.moSameP : T.moSame, { rate: money(o.hint.rate) }) }), btn(fmt(T.moUse, { rate: money(o.hint.rate) }), () => { inp.value = grp(o.hint.rate); take(true); }, 'sec sm', { 'data-use': o.key })]); };
    function take(sure) {
      const n = Number(digits(inp.value)) || 0; if (!n) { if (last) inp.value = grp(last); say(''); if (last) say('saved'); return; } if (n === last) return;
      const low = n > 1 && (o.hint ? n < o.hint.rate * 0.4 : n < (o.min || 0)), high = o.hint ? n > o.hint.rate * 2.5 : n > (o.max || 9999999);
      if (!sure && (low || high)) { clear(st); append(st, [h('span', { class: 'mo-bad', text: fmt(low ? T.moLow : T.moHigh, { rate: money(n) }) }), btn(fmt(T.moYes, { rate: money(n) }), () => take(true), 'sm')]); return; }
      last = n; put(o.key, { id: o.id, row: o.row(n), say });
    }
    inp.addEventListener('input', () => { const v = grp(digits(inp.value).replace(/\D/g, '').slice(0, 7)); if (inp.value !== v) inp.value = v; });
    inp.addEventListener('change', () => take(false));
    inp.addEventListener('keydown', e => { if (e.key !== 'Enter') return; e.preventDefault(); const all = $$('.mo-in', pane), i = all.indexOf(inp), nx = all.slice(i + 1).find(x => !x.value) || all[i + 1]; if (nx) nx.focus(); else inp.blur(); });
    boxes.set(o.key, { key: o.key, empty: () => !inp.value && inp.isConnected, fill: v => { inp.value = grp(v); take(true); } });
    if (saved.has(o.key)) { el.classList.add('done'); st.appendChild(h('span', { class: 'mo-ok', text: '✓ ' + T.moSaved })); } else hint();
    const q = queue.get(o.key); if (q) { q.say = say; inp.value = grp(q.row.rate); last = q.row.rate; say('saving'); }
    return el;
  }
  const shortCpu = s => { const m = /\b(i[3579]-?\s?\w+|Ryzen \d(?: PRO)? \w+|M\d(?: Pro| Max)?\b)/i.exec(String(s || '')); return m ? m[1] : String(s || ''); };
  const dt = x => (x ? fmtDate(x) : '');
  function lapRow(r, same) {
    const sold = r.soldOn !== undefined, sub = [r.id, shortCpu(r.cpu), r.spec].filter(Boolean).join(' · '), more = sold ? fmt(T.moSoldLine, { date: dt(r.soldOn), price: money(r.price) }) : [lbl('STATUS', r.status), r.dealer ? fmt(T.moFrom, { name: r.dealer }) : '', r.arrivedOn ? fmt(T.moArr, { date: dt(r.arrivedOn) }) : ''].filter(Boolean).join(' · ');
    return priceRow({ key: r.id, id: r.id, title: r.title, model: r.title, sub, extra: h('span', { class: 'muted', text: more }), rate: r.rate, hint: r.hint, min: 500, max: 200000, row: n => ({ kind: 'GJ', id: r.id, rate: n }), same: () => same.filter(x => x.key === r.key).map(x => boxes.get(x.id)).filter(Boolean) });
  }
  function drawPane() {
    clear(pane); boxes.clear(); const d = state.d;
    if (state.tab === 'own') { drawOwn(); return; }
    pane.appendChild(h('p', { class: 'intro', text: state.tab === 'laptops' ? T.moHowLap : (state.tab === 'parts' ? T.moHowPart : T.moHowAcc) }));
    const list = h('div', { class: 'card mo-list' }), fill = (rows, mk, none) => { clear(list); if (!rows.length) list.appendChild(h('p', { class: 'empty', text: none })); rows.forEach(r => list.appendChild(mk(r))); };
    if (state.tab === 'parts') { pane.appendChild(list); fill(d.partRows, p => priceRow({ key: 'PT:' + p.key, id: p.ids[0], title: p.title, sub: fmt(T.moPcs, { n: p.n }), part: true, hint: p.hint, min: 50, max: 60000, row: n => ({ kind: 'PT', ids: p.ids, rate: n }) }), T.moDoneAll); return; }
    if (state.tab === 'acc') { pane.appendChild(list); fill(d.accRows, a => priceRow({ key: 'AC:' + a.itemId, id: a.itemId, title: a.title, sub: fmt(T.moPcs, { n: a.n }), rate: a.rate, max: 20000, row: n => ({ kind: 'AC', id: a.itemId, rate: n }) }), T.moNoMatch); return; }
    const miss = d.rows.filter(r => !r.rate), sets = { miss, all: d.rows, sold: d.sold }, segs = h('div', { class: 'tabs mo-seg' }), find = h('input', { type: 'search', id: 'moFind', placeholder: T.moFind, 'aria-label': T.moFind, value: state.q, autocomplete: 'off' });
    [['miss', T.moFMiss], ['all', T.moFAll], ['sold', T.moFSold]].forEach(f => { if (f[0] === 'sold' && !d.sold.length) return; segs.appendChild(h('button', { type: 'button', class: 'tab', 'data-f': f[0], 'aria-pressed': state.filter === f[0] ? 'true' : 'false', 'aria-selected': state.filter === f[0] ? 'true' : 'false', text: fmt(f[1], { n: sets[f[0]].length }), onclick: () => { state.filter = f[0]; drawPane(); } })); });
    const draw = () => { boxes.clear(); const q = state.q.trim().toUpperCase(), num = /^\d+$/.test(q), base = sets[state.filter], exact = num ? base.filter(r => Number(r.id.slice(3)) === Number(q)) : [], rows = exact.length ? exact : (q ? base.filter(r => (r.id + ' ' + r.title + ' ' + r.cpu).toUpperCase().indexOf(q) >= 0) : base.slice());
      if (state.filter === 'miss') { const n = {}; rows.forEach(r => { n[r.key] = (n[r.key] || 0) + 1; }); rows.sort((a, b) => (b.hint ? 1 : 0) - (a.hint ? 1 : 0) || n[b.key] - n[a.key] || (a.key < b.key ? -1 : (a.key > b.key ? 1 : (a.id < b.id ? -1 : 1)))); }
      fill(rows, r => lapRow(r, rows), q ? T.moNoMatch : T.moDoneAll); };
    find.addEventListener('input', () => { state.q = find.value; draw(); }); append(pane, [segs, find, list]); draw();
  }
  /* ---- cash, bank, loans ---- */
  function drawOwn() {
    const d = state.d; pane.appendChild(h('p', { class: 'intro', text: T.moHowOwn }));
    [['HAVE', T.moYouHave], ['OWE', T.moYouOwe]].forEach(k => { const c = h('div', { class: 'card mo-list' }, h('h2', { class: 'card-title', text: k[1] })); d.items.filter(i => i.kind === k[0]).forEach(i => c.appendChild(ownRow(i))); c.appendChild(btn(T.moAdd, () => addOwn(k[0]), 'sec', { 'data-add': k[0] })); pane.appendChild(c); });
  }
  function ownRow(i) {
    const inp = h('input', { type: 'text', inputmode: 'numeric', class: 'mo-in', 'aria-label': i.name, placeholder: T.rs, maxlength: 10, autocomplete: 'off', value: i.amount === null ? '' : (i.amount === 0 ? '0' : grp(i.amount)), 'data-own': i.key || i.rowId }), st = h('div', { class: 'mo-st', 'aria-live': 'polite' }); let was = inp.value, busy = false;
    const base = () => { clear(st); append(st, [i.todo === 'NEW' ? h('span', { class: 'pill warn', text: T.moNotFilled }) : (i.todo === 'OLD' ? h('span', { class: 'pill warn', text: T.moOldAmt }) : null), i.on && i.amount !== null ? h('span', { class: 'muted', text: fmt(T.moAsOn, { date: dt(i.on) }) }) : null, btn(T.moRemove, async () => { if (!(await confirmBox(fmt(T.moRemoveAsk, { name: i.name }), { yes: T.moRemove, danger: true }))) return; const r = await api('own.itemSave', { key: i.key, rowId: i.rowId, remove: 'Y' }); if (!r.ok) { notify(r.msg, 'bad'); return; } await pull(false); if (alive() && state.tab === 'own') drawPane(); }, 'ghost sm', { 'aria-label': T.moRemove + ' ' + i.name })]); };
    async function save(force) {
      const v = inp.value.trim(); if (busy || v === '' || (v === was && !force)) { if (v === '' && was !== '') inp.value = was; return; }
      busy = true; S.dirty = true; clear(st).appendChild(h('span', { class: 'muted', text: T.moSaving })); const r = await api('own.itemSave', { key: i.key, rowId: i.rowId, amount: Number(digits(v)) || 0 }); busy = false; dirty();
      if (!r.ok) { clear(st); append(st, [h('span', { class: 'mo-bad', text: fmt(T.moFail, { msg: r.msg }) }), btn(T.moRetry, () => save(true), 'sec sm')]); return; }
      was = v; i.rowId = r.rowId; i.amount = Number(digits(v)) || 0; i.todo = ''; i.on = todayISO(); base(); st.prepend(h('span', { class: 'mo-ok', text: '✓ ' + T.moSaved })); if (inp.value.trim() !== v) { save(); return; } pull(false);
    }
    inp.addEventListener('input', () => { const n = digits(inp.value).replace(/\D/g, '').slice(0, 7), v = n === '' ? '' : (Number(n) === 0 ? '0' : grp(n)); if (inp.value !== v) inp.value = v; });
    inp.addEventListener('change', () => save()); inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const all = $$('.mo-in', pane), nx = all[all.indexOf(inp) + 1]; if (nx) nx.focus(); else inp.blur(); } });
    base(); return h('div', { class: 'mo-row' }, h('div', { class: 'mo-what' }, h('b', { text: i.name }), st), h('div', { class: 'mo-box' }, inp));
  }
  const addOwn = kind => actionDialog({ title: T.moAdd, submit: T.save, fields: [{ k: 'name', l: T.moAddName, req: true, max: 60 }, { k: 'amount', l: T.moAmount, t: 'money', req: true, min: 0 }], build: v => ({ name: v.name, kind, amount: v.amount }), run: d => api('own.itemSave', d), refresh: false, ok: () => T.moSaved, after: async () => { await pull(false); if (alive() && state.tab === 'own') drawPane(); } });
  S.refresh = () => pull(!state.d); pull(true);
}
VIEWS.money = { title: T.moTitle, perm: () => has('own.money') && isAdmin(), render(root, arg) { viewHead(root, T.moTitle); moneyPage(root, arg); } };
