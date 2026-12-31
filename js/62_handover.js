/* GJ App 5.4 (round 150, owner 31 Dec 2026): "Quick work" - one simple page for the manager (and the owner). Type a number: the buttons show what
   can be done with that laptop. Below it: what the staff could not do, then every repair laptop. No scan and no reasons are asked. */
'use strict';
Object.assign(T, {
  hoTitle: 'Quick work', hoIntro: 'Type a GJ or RJ number, then tap what you want to do. No scan and no reason is needed.', hoSearch: 'GJ or RJ number, customer, mobile or bill', hoNone: 'No repair laptop is waiting.', hoNoMatch: 'Nothing found. Check the number, or type the customer\'s name or mobile.', hoFind: 'Find', hoStuckHead: 'Staff could not do this', hoJobsHead: 'Repair laptops in the shop',
  dkSELL: 'Sell', dkRETURN: 'Customer returned it', dkREPLACE: 'Replace it', dkTO_REPAIR: 'Move to Repair', dkTO_SALES: 'Move to Sales', dkREADY: 'Mark ready', dkOUT: 'Send to outside repair', dkBACK: 'It is back', dkDELIVER: 'Deliver', dkPAY: 'Take payment', dkCOLLECT: 'Collect balance', dkHANDED: 'Customer took it', dkAPPROVALS: 'Open approvals', dkOUTSIDE: 'Open Outside', dkOPEN: 'Details',
  dkWAITING: 'A request for this laptop is waiting for a decision. Decide it first.', dkOWNER: 'Only the owner can change this laptop now (missing or in shop use).', dkDEALER: 'This laptop is with a dealer. Close it under Outside.', dkWhere: 'at {n}', dkSaleLine: 'Sold to {customer} on {date} for {price}, bill {bill}',
  dkPrice: 'Selling price', dkBill: 'Bill no. (blank = later)', dkPaidNow: 'Paid now (blank = full amount)', dkKit: 'Given with the laptop', dkRefund: 'Money given back', dkRefundBy: 'Given back by', dkWhy: 'What is wrong? (optional)', dkWork: 'What needs to be done? (optional)', dkPartner: 'Which repairer', dkCost: 'Repairer charged (blank = nothing)', dkCostHow: 'Paid by', dkReadyNow: 'It is ready, put it in Sales', dkGo: 'Save', dkGoFp: '{what} with fingerprint', dkDone: '{id}: {what} saved.', dkAmt: 'Amount', dkMode: 'Paid by', dkBal: 'Balance due {n}',
  hoStuck: '{name} could not deliver it: {msg}', hoDeliver: 'Deliver', hoCollect: 'To collect: {n}', hoPaid: 'Fully paid', hoBack: 'To give back: {n}', hoNoBill: 'Bill not entered yet', hoCancelled: 'Cancelled, give the laptop back',
  hoOutside: 'The records say this laptop is at an outside repairer. When it is back, tap "It is back", then deliver.', hoStandby: 'A GJ standby laptop is still with this customer. Take it back first, then deliver.',
  hoDlg: 'Deliver {id}', hoBill: 'Total bill', hoPay: 'Rest paid by', hoPayBack: 'Money given back by', hoOther: 'Delivered on an earlier day', hoDate: 'Delivered on', hoFp: 'Deliver with fingerprint', hoUsePin: 'Use PIN instead', hoDone: '{id} delivered.', hoHeld: '{n} already received'
});
/* one short form; money tasks (o.pin) take the fingerprint at the button, or the PIN */
function deskDialog(o, usePin) {
  const fp = o.pin && !usePin && !!PK.mine();
  return actionDialog({ title: o.title, intro: o.intro, init: o.init, fields: o.fields || [], validate: o.validate, pin: !!o.pin && !fp, submit: fp ? fmt(T.dkGoFp, { what: o.what }) : o.what,
    extra: fp ? (body, F, m) => body.appendChild(h('p', null, btn(T.hoUsePin, () => { F.dirty = false; m.close(); deskDialog(o, true); }, 'sec sm', { id: 'hoPin' }))) : null, build: o.build,
    run: async d => {
      if (fp) { let tok = ''; try { tok = await PK.forBox(); } catch (e) { return { ok: false, msg: e && e.ok === false && e.msg ? e.msg : (e && e.name === 'NotAllowedError' ? T.fpCancelled : T.fpFailed) }; } if (!tok) return { ok: false, msg: T.fpFailed }; d = Object.assign({}, d, { pin: tok }); }
      return callConfirmed(o.action, d);
    }, ok: o.ok, after: o.after });
}
const isRealMgr = () => !!S.me && (S.me.role === 'MANAGER' || S.me.role === 'ADMIN');
function handoverDialog(j, after) {
  const held = Number(j.held) || 0, diff = v => (v.finalAmount === '' || v.finalAmount == null ? 0 : (Number(v.finalAmount) || 0) - held);
  return deskDialog({ title: fmt(T.hoDlg, { id: j.id }), what: T.hoDeliver, action: 'job.handover', pin: true, after, ok: () => fmt(T.hoDone, { id: j.id }),
    intro: h('div', { class: 'ho-who' }, h('b', { text: j.customer }), h('span', { text: ' · ' + j.laptop }), held ? h('p', { class: 'muted', text: fmt(T.hoHeld, { n: money(held) }) }) : null),
    init: { finalAmount: j.finalAmount !== '' ? Number(j.finalAmount) : (j.estimate !== '' ? Number(j.estimate) : ''), deliveredOn: todayISO() },
    fields: [{ k: 'finalAmount', l: T.hoBill, t: 'money', req: true, min: 0 }, { k: 'payMode', l: T.hoPay, t: 'sel', req: true, placeholder: true, o: payOpts1, show: v => diff(v) > 0 }, { k: 'backMode', l: T.hoPayBack, t: 'sel', req: true, placeholder: true, o: payOpts1, show: v => diff(v) < 0 },
      { k: 'other', l: T.hoOther, t: 'check' }, { k: 'deliveredOn', l: T.hoDate, t: 'date', req: true, maxToday: true, show: v => v.other === 'Y' }],
    build: v => { const d = { id: j.id, finalAmount: v.finalAmount }, k = diff(v); if (k > 0) d.payMode = v.payMode; if (k < 0) d.payMode = v.backMode; if (v.other === 'Y') d.deliveredOn = v.deliveredOn; return d; } });
}
/* what each button of Quick work does */
const DESK = {
  OPEN: x => (x.kind === 'RJ' ? openJob(x.id) : openLaptop(x.id)), APPROVALS: () => go('approvals'), OUTSIDE: () => go('outside'), REPLACE: x => go('replace', x.id),
  DELIVER: (x, after) => handoverDialog(x.job, after),
  SELL: (x, after) => { const kit = (L().kit || []).map(k => (typeof k === 'object' ? { v: k.itemId, t: k.item || accName(k.itemId) } : { v: k, t: accName(k) }));
    return deskDialog({ title: T.dkSELL + ' ' + x.id, intro: x.title + (x.line ? ' · ' + x.line : ''), what: T.dkSELL, action: 'desk.sell', pin: true, after, ok: () => fmt(T.dkDone, { id: x.id, what: T.dkSELL }), init: { salespersonId: S.me.userId, kit: kit.map(k => k.v) },
      fields: [{ k: 'price', l: T.dkPrice, t: 'money', req: true, min: 500 }, { k: 'payMode', l: T.sePay, t: 'sel', req: true, placeholder: true, o: payOpts }, { k: 'splitCASH', l: fmt(T.seSplit, { mode: lbl('PAY', 'CASH') }), t: 'money', show: v => v.payMode === 'MIXED' }, { k: 'splitUPI', l: fmt(T.seSplit, { mode: lbl('PAY', 'UPI') }), t: 'money', show: v => v.payMode === 'MIXED' },
        { k: 'customer', l: T.fCustomer, req: true, max: 60 }, { k: 'mobile', l: T.fMobile, t: 'mobile', req: true }, { k: 'warrantyDays', l: T.seWarranty, t: 'sel', req: true, placeholder: true, o: custWarrantyOpts }, { k: 'salespersonId', l: T.fSalesperson, t: 'sel', req: true, o: spOpts },
        { k: 'billNo', l: T.dkBill, max: 40 }, { k: 'amountReceived', l: T.dkPaidNow, t: 'money' }, kit.length ? { k: 'kit', l: T.dkKit, t: 'multi', o: () => kit } : null].filter(Boolean),
      build: v => { const d = Object.assign({ id: x.id, price: v.price, customer: v.customer, mobile: v.mobile, warrantyDays: Number(v.warrantyDays), payMode: v.payMode, billNo: v.billNo, kit: (v.kit || []).map(itemId => ({ itemId })) }, spSplit(v.salespersonId));
        if (v.payMode === 'MIXED') d.paySplit = { CASH: Number(v.splitCASH) || 0, UPI: Number(v.splitUPI) || 0 }; if (v.amountReceived != null && v.amountReceived !== '') d.amountReceived = Number(v.amountReceived); return d; } }); },
  RETURN: (x, after) => deskDialog({ title: T.dkRETURN + ': ' + x.id, intro: deskSaleLine(x), what: T.dkGo, action: 'desk.return', pin: true, after, ok: () => fmt(T.dkDone, { id: x.id, what: T.dkRETURN }), init: { refund: x.sale ? Math.max(0, Number(x.sale.price) - (Number(x.sale.balanceDue) || 0)) : '' },
    fields: [{ k: 'refund', l: T.dkRefund, t: 'money', req: true, min: 0 }, { k: 'refundMode', l: T.dkRefundBy, t: 'sel', req: true, placeholder: true, o: payOpts1, show: v => Number(v.refund) > 0 }, { k: 'reason', l: T.dkWhy, max: 200, wide: true }], build: v => ({ id: x.id, refund: v.refund, refundMode: v.refundMode, reason: v.reason }) }),
  TO_REPAIR: (x, after) => deskDialog({ title: T.dkTO_REPAIR + ': ' + x.id, intro: x.title, what: T.dkTO_REPAIR, action: 'desk.move', after, ok: () => fmt(T.dkDone, { id: x.id, what: T.dkTO_REPAIR }), fields: [{ k: 'text', l: T.dkWhy, max: 200, wide: true }], build: v => ({ id: x.id, to: 'REPAIR', text: v.text }) }),
  TO_SALES: (x, after, e) => deskNow(e, 'desk.move', { id: x.id, to: 'SALES' }, x, T.dkTO_SALES, after), READY: (x, after, e) => deskNow(e, 'desk.ready', { id: x.id }, x, T.dkREADY, after), HANDED: (x, after, e) => deskNow(e, 'sale.handedOver', { saleId: x.sale.saleId }, x, T.dkHANDED, after),
  OUT: (x, after) => deskDialog({ title: T.dkOUT + ': ' + x.id, intro: x.title, what: T.dkGo, action: 'desk.out', after, ok: () => fmt(T.dkDone, { id: x.id, what: T.dkOUT }),
    fields: [{ k: 'partnerId', l: T.dkPartner, t: 'sel', req: true, placeholder: true, o: () => (L().partners || []).map(p => ({ v: p.dealerId || p.id, t: p.name })) }, { k: 'work', l: T.dkWork, max: 200, wide: true }], build: v => ({ id: x.id, partnerId: v.partnerId, work: v.work }) }),
  BACK: (x, after) => deskDialog({ title: T.dkBACK + ': ' + x.id, intro: x.title + (x.where ? ' ' + fmt(T.dkWhere, { n: x.where }) : ''), what: T.dkGo, action: 'desk.back', after, ok: () => fmt(T.dkDone, { id: x.id, what: T.dkBACK }),
    fields: [{ k: 'amountPaid', l: T.dkCost, t: 'money' }, { k: 'paidMode', l: T.dkCostHow, t: 'sel', req: true, placeholder: true, o: paidModeOpts, show: v => Number(v.amountPaid) > 0 }, x.kind === 'GJ' ? { k: 'ready', l: T.dkReadyNow, t: 'check' } : null].filter(Boolean), build: v => { const d = { id: x.id }; if (Number(v.amountPaid) > 0) { d.amountPaid = v.amountPaid; d.paidMode = v.paidMode; } if (v.ready === 'Y') d.ready = 'Y'; return d; } }),
  PAY: (x, after) => deskDialog({ title: T.dkPAY + ': ' + x.id, intro: x.line, what: T.dkGo, action: 'job.pay', after, ok: () => fmt(T.dkDone, { id: x.id, what: T.dkPAY }), init: { amount: x.job && x.job.finalAmount !== '' && Number(x.job.finalAmount) > Number(x.job.held) ? Number(x.job.finalAmount) - Number(x.job.held) : '' },
    fields: [{ k: 'amount', l: T.dkAmt, t: 'money', req: true, min: 1 }, { k: 'mode', l: T.dkMode, t: 'sel', req: true, placeholder: true, o: payOpts1 }], build: v => ({ id: x.id, amount: v.amount, mode: v.mode }) }),
  COLLECT: (x, after) => deskDialog({ title: T.dkCOLLECT + ': ' + x.id, intro: deskSaleLine(x), what: T.dkGo, action: 'sale.collect', after, ok: () => fmt(T.dkDone, { id: x.id, what: T.dkCOLLECT }), init: { amount: Number(x.sale.balanceDue) },
    fields: [{ k: 'amount', l: T.dkAmt, t: 'money', req: true, min: 1 }, { k: 'mode', l: T.dkMode, t: 'sel', req: true, placeholder: true, o: payOpts1 }], build: v => ({ saleId: x.sale.saleId, amount: v.amount, mode: v.mode }) })
};
const deskSaleLine = x => (x.sale ? fmt(T.dkSaleLine, { customer: x.sale.customer, date: fmtDate(x.sale.saleDate), price: money(x.sale.price), bill: x.sale.billNo || '-' }) : '');
async function deskNow(e, action, data, x, what, after) { const r = await runAction(e.currentTarget, action, data, { ok: fmt(T.dkDone, { id: x.id, what }) }); if (r.ok && after) after(); }
const deskStuck = s => h('div', { class: 'note bad', text: fmt(T.hoStuck, { name: s.by, msg: s.msg }) });
function deskCard(x, after) {
  const first = x.stuck && x.stuck.task ? x.acts.find(a => a === x.stuck.task || (x.stuck.task === 'MOVE' && /^TO_/.test(a))) : null, acts = first ? [first].concat(x.acts.filter(a => a !== first)) : x.acts;
  return h('div', { class: 'card ho-card', dataset: { item: x.id } }, h('div', { class: 'ho-top' }, h('b', { class: 'ho-id', text: x.id }), h('span', { class: 'pill', text: x.state + (x.where ? ' ' + fmt(T.dkWhere, { n: x.where }) : '') }), x.sale && Number(x.sale.balanceDue) > 0 ? h('span', { class: 'pill bad', text: fmt(T.dkBal, { n: money(x.sale.balanceDue) }) }) : null),
    h('p', { class: 'ho-name' }, h('b', { text: x.title })), h('p', { class: 'muted', text: x.sale ? deskSaleLine(x) : x.line }), x.stuck ? deskStuck(x.stuck) : null, x.note ? h('div', { class: 'note warn', text: x.note === 'STANDBY' ? T.hoStandby : T['dk' + x.note] }) : null,
    h('div', { class: 'ho-acts' }, acts.map((a, i) => btn(T['dk' + a], e => DESK[a](x, after, e), a === 'OPEN' ? 'sec' : (i === 0 ? '' : 'sec'), { 'data-act': a }))));
}
function handoverCard(j, reload) {
  const held = Number(j.held) || 0, due = j.finalAmount === '' ? null : Number(j.finalAmount) - held;
  const pay = due === null ? h('span', { class: 'pill warn', text: T.hoNoBill }) : (due > 0 ? h('span', { class: 'pill bad', text: fmt(T.hoCollect, { n: money(due) }) }) : (due < 0 ? h('span', { class: 'pill warn', text: fmt(T.hoBack, { n: money(-due) }) }) : (j.cancelled === 'Y' ? null : h('span', { class: 'pill good', text: T.hoPaid }))));
  const stop = j.stop ? (j.stop.code === 'OUTSIDE' ? T.hoOutside : T.hoStandby) : '';
  return h('div', { class: 'card ho-card', dataset: { job: j.id } },
    h('div', { class: 'ho-top' }, h('button', { type: 'button', class: 'linkbtn ho-id', text: j.id, onclick: () => openJob(j.id) }), j.cancelled === 'Y' ? h('span', { class: 'pill warn', text: T.hoCancelled }) : pill('JOB_STATUS', j.status), pay),
    h('p', { class: 'ho-name' }, h('b', { text: j.customer }), h('span', { text: ' · ' + j.laptop })), h('p', { class: 'muted', text: [j.problem, fmtDate(j.createdAt)].filter(Boolean).join(' · ') }),
    j.stuck ? h('div', { class: 'note bad', text: fmt(T.hoStuck, { name: j.stuck.by, msg: j.stuck.msg }) }) : null, stop ? h('div', { class: 'note warn', text: stop }) : null,
    h('div', { class: 'btns' }, j.stop ? (j.stop.code === 'OUTSIDE' ? btn(T.dkBACK, () => DESK.BACK({ kind: 'RJ', id: j.id, title: j.laptop, where: j.stop.where }, reload), 'sec', { 'data-back': j.id }) : null) : btn(T.hoDeliver, () => handoverDialog(j, reload), 'ho-btn', { 'data-deliver': j.id })));
}
VIEWS.handover = {
  title: T.hoTitle, perm: () => has('desk') && isRealMgr(),
  render(root, arg) {
    viewHead(root, T.hoTitle); root.appendChild(h('p', { class: 'intro', text: T.hoIntro })); if (needLists(root)) return;
    const inp = h('input', { type: 'search', id: 'hoSearch', placeholder: T.hoSearch, 'aria-label': T.hoSearch, autocomplete: 'off', autocapitalize: 'characters', maxlength: 40, enterkeyhint: 'search' }), found = h('div', { id: 'hoFound', 'aria-live': 'polite' }), out = h('div', { id: 'hoList' });
    let seq = 0;
    const reload = () => { find(true); refresh(); };
    async function find(quiet) {
      const code = inp.value.trim(), my = ++seq; if (!code) { clear(found); return; }
      if (!quiet) { clear(found).appendChild(spinner()); inp.blur(); }
      const r = await api('desk.look', { code }); if (my !== seq || !found.isConnected) return; clear(found);
      if (!r.ok) { found.appendChild(note(r.msg, 'bad')); return; }
      if (!r.items.length) { found.appendChild(h('p', { class: 'empty', text: T.hoNoMatch })); return; }
      r.items.forEach(x => found.appendChild(deskCard(x, reload)));
    }
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (!e.repeat) find(); } }); inp.addEventListener('input', () => { if (!inp.value) { seq++; clear(found); } });
    append(root, [h('div', { class: 'ho-search' }, inp, btn(T.hoFind, () => find(), '', { id: 'hoFind' })), found, out]);
    S.refresh = load(out, 'job.handoverList', {}, (r, box) => { clear(box); const js = r.rows || [], bad = js.filter(j => j.stuck), rest = js.filter(j => !j.stuck), st = r.stock || [];
      if (bad.length || st.length) { box.appendChild(h('h2', { class: 'ho-h', text: T.hoStuckHead })); bad.forEach(j => box.appendChild(handoverCard(j, reload))); st.forEach(x => box.appendChild(deskCard(x, reload))); }
      box.appendChild(h('h2', { class: 'ho-h', text: T.hoJobsHead })); if (!rest.length) box.appendChild(h('p', { class: 'empty', text: T.hoNone })); rest.forEach(j => box.appendChild(handoverCard(j, reload))); });
    if (arg) { inp.value = arg; find(); }
  }
};
