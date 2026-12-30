/* GJ App 5.2 (round 147, owner 30 Dec 2026): replacement in one form, error reports of the page, direct move texts. */
'use strict';
Object.assign(T, {
  seOldScan: 'Reason - only when the last scan is 1 to {n} days old',
  bMoveRepair: 'Move to Repair', mrTitle: 'Move {id} to Repair', mrIntro: 'The laptop is in Repair at once. Nobody has to accept it. Hand it to the Repair team now.', mrText: 'What is wrong with it?',
  stMoved: 'Moved to Repair.', stMoveNow: 'The laptop moves to Repair at once. Hand it to the Repair team now.',
  rxTitle: 'Replacement', rxIntro: 'The customer brings a laptop back and takes another one on the same bill. One entry does both.',
  rxOld: 'Laptop that came back (GJ sticker)', rxNew: 'Laptop given now (GJ sticker)', rxMoney: 'Money', rxAmt: 'Difference in rupees', rxWarranty: 'Warranty of the new laptop', rxReason: 'Why is it replaced?',
  rxNONE: 'No money paid or given back', rxPAID: 'Customer paid the difference', rxGIVEN: 'We gave money back (manager / owner)', rxSame: 'Same as before', rxSave: 'Record replacement',
  rxDone: 'Replacement recorded', rxNext: 'Give {old} to the Repair team. They must scan it with the pendrive before it can be sold again.', rxBill: 'Earlier bill {bill}: {customer}, {price}, warranty till {till}'
});
VIEWS.replace = {
  title: T.rxTitle, perm: () => has('sale.create'),
  render(root, arg) {
    viewHead(root, T.rxTitle); if (needLists(root)) return;
    const mgr = isMgr(), info = h('div', { id: 'rpInfo' }), err = h('div', { class: 'errbox', role: 'alert', hidden: true });
    const F = mkForm([{ k: 'oldId', l: T.rxOld, t: 'code', sticker: 'GJ', cam: false, req: true, dflt: arg || '' }, { k: 'newId', l: T.rxNew, t: 'code', sticker: 'GJ', cam: false, req: true },
      { k: 'money', l: T.rxMoney, t: 'sel', req: true, o: () => ['NONE', 'PAID'].concat(mgr ? ['GIVEN'] : []).map(v => ({ v, t: T['rx' + v] })), dflt: 'NONE' },
      { k: 'amount', l: T.rxAmt, t: 'money', min: 1, req: true, show: v => v.money !== 'NONE' }, { k: 'payMode', l: T.sePay, t: 'sel', req: true, placeholder: true, o: payOpts1, show: v => v.money !== 'NONE' },
      { k: 'warrantyDays', l: T.rxWarranty, t: 'sel', req: true, o: () => [{ v: 'SAME', t: T.rxSame }].concat(custWarrantyOpts()), dflt: 'SAME' },
      { k: 'reason', l: T.rxReason, req: true, max: 150, wide: true }, { k: 'pin', l: T.yourPin, t: 'pin', req: true, noFp: !mgr }]);
    F.el.addEventListener('input', () => { S.dirty = true; });
    let seq = 0;
    const look = async () => { const id = normSticker(F.val('oldId') || '', 'GJ'), my = ++seq; clear(info); if (!id) return; const r = await api('stock.get', { id }); if (my !== seq || !info.isConnected) return;
      if (!r.ok) { info.appendChild(note(r.msg, 'bad')); return; }
      const s = r.sale; info.appendChild(note(modelText(r.item) + (s ? ' - ' + fmt(T.rxBill, { bill: s.billNo || '-', customer: s.customer || '', price: s.price != null ? money(s.price) : '', till: s.warrantyTill ? fmtDate(s.warrantyTill) : '-' }) : ''), r.item.state === 'SOLD' ? '' : 'warn')); };
    F.f.oldId.inp.addEventListener('change', look); if (arg) look();
    const save = btn(T.rxSave, async () => {
      if (save.dataset.busy) return; err.hidden = true; const bad = F.check(); if (bad) { err.textContent = bad; err.hidden = false; return; }
      const v = F.get(), d = { oldId: v.oldId, newId: v.newId, money: v.money, warrantyDays: v.warrantyDays, reason: v.reason, pin: v.pin };
      if (v.money !== 'NONE') { d.amount = v.amount; d.payMode = v.payMode; }
      save.dataset.busy = '1'; save.disabled = true; const r = await U.run(() => callConfirmed('sale.replace', d), save); delete save.dataset.busy; save.disabled = false;
      if (r.cancelled) return;
      if (!r.ok) { F.clearErr(); if (r.field) F.mark(r.field, ''); if (r.code === 'AUTH_PIN_WRONG') F.mark('pin', ''); err.textContent = r.msg; err.hidden = false; return; }
      S.dirty = false; renderRoute();
      const slip = [L().config.shopName || 'Genuine Junction', fmt(T.slipBill, { bill: r.billNo || '-' }), T.rxTitle + ': ' + r.oldId + ' -> ' + r.newId, r.customer || '', Number(r.difference) ? fmt(T.slipPaidNow, { amount: money(r.collectNow) }) : '', fmt(T.slipWarranty, { date: fmtDate(r.warrantyTill) }), T.slipThanks].filter(Boolean).join('\n');
      slipDialog(T.rxDone, slip, mgr ? r.mobile : '', [note((r.saleIds || []).join(', ') + ' - ' + T.saved, 'ok'), note(fmt(T.rxNext, { old: r.oldId }), 'warn')]);
    }, '', { id: 'rpSave' });
    const U = unsureGuard(err, () => [F.el]);
    root.appendChild(h('div', { class: 'card', id: 'rpForm' }, h('p', { class: 'intro', text: T.rxIntro }), F.el, info, err, h('div', { class: 'btns' }, save)));
  }
};
/* Errors only this phone / PC saw are kept here and sent with the next request that works (server: ErrorLog). Never a typed value. */
const ErrQ = (() => {
  const K = 'gj-errq'; let busy = false;
  const read = () => { try { const l = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } };
  const write = l => { try { if (l.length) localStorage.setItem(K, JSON.stringify(l)); else localStorage.removeItem(K); } catch (e) { /* storage blocked */ } };
  const add = (kind, action, msg) => { if (action === 'app.errorReport' || action === 'sys.time') return; const l = read(), a = String(action || '').slice(0, 40), last = l[l.length - 1];
    if (last && last.kind === kind && last.action === a && Date.now() - last.at < 60000) return;
    l.push({ kind, action: a, msg: String(msg || '').replace(/\d{6,}/g, '#').slice(0, 250), at: Date.now() }); write(l.slice(-10)); };
  const flush = async () => { if (busy || !S.me || !S.token || S.locked || !Net.isOnline()) return; const l = read(); if (!l.length) return; busy = true;
    try { const r = await api('app.errorReport', { v: APP_VERSION, list: l }, { noLock: true, raw: true }); if (r && r.ok) write(read().filter(x => !l.some(y => y.at === x.at))); } catch (e) { /* next time */ } busy = false; };
  setInterval(flush, 60000); return { add, flush };
})();
