/* owner 17 Dec 2026: (1) "Pending now" - when the app opens, the pending work of this person comes up as cards (Do it now / Later),
   like the cards of a payments app; (2) the app works only after notifications are allowed (setting "Notifications Required", on by
   default; the owner can switch it off in an emergency); (3) while the app is open (also in the background), new pending work is
   checked every few minutes and shown as a phone / PC notification.
   Note: a notification needs the app to be open (a tab or the installed app, also minimised). When the phone has closed the app,
   nothing comes until it is opened again - then the cards show everything that is pending. */
const NQ_ORDER = ['APPROVALS', 'SALE_REQUESTS', 'HANDOVER_ACCEPT', 'TODO', 'UNCONFIRMED_SALES', 'SLIPS_NOT_SENT', 'COUNT_TURN', 'SPOT_CHECK', 'CYCLE_RESPONSIBLE',
  'SCAN_DUE', 'DAY_CLOSE', 'PARTS_COUNT_DUE', 'EXEMPT_SIGHT', 'ROTA_NOT_SET', 'CYCLE_RESPONSIBLE_ABSENT', 'REVIEW_AUTO', 'ALERTS'];
const NQ_MAX = 5, NQ_POLL_MS = 5 * 60000; /* owner 18 Dec 2026: every 5 minutes, ALL pending work again (cards + notification) */
const NQ = { shown: false, seen: null, later: {}, timer: 0, busy: false, modal: null };
Object.assign(T, {
  nqTitle: 'Pending now', nqIntro: 'Work waiting for you. Do it now, or tap Later - it comes back in 5 minutes until it is done.',
  nqNow: 'Do it now', nqLater: 'Later', nqDone: 'Done', nqMore: '{n} more on the Home screen', nqAllLater: 'Later for all',
  nqNotifTitle: 'GJ App', nqNotifMore: ' (+{n} more)',
  ngTitle: 'Allow notifications', ngWhy: 'The GJ App tells you at once when an approval, a handover or other work is waiting for you. For this, notifications must be allowed on this phone / PC. The app opens after you allow them.',
  ngAllow: 'Allow notifications', ngDenied: 'Notifications are blocked for the GJ App on this device. Turn them on, then tap "Check again":',
  ngStepsAndroid: 'Android (Chrome): tap the lock / settings icon left of the address bar → Permissions → Notifications → Allow. Installed app: press and hold the GJ App icon → App info → Notifications → On.',
  ngStepsPc: 'PC (Chrome / Edge): click the lock / settings icon left of the address bar → Notifications → Allow.',
  ngStepsIos: 'iPhone: Settings → Notifications → GJ App → Allow Notifications.',
  ngUnsupported: 'This browser cannot show notifications. On an iPhone: open the GJ App in Safari → Share → "Add to Home Screen", then open the app from the new icon on the home screen. On other phones use Chrome.',
  ngCheck: 'Check again', ngAsk: 'Ask Aakash sir if you cannot do it.'
});

/* ---------- the cards ---------- */
function nqItems(r) {
  const items = ((r && r.todo) || []).filter(t => t && (t.code || t.kind)).map(t => Object.assign({ kind: t.code || t.kind }, t)), c = (r && r.counts) || {};
  [['UNCONFIRMED_SALES', c.unconfirmed], ['SALE_REQUESTS', c.saleRequests], ['ALERTS', c.alerts]].forEach(x => { if (Number(x[1]) > 0 && !items.some(i => i.kind === x[0])) items.push({ kind: x[0], n: Number(x[1]) }); });
  const rank = k => { const i = NQ_ORDER.indexOf(k); return i < 0 ? 99 : i; };
  return items.sort((a, b) => rank(a.kind) - rank(b.kind));
}
function nqKey(t) { return t.kind + ':' + (t.alertId || t.section || ''); }
function nqText(t) { return t.text || fmt(lbl('TODO', t.kind), Object.assign({}, t, { n: t.n == null ? '' : t.n, sectionText: t.section ? lbl('SECTION', t.section) : '' })); }
function nqCanGo(t) { return t.kind === 'TODO' ? (typeof canOpenRef === 'function' && canOpenRef(t.ref)) : !!(typeof TODO_VIEW === 'object' && TODO_VIEW[t.kind]); }
function nqGo(t) {
  if (t.kind === 'TODO') { if (typeof openRef === 'function') openRef(t.ref); return; }
  go(TODO_VIEW[t.kind], t.kind === 'HANDOVER_ACCEPT' ? 'transit' : (t.kind === 'REVIEW_AUTO' ? 'review' : (t.kind === 'UNCONFIRMED_SALES' ? 'unconfirmed' : (t.kind === 'SLIPS_NOT_SENT' ? 'slips' : ''))));
}
function nqShow(list, total) {
  if (!list.length || !S.me || S.locked || S.forcedPin || window.GJ_NO_NQ) return; /* GJ_NO_NQ: set only by the UI tests */
  if (NQ.modal && NQ.modal.el.isConnected) NQ.modal.close();
  if (MODALS.length) return; /* never over a form that is being filled */
  const wrap = h('div', { class: 'nq-list', id: 'nqList' });
  const m = openModal({ title: T.nqTitle, body: [h('p', { class: 'muted nq-intro', text: T.nqIntro }), wrap] }); NQ.modal = m;
  const left = () => { if (!wrap.children.length) m.close(); };
  list.forEach(t => {
    const card = h('div', { class: 'nq-card', dataset: { nq: t.kind } });
    const later = () => { NQ.later[nqKey(t)] = 1; card.remove(); left(); };
    const btns = h('div', { class: 'btns' });
    if (nqCanGo(t)) btns.appendChild(btn(T.nqNow, () => { m.close(); setTimeout(() => nqGo(t), 60); }, 'sm', { dataset: { nqNow: t.kind } }));
    if (t.kind === 'TODO' && t.alertId) btns.appendChild(btn(T.nqDone, async e => { const b = e.currentTarget; b.disabled = true; const r = await api('alerts.ack', { alertId: t.alertId }); if (r.ok) { card.remove(); left(); } else { b.disabled = false; notify(r.msg, 'bad'); } }, 'sm sec'));
    btns.appendChild(btn(T.nqLater, later, 'sm ghost', { dataset: { nqLater: t.kind } }));
    append(card, [h('span', { class: 'nq-dot', 'aria-hidden': 'true' }), h('div', { class: 'nq-main' }, h('p', { class: 'nq-text', text: nqText(t) }), btns)]);
    wrap.appendChild(card);
  });
  append(m.foot, [total > list.length ? h('p', { class: 'muted', text: fmt(T.nqMore, { n: total - list.length }) }) : null,
    h('div', { class: 'foot-btns' }, btn(T.nqAllLater, () => { list.forEach(t => { NQ.later[nqKey(t)] = 1; }); m.close(); }, 'sec', { id: 'nqAllLater' }))]);
}
/* first answer of home.summary after the app opened: all pending cards; later answers: only what is new */
function nqFromSummary(r, fromPoll) {
  if (!r || !S.me) return;
  const items = nqItems(r), seenNow = {};
  items.forEach(t => { seenNow[nqKey(t)] = Number(t.n) || 1; });
  if (!NQ.shown) {
    NQ.shown = true; NQ.seen = seenNow;
    const open = items.filter(t => !NQ.later[nqKey(t)]);
    nqShow(open.slice(0, NQ_MAX), open.length);
    return;
  }
  if (!fromPoll) { NQ.seen = Object.assign(NQ.seen || {}, seenNow); return; }
  /* owner 18 Dec 2026: every reminder shows everything that is still pending - "Later" only hides a card until the next reminder */
  NQ.seen = seenNow; NQ.later = {};
  if (!items.length) return;
  if (document.hidden) nqNotify(items); else nqShowWhenFree(items);
}
/* the cards never open over a form that is being filled: they wait (checked every minute) until no form is open and nothing is being typed */
function nqBusy() { const a = document.activeElement; return MODALS.length > 0 || !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.value) || Date.now() - (NQ.typedAt || 0) < 30000; }
function nqShowWhenFree(items, tries) {
  clearTimeout(NQ.waitT);
  if (!S.me || S.locked) return;
  if (NQ.modal && NQ.modal.el.isConnected) NQ.modal.close();
  if (nqBusy()) { if ((tries || 0) < 4) NQ.waitT = setTimeout(() => nqShowWhenFree(items, (tries || 0) + 1), 60000); return; }
  nqShow(items.slice(0, NQ_MAX), items.length);
}
document.addEventListener('input', () => { NQ.typedAt = Date.now(); }, true);
async function nqNotify(list) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const body = nqText(list[0]) + (list.length > 1 ? fmt(T.nqNotifMore, { n: list.length - 1 }) : '');
  const opt = { body, tag: 'gj-pending', renotify: true, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: location.href.split('#')[0] + '#home' } };
  try { const reg = navigator.serviceWorker ? await Promise.race([navigator.serviceWorker.getRegistration(), sleep(1500)]) : null; if (reg && reg.showNotification) { await reg.showNotification(T.nqNotifTitle, opt); return; } } catch (e) { /* try the page notification */ }
  try { const n = new Notification(T.nqNotifTitle, opt); n.onclick = () => { try { window.focus(); } catch (e) { /* ignore */ } n.close(); }; } catch (e) { /* this browser shows notifications only through the service worker */ }
}
async function nqPoll() {
  if (NQ.busy || !S.me || !S.token || S.locked || S.forcedPin) return;
  NQ.busy = true;
  try { const r = await api('home.summary', {}, { noLock: true, raw: true }); if (r && r.ok) nqFromSummary(r, true); } catch (e) { /* next time */ }
  NQ.busy = false;
}
function nqStart() {
  clearInterval(NQ.timer); NQ.timer = setInterval(nqPoll, NQ_POLL_MS);
  /* the app opened on another screen than Home: the cards are asked for here */
  setTimeout(() => { if (!NQ.shown) nqPoll(); }, 5000);
}

/* ---------- notifications required ---------- */
function notifState() { if (!('Notification' in window)) return 'unsupported'; return Notification.permission; }
function notifNeeded() { return !!(S.me && S.me.notify) && notifState() !== 'granted'; }
/* resolves true when the app may open; otherwise the gate screen stays until notifications are allowed */
function notifGate() {
  if (!notifNeeded()) return Promise.resolve(true);
  return new Promise(resolve => {
    const draw = () => {
      const st = notifState(), nodes = [h('h1', { text: T.ngTitle }), h('p', { class: 'intro', text: T.ngWhy })];
      if (st === 'unsupported') nodes.push(note(T.ngUnsupported, 'warn'));
      else if (st === 'denied') nodes.push(note(T.ngDenied, 'warn'), h('ul', { class: 'ng-steps' }, h('li', { text: T.ngStepsAndroid }), h('li', { text: T.ngStepsPc }), h('li', { text: T.ngStepsIos })));
      nodes.push(h('p', { class: 'muted', text: T.ngAsk }));
      const b = st === 'default' ? btn(T.ngAllow, async e => { e.currentTarget.disabled = true; try { await Notification.requestPermission(); } catch (x) { /* old browsers: the callback form */ } check(); }, '', { id: 'ngAllow' })
        : btn(T.ngCheck, () => { if (notifState() === 'granted') check(); else location.reload(); }, '', { id: 'ngCheck' });
      nodes.push(h('div', { class: 'foot-btns' }, btn(T.logout, e => logout(e.currentTarget), 'sec'), b));
      stage(nodes);
    };
    const check = () => { if (notifState() === 'granted' || !(S.me && S.me.notify)) resolve(true); else draw(); };
    draw();
  });
}
/* notifications switched off while the app was open: the gate comes back when the app is looked at again */
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.me && !S.locked && document.body.classList.contains('authed') && notifNeeded()) enterApp(); });
