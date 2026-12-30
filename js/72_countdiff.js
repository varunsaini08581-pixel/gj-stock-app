/* GJ App 5.3 (round 148, owner 30 Dec 2026): the differences of the daily counts, laptop by laptop - who counted, the reason, what was said,
   what the records say now. Owner and manager: on Home (newest count of each section) and as a page with earlier days. */
'use strict';
Object.assign(T, {
  ctSay: 'What happened?', ctSayPh: 'Where is it, who has it?', ctSayHint: 'Pick the reason and write in a few words where the laptop is. The owner reads this for every laptop.', ctSayNeeded: 'Write in a few words what happened with {id}.', ctSame: 'Same in {n} counts, since {date}',
  cdTitle: 'Count differences', cdHome: 'Last daily count', cdBy: '{section}, {date}: counted by {name}', cdSum: 'Expected {expected}, found {found}, missing {missing}, extra {extra}', cdOpen: '{n} still open', cdAllOk: 'All settled', cdNoDiff: 'No differences in this count.',
  cdWhat: 'Difference', cdSaid: 'What {name} said', cdNow: 'Records now', cdState: 'State', cdSettled: 'Settled', cdStillOpen: 'Open', cdNoReason: 'No reason given', cdOnly: 'Show open ones only', cdAll: 'All days', cdNone: 'No daily count was closed in this period.', cdSticker: '{n} laptops without a sticker',
  cdSettledN: '{n} settled', cdMore: '{n} more on the Count differences page'
});
const isoAdd = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
function countDiffCard(k, onlyOpen, max) {
  const all = k.rows.filter(r => !onlyOpen || r.settled === 'N'), rows = max ? all.slice(0, max) : all, card = h('div', { class: 'card cdiff', dataset: { count: k.countId } });
  append(card, [h('div', { class: 'sect' }, h('h2', { text: fmt(T.cdBy, { section: lbl('SECTION', k.section), date: fmtDate(k.date), name: k.by }) }), h('span', { class: 'pill ' + (k.open ? 'bad' : 'good'), text: k.open ? fmt(T.cdOpen, { n: k.open }) : (k.rows.length ? T.cdAllOk : T.cdNoDiff) })),
    h('p', { class: 'muted', text: fmt(T.cdSum, { expected: k.expected, found: k.found, missing: k.missing, extra: k.extra }) + (Number(k.noSticker) ? ', ' + fmt(T.cdSticker, { n: k.noSticker }) : '') })]);
  if (rows.length) card.appendChild(simpleTable([{ k: 'id', l: T.cRef, main: true }, { k: 'info', l: T.ctInfo, main: true }, { k: 'result', l: T.cdWhat, el: r => pill('COUNT_RESULT', r.result, r.result === 'MISSING' ? 'bad' : 'warn') },
    { k: 'reason', l: fmt(T.cdSaid, { name: k.by }), el: r => h('span', null, h('b', { text: r.reasonText || T.cdNoReason }), r.note ? h('br') : null, r.note ? h('span', { text: r.note }) : null, r.times > 1 ? h('br') : null, r.times > 1 ? h('span', { class: 'pill bad', text: fmt(T.ctSame, { n: r.times, date: fmtDate(r.since) }) }) : null) },
    { k: 'now', l: T.cdNow }, { k: 'settled', l: T.cdState, el: r => h('span', { class: 'pill ' + (r.settled === 'Y' ? 'good' : 'bad'), text: r.settled === 'Y' ? T.cdSettled : T.cdStillOpen }) }], rows, { onRow: r => (/^RJ-/.test(r.id) ? openJob(r.id) : (/^GJ-/.test(r.id) ? openLaptop(r.id) : null)) }));
  if (all.length > rows.length) card.appendChild(h('p', { class: 'muted', text: fmt(T.cdMore, { n: all.length - rows.length }) }));
  const hid = k.rows.length - all.length; if (hid) card.appendChild(h('p', { class: 'muted', text: fmt(T.cdSettledN, { n: hid }) }));
  return card;
}
VIEWS.countdiff = {
  title: T.cdTitle, perm: () => has('dash'),
  render(root) {
    viewHead(root, T.cdTitle); let only = false, last = null;
    const F = mkForm([{ k: 'from', l: T.rpFrom, t: 'date', req: true, dflt: isoAdd(todayISO(), -7) }, { k: 'to', l: T.rpTo, t: 'date', req: true, dflt: todayISO() }], {}, { cls: 'filters' }), out = h('div'), tick = mkForm([{ k: 'only', l: T.cdOnly, t: 'check' }]);
    const draw = box => { clear(box); if (!last.length) { box.appendChild(h('p', { class: 'empty', text: T.cdNone })); return; } last.forEach(k => { if (!only || k.open) box.appendChild(countDiffCard(k, only)); }); };
    const run = () => { if (F.check()) return; clear(out); S.refresh = load(out, 'count.diffs', F.get(), (r, box) => { last = r.counts || []; const list = h('div'); box.appendChild(list); draw(list); tick.el.onchange = () => { only = tick.val('only') === 'Y'; draw(list); }; }); };
    append(root, [h('div', { class: 'listbar' }, F.el, btn(T.rpShow, run, '', { id: 'cdShow' })), tick.el, out]); run();
  }
};
/* Home of the owner and the manager: asked after the Home answer, so Home is not slower */
async function countDiffHome(box) {
  if (!has('dash')) return;
  const r = await api('count.diffs', { latest: true }); if (!r.ok || !box.isConnected || !(r.counts || []).length) return;
  clear(box); r.counts.forEach(k => box.appendChild(countDiffCard(k, true, 12)));
  box.appendChild(h('div', { class: 'btns' }, btn(T.cdTitle, () => go('countdiff'), 'sec', { id: 'homeDiffs' })));
}
