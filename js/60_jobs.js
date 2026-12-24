/* GJ App v4 — V13 jobs, D5 job card, D6 job status view, new job without scan, quick service. */
'use strict';
Object.assign(T, {
  jbTitle: 'Repair jobs', jbNoSlipF: 'Only slip not sent', jbSlipsHelp: 'These open jobs have no slip sent to the customer yet. For each: tap the job → Intake slip → send it on WhatsApp (or print it). If the customer already got it on paper, press "Mark slip as sent". Repair, Sales and Aakash sir can all do this. "Download slip (PDF)" saves the slip so you can send it to the customer yourself.', jbSearch: 'RJ / name / mobile / model', jbOpenOnly: 'Open jobs', jbTech: 'Technician', jbEmpty: 'No jobs match.', jbNew: 'New job without scan', jbQuick: 'Quick service', jbId: 'Job', jbCreated: 'Received on', jbPromised: 'Promised date',
  jbReady: 'Ready on', jbDue: 'Amount due', jbProblem: 'Problem', jbCard: 'Job {id}', jbCreatedBy: 'Received by', jbCategory: 'Category', jbWhatsapp: 'WhatsApp', jbNoWhatsapp: 'no WhatsApp', jbProblemText: 'What the customer reported',
  jbReceivedWith: 'Received with', jbReceivedOther: 'Other items received', jbCondition: 'Condition (scratches / damage)', jbEstimate: 'Estimate', jbAbandon: 'Close as abandoned', jbAbandonTitle: 'Close job {id} as abandoned', jbAbandonIntro: 'Only when the customer has not come for the laptop for the set number of days (default 90) despite notices. The owner or the manager decides.', jbAbandonOutcome: 'What happens to the laptop', jbAbandonReason: 'Notices sent and reason', jbAbandonAmount: 'Amount received for the laptop', jbAbandonPay: 'Payment mode', jbAbandonMoney: 'The money is booked in the day close of the day it is approved (line "Abandoned laptops sold").', jbAbandonAsked: 'Sent for approval.', jbAbandoned: 'Job closed as abandoned.', jbLineRemoveAsk: 'Remove the line "{text}" from this job? A removed customer part is no longer an explanation at the delivery scan.', jbAdvance: 'Advance', jbAdvMode: 'Advance payment mode', jbPassword: 'Device password',
  jbIntake: 'Intake', jbDelScan: 'Delivery scan', jbFinal: 'Final amount', jbAwaiting: 'Cancelled — laptop waiting to be returned to the customer', jbComeback: 'Comeback of {id}', jbSlipNotSent: 'Slip not sent — ask the counter.', jbSlipSent: 'Slip sent',
  jbEstimates: 'Estimate history', jbEstAdd: 'Add estimate', jbEstAmount: 'Estimate amount', jbEstApproved: 'Customer approved', jbEstHow: 'How it was approved (call, WhatsApp, in person)', jbEstNone: 'No estimate recorded.',
  jbUpdate: 'Update job', jbNewStatus: 'Status', jbNote: 'Note', jbAmountReason: 'Reason for changing the amount', jbZeroReason: 'Reason for zero amount', jbUpdated: 'Job updated.', jbNothing: 'Nothing was changed.',
  jbParts: 'Parts fitted', jbFit: 'Fit part', jbPull: 'Pull part', jbLines: 'Other charges and customer\'s own parts', jbLineAdd: 'Add charge / part', jbLineKind: 'Kind', jbLineText: 'Description', jbLineAmount: 'Amount charged', jbLineCost: 'Cost to shop', jbLinesNone: 'No other charges.',
  jbOutside: 'Outside', jbOutNow: 'Outside now: {reason} — {partner}. Due back {due}.', jbOutSend: 'Send outside (no scan)', jbOutBack: 'Record return from outside', jbOutHint: 'A job that starts normally is sent outside with the pendrive.',
  jbSlips: 'Customer slips', jbSlipIntake: 'Intake slip', jbSlipReady: '"Ready for pickup" message', jbSlipMark: 'Mark slip as sent', jbSlipMarked: 'Slip marked as sent.', jbSlipMarkedAuto: 'Slip marked as sent.', jbPin: 'Pickup PIN: {pin}',
  jbDeliver: 'Deliver to customer', jbBill: 'Bill no. (blank = job number)', jbCustPin: 'Customer\'s pickup PIN (4 digits)', jbNoPin: 'No PIN — deliver with ID proof (manager / owner only)', jbIdType: 'ID type', jbIdLast4: 'Last 4 digits of the ID',
  jbCollector: 'Collected by (name)', jbCollectorMobile: 'Collector\'s mobile', jbItemsReturned: 'All items received with the laptop were returned', jbOldParts: 'Old parts returned to the customer', jbNoScanReason: 'Reason for delivering without a delivery scan (manager / owner)',
  jbNoPinIntro: 'Only when the customer has lost the phone or forgotten the PIN. Check their ID before handing over.', jbDelivered: 'Laptop delivered to the customer.', jbDeliverBtn: 'Deliver',
  jbCancel: 'Cancel job', jbCancelTitle: 'Cancel job {id}', jbCancelIntro: 'The job is closed without repair. The laptop stays in the Repair count until it is returned to the customer. When parts were used, the cancellation needs approval.', jbCancelled: 'Job cancelled.',
  jbReopen: 'Reopen job', jbReopened: 'Job reopened.', jbEdit: 'Edit details', jbEditTitle: 'Edit job {id}', jbSetTech: 'Change technician', jbSticker: 'Change sticker', jbNewSticker: 'New RJ sticker', jbReminder: 'Reminder call made', jbReminderNote: 'What was said',
  jbReminderDone: 'Reminder recorded.', jbHistory: 'History', jbPrevious: 'Earlier jobs of this customer / laptop', jbNoneYet: 'No entries yet.',
  jnTitle: 'New job without scan', jnIntro: 'Only for a customer laptop that cannot be scanned with the pendrive. Every other job is created with the pendrive.', jnSticker: 'RJ sticker', jnReason: 'Why it cannot be scanned', jnSerial: 'Laptop serial number',
  jnRam: 'RAM serial numbers (separated by commas)', jnDisk: 'Disk serial numbers (separated by commas)', jnTech: 'Technician', jnTechPh: 'Select technician', jnType: 'Job type', jnComeback: 'Comeback of job (RJ, optional)', jnCreated: 'Job {id} created.',
  jqTitle: 'Quick service', jqIntro: 'For small work done at the counter while the customer waits. Bill no. is optional; when blank, the service number is recorded.', jqWork: 'Work done', jqAmount: 'Amount', jqDone: 'Quick service {id} recorded.'
});
const OPEN_JOB = ['RECEIVED', 'IN_PROGRESS', 'WAITING_PART', 'OUTSIDE', 'READY'];
const techOpts = () => userOpts(u => u.role === 'REPAIR' || u.role === 'MANAGER');
const yes = x => x === 'Y' || x === true;
const jobOpen = j => OPEN_JOB.indexOf(j.status) >= 0;
const awaiting = j => j.status === 'CANCELLED' && yes(j.awaitingReturn);

VIEWS.jobs = {
  title: T.jbTitle, perm: () => has('job.view') || has('job.status'),
  render(root, arg) {
    const full = has('job.view');
    viewHead(root, T.jbTitle, [has('job.create') ? btn(T.jbNew, () => jobNoScanDialog(''), 'sec', { id: 'jobNew' }) : null, has('job.quick') ? btn(T.jbQuick, quickDialog, 'sec', { id: 'jobQuick' }) : null, has('job.view') && (isMgr() || role() === 'REPAIR') ? btn(T.tmTitle, () => techMonthDialog(), 'sec', { id: 'jobTechMonth' }) : null]);
    const cols = full ? [{ k: 'id', l: T.jbId, main: true }, { k: 'customer', l: T.fCustomer, main: true }, { k: 'mobile', l: T.fMobile }, { k: 'model', l: T.fModel, v: modelText }, { k: 'problemCode', l: T.jbProblem, v: j => lbl('PROBLEM', j.problemCode) },
      { k: 'status', l: T.fStatus, v: j => lbl('JOB_STATUS', j.status), el: j => [pill('JOB_STATUS', j.status), awaiting(j) ? h('span', { class: 'pill warn', text: T.jbAwaiting }) : null] }, { k: 'techId', l: T.jbTech, v: j => j.techName || j.technician || userName(j.techId) },
      { k: 'createdAt', l: T.jbCreated, fmt: fmtDT }, { k: 'promisedDate', l: T.jbPromised, fmt: v => (v ? fmtDate(v) : '') }, { k: 'estimate', l: T.jbEstimate, num: true, fmt: v => (v == null || v === '' ? '' : money(v)), csv: j => j.estimate }, { k: 'payStatus', l: T.jbPayCol, v: j => lbl('PAY_ST', j.payStatus), el: j => payPill(j) }]
      : [{ k: 'id', l: T.jbId, main: true }, { k: 'customer', l: T.fCustomer, main: true }, { k: 'model', l: T.fModel, v: modelText }, { k: 'status', l: T.fStatus, v: j => lbl('JOB_STATUS', j.status), el: j => pill('JOB_STATUS', j.status) },
        { k: 'readyAt', l: T.jbReady, fmt: v => (v ? fmtDT(v) : '') }, { k: 'amountDue', l: T.jbDue, num: true, v: j => (j.amountDue != null && j.amountDue !== '' ? j.amountDue : (j.finalAmount == null ? '' : j.finalAmount)), fmt: v => (v == null || v === '' ? '' : money(v)) }];
    /* owner 18 Dec 2026: the number on the Repair jobs tile = open jobs whose slip was not sent - show only those and say exactly what to do */
    const slips = arg === 'slips'; if (slips) { arg = ''; root.appendChild(note(T.jbSlipsHelp, 'warn')); }
    const lv = listView(root, { action: 'job.list', name: 'Repair_jobs', title: T.jbTitle, cols, searchPh: T.jbSearch, empty: T.jbEmpty, onRow: j => openJob(j.id),
      filters: [{ k: 'open', l: T.poShow, t: 'sel', req: true, o: [{ v: 'Y', t: T.jbOpenOnly }, { v: 'N', t: T.all }], dflt: 'Y' }, { k: 'status', l: T.fStatus, t: 'sel', o: opts('JOB_STATUS'), ph: T.all }, full ? { k: 'techId', l: T.jbTech, t: 'sel', o: techOpts, ph: T.all } : null, { k: 'noSlip', l: T.jbNoSlipF, t: 'check' }].filter(Boolean), filterInit: slips ? { open: 'Y', noSlip: 'Y' } : undefined, map: p => { if (p.noSlip !== 'Y') delete p.noSlip; return p; } });
    S.refresh = lv.reload;
    if (arg) openJob(normSticker(arg, 'RJ'));
  }
};
/* R46A-04: the requests waiting for this job (job.get) - who decides them; a waiting job-without-scan request blocks Ready and delivery */
Object.assign(T, { jbApprWait: 'Waiting for approval: {id} ({type}), decided by {who}.', jbApprOwner: 'the owner', jbApprMgr: 'the manager or the owner',
  jbDeliverWait: 'Do not hand the laptop over yet: request {id} ({type}) is waiting for approval by {who}. The delivery is refused until it is approved.' });
const jobApprWho = a => (a.who === 'ADMIN' ? T.jbApprOwner : T.jbApprMgr);
const jobNoScanWait = j => (j.approvals || []).find(a => a.type === 'JOB_NO_SCAN');
function openJob(id) {
  const m = openModal({ title: fmt(T.jbCard, { id }), full: true });
  m.reload = load(m.body, 'job.get', { id }, (r, box) => drawJob(box, r.job, m));
  append(m.foot, h('div', { class: 'foot-btns' }, btn(T.close, () => m.close(), 'sec')));
  return m;
}
function drawJob(box, j, m) {
  const full = has('job.view') && !j.statusView && !j.statusOnly, canEdit = full && has('job.edit'), open = jobOpen(j), deliverable = j.status === 'READY' || awaiting(j);
  m.titleEl.textContent = fmt(T.jbCard, { id: j.id }) + (j.customer ? ' — ' + j.customer : '');
  box.appendChild(h('div', { class: 'chips' }, pill('JOB_STATUS', j.status), j.type ? pill('JOB_TYPE', j.type, 'plain') : null, j.category ? pill('JOB_CAT', j.category, 'plain') : null, awaiting(j) ? h('span', { class: 'pill warn', text: T.jbAwaiting }) : null,
    j.comebackOf ? h('span', { class: 'pill warn', text: fmt(T.jbComeback, { id: j.comebackOf }) }) : null));
  (j.approvals || []).forEach(a => box.appendChild(note(fmt(T.jbApprWait, { id: a.id, type: lbl('APPR_TYPE', a.type), who: jobApprWho(a) }), 'warn'))); /* R46A-04 */
  if (!full) {
    box.appendChild(h('div', { class: 'card' }, kv([[T.fCustomer, j.customer], [T.fModel, modelText(j)], [T.jbReady, j.readyAt ? fmtDT(j.readyAt) : ''], [T.jbDue, (j.amountDue != null && j.amountDue !== '') || (j.finalAmount != null && j.finalAmount !== '') ? money(j.amountDue != null && j.amountDue !== '' ? j.amountDue : j.finalAmount) : '']])));
  } else {
    box.appendChild(h('div', { class: 'cols2' },
      h('div', { class: 'card' }, kv([[T.jbCreated, fmtDT(j.createdAt)], [T.jbCreatedBy, userName(j.createdBy)], [T.fCustomer, j.customer], [T.fMobile, j.mobile ? j.mobile + (yes(j.whatsapp) ? '' : ' (' + T.jbNoWhatsapp + ')') : ''], [T.fModel, modelText(j)], [T.fSerial, j.serial],
        [T.jbProblem, lbl('PROBLEM', j.problemCode)], [T.jbProblemText, j.problem], [T.jbReceivedWith, (j.receivedWith || []).map(c => lbl('RECEIVED_WITH', c)).join(', ') + (j.receivedOther ? ' — ' + j.receivedOther : '')], [T.jbCondition, j.condition]])),
      h('div', { class: 'card' }, kv([[T.jbTech, j.techName || j.technician || userName(j.techId)], [T.jbPromised, j.promisedDate ? fmtDate(j.promisedDate) : ''], [T.jbAdvance, j.advance ? money(j.advance) + (j.advanceMode ? ' (' + lbl('PAY', j.advanceMode) + ')' : '') : ''],
        [T.jbFinal, j.finalAmount != null && j.finalAmount !== '' ? money(j.finalAmount) : ''], [T.jbReady, j.readyAt ? fmtDT(j.readyAt) : ''], [T.jbIntake, lbl('INTAKE', j.intakeMode)], [T.jbDelScan, j.deliveryScan ? pill('DELIVERY_SCAN', j.deliveryScan) : ''],
        j.devicePassword ? [T.jbPassword, j.devicePassword] : null, [T.seBill, j.billNo], j.deliveredAt ? [lbl('JOB_STATUS', 'DELIVERED'), fmtDT(j.deliveredAt)] : null]))));
  }
  if (j.payStatus) box.appendChild(payCard(j, open));
  if (full) box.appendChild(intakeCard(j, canEdit && open));
  if (has('job.status')) box.appendChild(callsCard(j, open || awaiting(j)));
  const A = h('div', { class: 'btns', id: 'jobActions' });
  if (canEdit && open) A.appendChild(btn(T.jbEdit, () => jobEditDialog(j), 'sec'));
  if (full && has('job.assign') && isMgr() && open) A.appendChild(btn(T.jbSetTech, () => actionDialog({ title: T.jbSetTech, action: 'job.setTech', fields: [{ k: 'techId', l: T.jbTech, t: 'sel', req: true, o: techOpts, dflt: j.techId }], build: v => ({ id: j.id, techId: v.techId }) }), 'sec'));
  if (full && isMgr() && open) A.appendChild(btn(T.jbSticker, () => actionDialog({ title: T.jbSticker, action: 'job.changeSticker', fields: [{ k: 'newSticker', l: T.jbNewSticker, t: 'code', sticker: 'RJ', req: true }], build: v => ({ id: j.id, newSticker: v.newSticker }), after: r => { m.close(); if (r.job && r.job.id) openJob(r.job.id); } }), 'sec'));
  if (has('job.status') && (open || awaiting(j))) A.appendChild(btn(T.jbReminder, () => actionDialog({ title: T.jbReminder, action: 'job.reminder', fields: [{ k: 'note', l: T.jbReminderNote, t: 'area', req: true, max: 300 }], build: v => ({ id: j.id, note: v.note }), ok: T.jbReminderDone }), 'sec'));
  /* R4life-06: a job the customer never collected (Ready / cancelled and waiting for the customer) - manager asks, owner decides */
  if (full && has('job.assign') && (j.status === 'READY' || j.awaitingReturn === true || j.awaitingReturn === 'Y')) A.appendChild(btn(T.jbAbandon, () => actionDialog({ title: fmt(T.jbAbandonTitle, { id: j.id }), intro: T.jbAbandonIntro, action: 'job.abandon', danger: true, submit: T.jbAbandon,
    fields: [{ k: 'outcome', l: T.jbAbandonOutcome, t: 'sel', req: true, placeholder: true, o: () => ['SOLD_FOR_DUES', 'SCRAPPED', 'HANDED_TO_OWNER'].map(v => ({ v, t: lbl('ABANDON', v) })) }, { k: 'amount', l: T.jbAbandonAmount, t: 'money', req: true, min: 1, hint: T.jbAbandonMoney, show: v => v.outcome === 'SOLD_FOR_DUES' }, { k: 'payMode', l: T.jbAbandonPay, t: 'sel', req: true, placeholder: true, show: v => v.outcome === 'SOLD_FOR_DUES', o: () => ['CASH', 'UPI', 'CARD', 'BANK'].map(v => ({ v, t: lbl('PAY', v) })) }, { k: 'reason', l: T.jbAbandonReason, t: 'area', req: true, max: 300 }],
    build: v => Object.assign({ id: j.id, outcome: v.outcome, reason: v.reason }, v.outcome === 'SOLD_FOR_DUES' ? { amount: v.amount, payMode: v.payMode } : {}), ok: x => (x.approvalId ? T.jbAbandonAsked : T.jbAbandoned) }), 'sec'));
  if (full && has('job.cancel') && open) A.appendChild(btn(T.jbCancel, () => actionDialog({ title: fmt(T.jbCancelTitle, { id: j.id }), intro: T.jbCancelIntro, action: 'job.cancel', danger: true, submit: T.jbCancel, fields: [{ k: 'reason', l: T.fReason, t: 'area', req: true, max: 200 }], build: v => ({ id: j.id, reason: v.reason }), ok: r => (r.approvalId ? T.sentForApproval : T.jbCancelled) }), 'sec'));
  if (full && isMgr() && !open && j.type !== 'QUICK' && (j.status !== 'ABANDONED' || isAdmin())) A.appendChild(btn(T.jbReopen, () => actionDialog({ title: T.jbReopen, action: 'job.reopen', fields: [{ k: 'reason', l: T.fReason, t: 'area', req: true, max: 200 }], build: v => ({ id: j.id, reason: v.reason }), ok: T.jbReopened }), 'sec'));
  /* owner 9 Dec 2026: a laptop that already went back to the customer - mark it delivered on the day it went (money of that day) */
  if (has('job.deliverPast') && open) A.appendChild(btn(T.jbPastBtn, () => actionDialog({ title: fmt(T.jbPastTitle, { id: j.id }), intro: T.jbPastIntro, action: 'job.deliverPast', pin: true, submit: T.jbPastBtn,
    init: { deliveredOn: todayISO(), finalAmount: j.finalAmount != null && j.finalAmount !== '' ? Number(j.finalAmount) : '' },
    fields: [{ k: 'deliveredOn', l: T.jbPastDate, t: 'date', req: true, maxToday: true }, { k: 'finalAmount', l: T.jbPastAmount, t: 'money', req: true, min: 0 }, { k: 'payMode', l: T.jbPastPay, t: 'sel', placeholder: true, o: payOpts1 },
      { k: 'billNo', l: T.jbPastBill, max: 40 }, { k: 'collectedBy', l: T.jbCollector, max: 60, hint: T.jbCollectorHint }, { k: 'note', l: T.jbNote, max: 200, wide: true }],
    build: v => Object.assign({ id: j.id }, v), ok: () => T.jbPastDone, after: () => refresh() }), 'sec', { id: 'jobPast' }));
  box.appendChild(splitActions(A, [T.jbEdit, T.jbReminder, T.jbSetTech]));
  /* slips: only for roles that may see the pickup PIN */
  if (has('job.pin') && (open || awaiting(j))) {
    const slip = async (b, kind) => { b.disabled = true; const r = await api('job.slip', { id: j.id, kind }); b.disabled = false; if (!r.ok) { notify(r.msg, 'bad'); return; }
      const sm = slipDialog(kind === 'INTAKE' ? T.jbSlipIntake : T.jbSlipReady, r.text || '', j.mobile && !/\*/.test(j.mobile) ? j.mobile : '', [r.pin ? h('p', { class: 'slip-pin', text: fmt(T.jbPin, { pin: r.pin }) }) : null]);
      if (r.waLink && /^https:\/\/wa\.me\//.test(r.waLink)) { const a = $('#waLink', sm.el); if (a) a.href = r.waLink; else $('.foot-btns', sm.el).prepend(h('a', { class: 'btn good', id: 'waLink', target: '_blank', rel: 'noopener noreferrer', href: r.waLink, text: T.seWhatsApp })); }
      $('.foot-btns', sm.el).prepend(btn(T.jbSlipMark, async e => { const x = await runAction(e.currentTarget, 'job.slipSent', { id: j.id }, { ok: T.jbSlipMarked }); if (x.ok) sm.close(); }, ''));
      /* round 65 (RV64-05): sending the intake slip with WhatsApp or Print marks it as sent (the server records how) */
      if (kind === 'INTAKE' && !yes(j.slipSent)) {
        let marked = false; const mark = via => { if (marked) return; marked = true; api('job.slipSent', { id: j.id, via }).then(x => { if (x && x.ok) { j.slipSent = 'Y'; notify(T.jbSlipMarkedAuto, 'ok'); } else marked = false; }); };
        const wa = $('#waLink', sm.el); if (wa) wa.addEventListener('click', () => mark('WHATSAPP'));
        Array.from(sm.el.querySelectorAll('.foot-btns button')).filter(b => b.textContent === T.print).forEach(b => b.addEventListener('click', () => mark('PRINT')));
      }
    };
    const mailBtn = btn(T.jbMailBtn, () => actionDialog({ title: T.jbMailBtn, action: 'job.mailSlip', submit: T.jbMailSend, init: { email: j.email || (j.intake || {}).email || '' }, fields: [{ k: 'email', l: T.jbEmail, t: 'email', req: true, wide: true }],
      build: v => ({ id: j.id, email: v.email }), ok: r => (r.mailed === 'Y' ? fmt(T.jbMailedTo, { email: r.email }) : fmt(T.jbMailNot, { why: r.mailWhy || '' })), after: () => refresh() }), 'sec', { id: 'jobMail' });
    box.appendChild(h('div', { class: 'card' }, h('h3', { text: T.jbSlips }), !(j.email || (j.intake || {}).email) ? note(T.jbNoEmail, 'warn') : null, h('p', { class: 'hint', text: yes(j.slipSent) ? T.jbSlipSent : '' }), h('div', { class: 'btns' }, btn(T.jbSlipDl, e => slipDownload(e.currentTarget, j, 'INTAKE'), '', { id: 'slipDl' }), mailBtn, btn(T.jbSlipPdf, e => slipPdf(e.currentTarget, j, 'INTAKE'), 'sec', { id: 'slipPdf' }), btn(T.jbSlipIntake, e => slip(e.currentTarget, 'INTAKE'), 'sec', { id: 'slipIntake' }), j.status === 'READY' ? btn(T.jbSlipReady, e => slip(e.currentTarget, 'READY'), 'sec', { id: 'slipReady' }) : null)));
  } else if (full && open && !yes(j.slipSent)) box.appendChild(note(T.jbSlipNotSent, 'warn'));
  if (full) {
    box.appendChild(h('div', { class: 'sect' }, h('h3', { text: T.jbEstimates }), canEdit && open ? btn(T.jbEstAdd, () => actionDialog({ title: T.jbEstAdd, action: 'job.estimate', fields: [{ k: 'amount', l: T.jbEstAmount, t: 'money', req: true, min: 0 }, { k: 'customerApproved', l: T.jbEstApproved, t: 'check' }, { k: 'how', l: T.jbEstHow, max: 120, wide: true }], build: v => Object.assign({ id: j.id }, v) }), 'sec sm', { id: 'estAdd' }) : null));
    box.appendChild(simpleTable([{ k: 'at', l: T.cAt, v: e => e.at || e.time || '', fmt: fmtDT }, { k: 'amount', l: T.jbEstAmount, num: true, fmt: money }, { k: 'customerApproved', l: T.jbEstApproved, v: e => lbl('YN', e.customerApproved) }, { k: 'how', l: T.jbEstHow }, { k: 'by', l: T.cBy, fmt: userName }], j.estimates || j.estimateLog || [], { empty: T.jbEstNone }));
    if (canEdit && open) {
      const F = mkForm([{ k: 'status', l: T.jbNewStatus, t: 'sel', req: true, o: opts('JOB_STATUS', OPEN_JOB.filter(s => s !== 'OUTSIDE' || j.status === 'OUTSIDE')) }, { k: 'promisedDate', l: T.jbPromised, t: 'date' }, { k: 'finalAmount', l: T.jbFinal, t: 'money' },
        { k: 'zeroReason', l: T.jbZeroReason, t: 'sel', o: opts('ZERO_REASON'), show: v => v.finalAmount === 0 }, { k: 'amountReason', l: T.jbAmountReason, max: 200 }, { k: 'note', l: T.jbNote, t: 'area', max: 300 }],
      { status: j.status, promisedDate: j.promisedDate, finalAmount: j.finalAmount, zeroReason: j.zeroReason });
      const err = h('div', { class: 'errbox', role: 'alert', hidden: true });
      const U = unsureGuard(err, () => [F.el]); /* R37B-01: the update boxes are locked after an unsure answer; Save sends the same change again */
      const sb = btn(T.save, async () => {
        if (sb.dataset.busy) return; err.hidden = true; const ch = F.changed();
        if (!Object.keys(ch).length) { notify(T.jbNothing, 'ok'); return; }
        sb.dataset.busy = '1'; sb.disabled = true; const r = await U.run(() => callConfirmed('job.update', Object.assign({ id: j.id }, ch)), sb); /* R37B-01 */ delete sb.dataset.busy; sb.disabled = false;
        if (r.cancelled) return; if (!r.ok) { if (r.field) F.mark(r.field, ''); err.textContent = r.msg; err.hidden = false; return; }
        notify(T.jbUpdated, 'ok'); refresh();
      }, '', { id: 'jobSave' });
      box.appendChild(h('div', { class: 'card', id: 'jobUpdate' }, h('h3', { text: T.jbUpdate }), F.el, err, h('div', { class: 'btns' }, sb)));
    }
    box.appendChild(h('div', { class: 'sect' }, h('h3', { text: T.jbParts }), has('parts') && open ? h('div', { class: 'vactions' }, btn(T.jbFit, () => fitPartDialog(j.id), 'sec sm'), btn(T.jbPull, () => pullPartDialog(j.id), 'sec sm')) : null));
    box.appendChild(simpleTable([{ k: 'partId', l: T.cRef, main: true }, { k: 'type', l: T.cType, fmt: v => lbl('PART_TYPE', v) }, { k: 'spec', l: T.cSpec }, { k: 'serial', l: T.fSerial }], j.parts || [], { onRow: p => openPart(p.partId) }));
    box.appendChild(h('div', { class: 'sect' }, h('h3', { text: T.jbLines }), canEdit && open ? btn(T.jbLineAdd, () => actionDialog({ title: T.jbLineAdd, action: 'job.addLine', fields: [{ k: 'kind', l: T.jbLineKind, t: 'sel', req: true, o: opts('JOB_LINE', ['OTHER_CHARGE', 'ACCESSORY', 'UPGRADE', 'CUSTOMER_PART', 'OUTSIDE_WORK']) }, { k: 'text', l: T.jbLineText, req: true, max: 120 }, { k: 'serial', l: T.fSerial, max: 40 }, { k: 'amount', l: T.jbLineAmount, t: 'money' }, isMgr() ? { k: 'cost', l: T.jbLineCost, t: 'money' } : null].filter(Boolean), build: v => Object.assign({ id: j.id }, v) }), 'sec sm') : null));
    box.appendChild(simpleTable([{ k: 'kind', l: T.jbLineKind, v: l => lbl('JOB_LINE', l.kind) }, { k: 'text', l: T.jbLineText, main: true }, { k: 'serial', l: T.fSerial }, { k: 'amount', l: T.jbLineAmount, num: true, fmt: v => (v == null || v === '' ? '' : money(v)) },
      has('cost.view') ? { k: 'cost', l: T.jbLineCost, num: true, fmt: v => (v == null || v === '' ? '' : money(v)) } : null, { k: 'act', l: '', act: true, el: () => (canEdit && open ? btn(T.remove, null, 'sec sm', { 'data-act': 'rm' }) : null) }].filter(Boolean), j.lines || [], { empty: T.jbLinesNone, onAct: async (a, l, b) => { if (!(await confirmBox(fmt(T.jbLineRemoveAsk, { text: l.text || lbl('JOB_LINE', l.kind) }), { yes: T.remove, danger: true }))) return; return runAction(b, 'job.removeLine', { id: j.id, lineId: l.lineId }); } }));
    const ob = h('div', { class: 'card' }, h('h3', { text: T.jbOutside }));
    if (j.move) { ob.appendChild(note(fmt(T.jbOutNow, { reason: lbl('OUT_REASON', j.move.reason), partner: j.move.partner || T.notSet, due: fmtDT(j.move.dueAt) }), isLate(j.move) ? 'bad' : 'warn')); if (role() === 'REPAIR' || isMgr()) ob.appendChild(btn(T.jbOutBack, () => outsideReturnDialog({ moveId: j.move.moveId, itemId: j.id }), 'sec')); }
    else if (open && has('outside') && (role() === 'REPAIR' || isMgr())) { ob.appendChild(h('p', { class: 'hint', text: T.jbOutHint })); ob.appendChild(btn(T.jbOutSend, () => outsideSendDialog(j.id, {}), 'sec')); }
    if (j.move || open) box.appendChild(ob);
  }
  if (deliverable && has('job.deliver')) box.appendChild(deliverBox(j));
  if (full) {
    box.appendChild(h('h3', { text: T.jbHistory }));
    box.appendChild(simpleTable([{ k: 'at', l: T.cAt, v: e => e.at || e.time || '', fmt: fmtDT }, { k: 'event', l: T.cAction, v: e => lbl('JOB_EVENT', e.event) }, { k: 'text', l: T.hText, main: true, v: e => e.text || e.details || '' }, { k: 'by', l: T.cBy, fmt: userName }], j.log || [], { empty: T.jbNoneYet }));
    if ((j.previous || []).length) { box.appendChild(h('h3', { text: T.jbPrevious })); box.appendChild(simpleTable([{ k: 'id', l: T.jbId, main: true }, { k: 'date', l: T.cDate, v: p => p.date || p.createdAt || '', fmt: v => (v ? fmtDate(v) : '') }, { k: 'problem', l: T.jbProblem, v: p => p.problem || lbl('PROBLEM', p.problemCode) }, { k: 'status', l: T.fStatus, v: p => lbl('JOB_STATUS', p.status) }], j.previous, { onRow: p => openJob(p.id) })); }
  }
}
function deliverBox(j) {
  const mgr = has('job.deliverNoPin');
  /* fix round 5: paid now = final amount - advance; a mixed payment carries its split; an advance above the bill is settled (refund + mode) */
  const cancelledJob = j.awaitingReturn === true || j.status === 'CANCELLED', adv5 = Number(j.held != null && j.held !== '' ? j.held : j.advance) || 0 /* T-fix (R3B-02): what the shop holds, also after an earlier delivery */, fin5 = v => (cancelledJob ? Number(v.finalAmount) || 0 : Number(j.finalAmount) || 0), over5 = v => Math.max(0, adv5 - fin5(v));
  const F = mkForm([{ k: 'billNo', l: T.jbBill, max: 40 }, cancelledJob ? { k: 'finalAmount', l: T.jbCheckCharge, t: 'money', req: true, min: 0, dflt: 0 } : null, { k: 'payMode', l: T.sePay, t: 'sel', req: true, placeholder: true, o: payOpts },
    { k: 'splitCASH', l: fmt(T.seSplit, { mode: lbl('PAY', 'CASH') }), t: 'money', show: v => v.payMode === 'MIXED' }, { k: 'splitUPI', l: fmt(T.seSplit, { mode: lbl('PAY', 'UPI') }), t: 'money', show: v => v.payMode === 'MIXED' },
    { k: 'splitCARD', l: fmt(T.seSplit, { mode: lbl('PAY', 'CARD') }), t: 'money', show: () => false }, { k: 'splitBANK', l: fmt(T.seSplit, { mode: lbl('PAY', 'BANK') }), t: 'money', show: () => false },
    adv5 > 0 ? { k: 'advanceRefund', l: fmt(T.jbAdvRefund, { advance: money(adv5) }), t: 'money', req: true, min: 0, show: v => over5(v) > 0 } : null, adv5 > 0 ? { k: 'advanceRefundMode', l: T.jbAdvRefundMode, t: 'sel', req: true, placeholder: true, o: payOpts1, show: v => over5(v) > 0 } : null,
    { k: 'collName', l: T.jbCollector, max: 60, req: false, hint: T.jbCollectorHint }, { k: 'collMobile', l: T.jbCollectorMobile, t: 'mobile' }, { k: 'oldPartsReturned', l: T.jbOldParts, t: 'sel', req: true, placeholder: true, o: opts('OLD_PARTS') },
    { k: 'itemsReturned', l: T.jbItemsReturned, t: 'check', req: true }, mgr ? { k: 'noScanReason', l: T.jbNoScanReason, max: 200, wide: true } : null, mgr ? { k: 'partsNotSeenReason', l: T.jbPartsNotSeen, max: 200, wide: true } : null, { k: 'pin', l: T.yourPin, t: 'pin', req: true, noFp: !isMgr() }].filter(Boolean));
  const err = h('div', { class: 'errbox', role: 'alert', hidden: true });
  const U = unsureGuard(err, () => [F.el]); /* R37B-01: the delivery boxes are locked after an unsure answer; the button sends the same delivery again */
  const b = btn(T.jbDeliverBtn, async () => {
    if (b.dataset.busy) return; err.hidden = true; const bad = F.check(); if (bad) { err.textContent = bad; err.hidden = false; return; }
    const v = F.get();
    const d = { id: j.id, billNo: v.billNo, payMode: v.payMode, itemsReturned: v.itemsReturned, oldPartsReturned: v.oldPartsReturned, pin: v.pin };
    if (v.collName) d.collectedBy = { name: v.collName, mobile: v.collMobile }; if (v.noScanReason) d.noScanReason = v.noScanReason; if (v.partsNotSeenReason) d.partsNotSeenReason = v.partsNotSeenReason;
    if (cancelledJob) d.finalAmount = v.finalAmount; if (over5(v) > 0) { d.advanceRefund = v.advanceRefund; d.advanceRefundMode = v.advanceRefundMode; }
    if (v.payMode === 'MIXED') { d.paySplit = {}; ['CASH', 'UPI', 'CARD', 'BANK'].forEach(k => { if (v['split' + k]) d.paySplit[k] = v['split' + k]; }); }
    b.dataset.busy = '1'; b.disabled = true; const r = await U.run(() => callConfirmed('job.deliver', d), b); /* R37B-01 */ delete b.dataset.busy; b.disabled = false;
    if (r.cancelled) return;
    if (!r.ok) { F.clearErr(); if (r.field) F.mark(r.field, ''); if (r.code === 'AUTH_PIN_WRONG') F.mark('pin', ''); err.textContent = r.msg; err.hidden = false; return; }
    notify(T.jbDelivered, 'ok'); refresh();
  }, '', { id: 'jobDeliver' });
  const nsw = jobNoScanWait(j); /* R46A-04: said before the counter fills the form (the server stays the guard: the request may be decided meanwhile) */
  return h('div', { class: 'card', id: 'deliverBox' }, h('h3', { text: T.jbDeliver }), nsw ? note(fmt(T.jbDeliverWait, { id: nsw.id, type: lbl('APPR_TYPE', nsw.type), who: jobApprWho(nsw) }), 'bad') : null, F.el, err, h('div', { class: 'btns' }, b));
}
function jobEditDialog(j) {
  const lockedMobile = yes(j.slipSent) && !isMgr();
  return actionDialog({ title: fmt(T.jbEditTitle, { id: j.id }), wide: true, action: 'job.edit', init: j,
    fields: [{ k: 'customer', l: T.fCustomer, max: 60 }, { k: 'mobile', l: T.fMobile, t: /\*/.test(j.mobile || '') ? 'text' : 'mobile', ro: lockedMobile || /\*/.test(j.mobile || '') }, { k: 'brand', l: T.fBrand, t: 'sel', o: () => L().brands || [] }, { k: 'model', l: T.fModelOnly, max: 60 },
      { k: 'problemCode', l: T.jbProblem, t: 'sel', o: () => ((L().problems || []).length ? L().problems.map(c => ({ v: c, t: lbl('PROBLEM', c) })) : opts('PROBLEM')) }, { k: 'problem', l: T.jbProblemText, t: 'area', max: 200 },
      { k: 'receivedWith', l: T.jbReceivedWith, t: 'multi', o: opts('RECEIVED_WITH') }, { k: 'condition', l: T.jbCondition, max: 200, wide: true }, { k: 'devicePassword', l: T.jbPassword, max: 60 }],
    build: (v, F) => { const ch = F.changed(); if (!Object.keys(ch).length) { notify(T.jbNothing, 'ok'); return null; } return { id: j.id, fields: ch }; } });
}
function jobNoScanDialog(sticker) {
  return actionDialog({ title: T.jnTitle, intro: T.jnIntro, wide: true, action: 'job.createNoScan', init: { sticker },
    fields: [{ t: 'sec', l: T.secJob }, { k: 'sticker', l: T.jnSticker, t: 'code', sticker: 'RJ', req: true }, { k: 'reason', l: T.jnReason, t: 'sel', req: true, o: opts('SCAN_MODE', ['NO_POWER', 'NO_OS', 'LOCKED', 'UNSUPPORTED']) }, { t: 'sec', l: T.secCustomer }, { k: 'customer', l: T.fCustomer, req: true, max: 60 }, { k: 'mobile', l: T.fMobile, t: 'mobile', req: true },
      { k: 'whatsapp', l: T.jbWhatsapp, t: 'check', dflt: 'Y' }, { k: 'type', l: T.jnType, t: 'sel', req: true, o: opts('JOB_TYPE', ['IN_SHOP', 'ONSITE']), dflt: 'IN_SHOP' }, { t: 'sec', l: T.secLaptop }, { k: 'brand', l: T.fBrand, t: 'sel', req: true, o: () => L().brands || [] }, { k: 'model', l: T.fModelOnly, max: 60 },
      { k: 'serial', l: T.jnSerial, t: 'code', cam: false, max: 40, noSticker: true }, { k: 'ramSerials', l: T.jnRam, max: 200 }, { k: 'diskSerials', l: T.jnDisk, max: 200 },
      { k: 'problemCode', l: T.jbProblem, t: 'sel', req: true, o: () => ((L().problems || []).length ? L().problems.map(c => ({ v: c, t: lbl('PROBLEM', c) })) : opts('PROBLEM')) }, { k: 'problem', l: T.jbProblemText, t: 'area', req: true, max: 200 },
      { t: 'sec', l: T.secCondition }, { k: 'receivedWith', l: T.jbReceivedWith, t: 'multi', o: opts('RECEIVED_WITH') }, { k: 'receivedOther', l: T.jbReceivedOther, max: 120, req: true, show: v => (v.receivedWith || []).indexOf('OTHER') >= 0 }].concat(intakeFields(true), [{ k: 'condition', l: T.jbCondOther, max: 200, wide: true },
      { t: 'sec', l: T.secPayment }, { k: 'estimate', l: T.jbEstimate, t: 'money' }, { k: 'advance', l: T.jbAdvance, t: 'money' }, { k: 'advanceMode', l: T.jbAdvMode, t: 'sel', req: true, o: payOpts1, show: v => Number(v.advance) > 0 }, { k: 'promisedDate', l: T.jbPromised, t: 'date' },
      { k: 'devicePassword', l: T.jbPassword, max: 60 }, { k: 'techId', l: T.jnTech, t: 'sel', req: true, placeholder: true, ph: T.jnTechPh, o: techOpts }, { k: 'comebackOf', l: T.jnComeback, t: 'code', sticker: 'RJ', cam: false }]),
    build: v => { const d = Object.assign({}, v); const sp = s => String(s || '').split(/[\s,;]+/).map(x => x.trim().toUpperCase()).filter(Boolean); if (v.ramSerials || v.diskSerials) d.typedSerials = { ram: sp(v.ramSerials), disk: sp(v.diskSerials) }; delete d.ramSerials; delete d.diskSerials; d.receivedWith = v.receivedWith || []; intakeSplit(d); if (!(d.intake.body || []).length && !d.condition) { notify(T.jbCondNeed, 'bad'); return null; } return d; },
    ok: r => fmt(T.jnCreated, { id: r.jobId }) + (r.approvalId ? ' ' + T.sentForApproval : '') + ' ' + (r.mailed === 'Y' ? T.jbMailed : fmt(T.jbMailNot, { why: r.mailWhy || '' })), after: r => openJob(r.jobId) });
}
function quickDialog() {
  return actionDialog({ title: T.jqTitle, intro: T.jqIntro, action: 'job.quick', fields: [{ k: 'customer', l: T.fCustomer, req: true, max: 60 }, { k: 'mobile', l: T.fMobile, t: 'mobile', req: true }, { k: 'work', l: T.jqWork, t: 'area', req: true, max: 200 }, { k: 'amount', l: T.jqAmount, t: 'money', req: true, min: 0 },
    { k: 'billNo', l: T.jbBill, max: 40 }, { k: 'payMode', l: T.sePay, t: 'sel', req: true, placeholder: true, o: payOpts1 }], ok: r => fmt(T.jqDone, { id: r.jobId }) });
}

/* ---------- round 92 (owner 2 Dec 2026): the full job card, payments, calls, complaints, PDF slip, technician's month ---------- */
Object.assign(T, {
  jbPayCol: 'Payment', jbCondOther: 'Condition / other damage (write it)', jbCondNeed: 'Tick the body condition or write the damage.', jbSlipPdf: 'Job slip PDF + WhatsApp', jbSlipDl: 'Download slip (PDF)', jbSlipDlTitle: 'Slip downloaded', jbSlipDlText: '{name} is in the Downloads of this device. Send it to the customer on WhatsApp, then press "Mark slip as sent".', jbSlipDlWa: 'Open customer\'s WhatsApp',
  jbPayTitle: 'Payment', jbPayAdd: 'Add payment', jbPayAmount: 'Amount received', jbPayMode: 'Paid by', jbPayNote: 'Note', jbPayDone: 'Payment recorded.', jbPayBalance: '{amount} still to pay',
  jbPayRule: '100% advance of the estimate is mandatory. If you go ahead without it, the owner gets an alert.', jbPayments: 'Payments after intake', jbIntakeAdv: 'Advance at intake',
  jbIntakeTitle: 'Job card details', jbIntakeEdit: 'Edit job card details', jbIntakeSaved: 'Details saved.',
  jbCallsTitle: 'Customer calls', jbCallAsk: 'Customer asked for a callback', jbCallDone: 'Called the customer', jbCallNote: 'What was said', jbCallSaved: 'Recorded.',
  jbCallOpen: 'Callback asked {at} - call before {due}', jbCallLate: 'Callback asked {at} - LATE (due {due})', jbCallOk: 'Callback asked {at} - called {done}',
  jbComplaint: 'Record a complaint', jbCompSrc: 'Complaint came to', jbCompText: 'Complaint', jbCompSelf: 'Solved by me and reported to Aakash (not counted)', jbCompSaved: 'Complaint recorded.',
  jbPdfReady: 'PDF downloaded. WhatsApp opens with the message - attach the PDF in the chat.',
  tmTitle: "Technician's month", tmMonth: 'Month', tmTech: 'Technician', tmShow: 'Show',
  tmJobs: 'Jobs this month (all / mine)', tmShare: 'My share of the jobs', tmSameDay: 'Same-day repairs', tmSameDayBonus: 'Same-day bonus (from the 16th)', tmLate3: 'Jobs over 3 days',
  tmComebacks: 'Comebacks', tmRate: 'Commission rate', tmCommission: 'Commission on net profit', tmAcc: 'Accessories sold (10%)', tmUpg: 'Upgrades / add-ons sold (15%)',
  tmChecks: 'Target allowance checks', tmCheckSD: '10 same-day repairs', tmCheckShare: '40% of the jobs', tmCheckLate: 'Not more than 4 jobs over 3 days', tmCheckManual: 'Reviews and Windows 5 PM rule: checked by Aakash',
  tmHead: 'Repairing Head', tmCb: 'Callbacks asked / on time / late / still open', tmCbBonus: 'Callback bonus Rs 1,000', tmComp: 'Complaints counted', tmCompSelf: 'Solved and reported (not counted)', tmCompBonus: 'No-complaint bonus Rs 1,000',
  yesTxt: 'Yes', noTxt: 'No', none: 'None'
});
const IKF = ['email', 'waNo', 'altMobile', 'city', 'custType', 'source', 'gjRef', 'warranty', 'power', 'display', 'body', 'wsticker', 'mark', 'since', 'prevRepair', 'wants', 'upgrade', 'upgradeText', 'backup', 'pwRefused', 'diagTold', 'urgent', 'estMax', 'callAbove', 'partPref', 'oldParts', 'cameVia', 'viaText', 'outsideLikely', 'rack', 'terms'];
const YNO = () => [{ v: 'Y', t: T.yesTxt }, { v: 'N', t: T.noTxt }];
/* the job card details: forCreate = the new-job form (required boxes, as on the pendrive) */
function intakeFields(forCreate) {
  const r = !!forCreate;
  return [{ k: 'ikHead', t: 'static', l: T.jbIntakeTitle },
    { k: 'email', l: T.jbEmail, t: 'email', req: r, wide: true, hint: T.jbEmailHint },
    { k: 'waNo', l: 'WhatsApp number (if different)', t: 'mobile' }, { k: 'altMobile', l: 'Another number (family)', t: 'mobile' }, { k: 'city', l: 'City / area', max: 40 },
    { k: 'custType', l: 'Customer type', t: 'sel', req: r, placeholder: true, o: opts('IK_CUST') }, { k: 'source', l: 'How did the customer find us?', t: 'sel', placeholder: true, o: opts('IK_SRC') },
    { k: 'gjRef', l: 'GJ sticker / bill number (if bought from GJ)', max: 20 },
    { k: 'warranty', l: 'Warranty', t: 'sel', req: r, placeholder: true, o: opts('IK_WAR') }, { k: 'power', l: 'Laptop power', t: 'sel', req: r, placeholder: true, o: opts('IK_POWER') },
    { k: 'display', l: 'Display', t: 'sel', req: r, placeholder: true, o: opts('IK_DISP') }, { k: 'body', l: 'Body (tick what you see)', t: 'multi', o: opts('IK_BODY') },
    { k: 'wsticker', l: 'GJ warranty sticker', t: 'sel', placeholder: true, o: opts('IK_WST') }, { k: 'mark', l: 'Identifying mark (colour, sticker, scratch)', max: 60 },
    { k: 'since', l: 'Since when / what happened', max: 120, wide: true }, { k: 'prevRepair', l: 'Repaired somewhere else before? Where', max: 60 },
    { k: 'wants', l: 'Customer wants', t: 'sel', req: r, placeholder: true, o: opts('IK_WANTS') }, { k: 'upgrade', l: 'Upgrade wanted', t: 'multi', o: opts('IK_UPG') }, { k: 'upgradeText', l: 'Upgrade details / software list', max: 60 },
    { k: 'backup', l: 'Data backup needed?', t: 'sel', req: r, placeholder: true, o: YNO }, { k: 'pwRefused', l: 'The customer did not give the password', t: 'check' },
    { k: 'diagTold', l: 'Diagnosis fee Rs 400 told (adjusted in the bill)', t: 'check', req: r }, { k: 'urgent', l: 'Urgent / same day', t: 'check' },
    { k: 'estMax', l: 'Estimate up to (if a range)', t: 'money' }, { k: 'callAbove', l: 'Call the customer before the bill goes above', t: 'money' },
    { k: 'partPref', l: 'Part wanted', t: 'sel', placeholder: true, o: opts('IK_PART') }, { k: 'oldParts', l: 'Old part back to the customer?', t: 'sel', placeholder: true, o: YNO },
    { k: 'cameVia', l: 'How did the laptop come?', t: 'sel', req: r, dflt: 'SELF', o: opts('IK_VIA') }, { k: 'viaText', l: 'Courier tracking / that person\'s name and phone', max: 80, req: r, show: v => v.cameVia && v.cameVia !== 'SELF' },
    { k: 'outsideLikely', l: 'May need outside (chip-level) repair', t: 'check' }, { k: 'rack', l: 'Rack / shelf number', max: 10 },
    { k: 'terms', l: 'Customer agreed: data responsibility, 3-day check warranty, 30-day collection policy', t: 'check', req: r }];
}
/* moves the job card details of a form into d.intake */
function intakeSplit(d) {
  const ik = {};
  IKF.forEach(k => { if (Object.prototype.hasOwnProperty.call(d, k)) { const x = d[k]; delete d[k]; if (x === '' || x === null || x === undefined || x === 'N' && ['pwRefused', 'diagTold', 'urgent', 'outsideLikely', 'terms'].indexOf(k) >= 0 || (Array.isArray(x) && !x.length)) return; ik[k] = x; } });
  delete d.ikHead; d.intake = ik; return d;
}
function payPill(j) { if (!j.payStatus) return null; const cls = j.payStatus === 'PAID' ? 'ok' : (j.payStatus === 'PARTLY' ? 'warn' : (j.payStatus === 'NOT_PAID' ? 'bad' : 'plain')); return h('span', { class: 'pill ' + cls, text: lbl('PAY_ST', j.payStatus) }); }
function payCard(j, open) {
  const c = h('div', { class: 'card', id: 'payCard' }, h('h3', { text: T.jbPayTitle }), h('div', { class: 'chips' }, payPill(j), Number(j.balance) > 0 ? h('span', { class: 'pill warn', text: fmt(T.jbPayBalance, { amount: money(j.balance) }) }) : null));
  if (Number(j.balance) > 0 && open) c.appendChild(note(T.jbPayRule, 'warn'));
  if (j.intakeAdvance != null) c.appendChild(kv([[T.jbIntakeAdv, money(j.intakeAdvance)]]));
  if ((j.payments || []).length) { c.appendChild(h('h4', { text: T.jbPayments })); c.appendChild(simpleTable([{ k: 'at', l: T.cAt, fmt: fmtDT }, { k: 'amount', l: T.jbPayAmount, num: true, fmt: money }, { k: 'mode', l: T.jbPayMode, v: p => lbl('PAY', p.mode) }, { k: 'by', l: T.cBy }], j.payments)); }
  if (open && has('job.status')) c.appendChild(h('div', { class: 'btns' }, btn(T.jbPayAdd, () => actionDialog({ title: T.jbPayAdd, action: 'job.pay', fields: [{ k: 'amount', l: T.jbPayAmount, t: 'money', req: true, min: 1, dflt: Number(j.balance) > 0 ? Number(j.balance) : undefined }, { k: 'mode', l: T.jbPayMode, t: 'sel', req: true, placeholder: true, o: payOpts1 }, { k: 'note', l: T.jbPayNote, max: 120 }],
    build: v => ({ id: j.id, amount: v.amount, mode: v.mode, note: v.note }), ok: () => T.jbPayDone }), '', { id: 'jobPayAdd' })));
  return c;
}
function ikText(ik) {
  const L2 = (g, c) => (c ? lbl(g, c) : ''), list = (g, a) => (a || []).map(c => lbl(g, c)).join(', '), yn = x => (x === 'Y' ? T.yesTxt : (x === 'N' ? T.noTxt : ''));
  return [[T.jbEmail, ik.email], ['WhatsApp number', ik.waNo], ['Another number', ik.altMobile], ['City / area', ik.city], ['Customer type', L2('IK_CUST', ik.custType)], ['Found us through', L2('IK_SRC', ik.source)], ['GJ sticker / bill', ik.gjRef],
    ['Warranty', L2('IK_WAR', ik.warranty)], ['Power', L2('IK_POWER', ik.power)], ['Display', L2('IK_DISP', ik.display)], ['Body', list('IK_BODY', ik.body)], ['GJ warranty sticker', L2('IK_WST', ik.wsticker)], ['Identifying mark', ik.mark],
    ['Since / what happened', ik.since], ['Repaired before at', ik.prevRepair], ['Customer wants', L2('IK_WANTS', ik.wants)], ['Upgrade', [list('IK_UPG', ik.upgrade), ik.upgradeText].filter(Boolean).join(' - ')],
    ['Data backup needed', yn(ik.backup)], ['Password not given', ik.pwRefused === 'Y' ? T.yesTxt : ''], ['Diagnosis fee told', yn(ik.diagTold)], ['Urgent', ik.urgent === 'Y' ? T.yesTxt : ''],
    ['Estimate up to', ik.estMax ? money(ik.estMax) : ''], ['Call before the bill goes above', ik.callAbove ? money(ik.callAbove) : ''], ['Part wanted', L2('IK_PART', ik.partPref)], ['Old part back', yn(ik.oldParts)],
    ['Came by', [L2('IK_VIA', ik.cameVia), ik.viaText].filter(Boolean).join(' - ')], ['May need outside repair', ik.outsideLikely === 'Y' ? T.yesTxt : ''], ['Rack / shelf', ik.rack], ['Customer agreed the terms', yn(ik.terms)]].filter(x => x[1]);
}
function intakeCard(j, canEdit) {
  const ik = j.intake || {}, rows = ikText(ik), c = h('div', { class: 'card', id: 'intakeCard' }, h('h3', { text: T.jbIntakeTitle }));
  c.appendChild(rows.length ? kv(rows) : h('p', { class: 'hint', text: T.none }));
  if (canEdit) c.appendChild(h('div', { class: 'btns' }, btn(T.jbIntakeEdit, () => actionDialog({ title: T.jbIntakeEdit, wide: true, action: 'job.intake', init: Object.assign({ cameVia: 'SELF' }, ik), fields: intakeFields(false),
    build: v => { const d = intakeSplit(Object.assign({}, v)); return { id: j.id, intake: d.intake }; }, ok: () => T.jbIntakeSaved }), 'sec', { id: 'jobIntakeEdit' })));
  return c;
}
function callsCard(j, open) {
  const c = h('div', { class: 'card', id: 'callsCard' }, h('h3', { text: T.jbCallsTitle }));
  (j.calls || []).forEach(x => c.appendChild(note(x.calledAt ? fmt(T.jbCallOk, { at: fmtDT(x.askedAt), done: fmtDT(x.calledAt) }) + (x.late ? ' (late)' : '') : fmt(x.late ? T.jbCallLate : T.jbCallOpen, { at: fmtDT(x.askedAt), due: fmtDT(x.dueAt) }), x.late ? 'bad' : (x.calledAt ? 'ok' : 'warn'))));
  const note1 = { k: 'note', l: T.jbCallNote, t: 'area', max: 300 };
  const b = h('div', { class: 'btns' });
  if (open) { b.appendChild(btn(T.jbCallAsk, () => actionDialog({ title: T.jbCallAsk, action: 'job.callAsk', fields: [note1], build: v => ({ id: j.id, note: v.note }), ok: () => T.jbCallSaved }), 'sec', { id: 'jobCallAsk' }));
    b.appendChild(btn(T.jbCallDone, () => actionDialog({ title: T.jbCallDone, action: 'job.call', fields: [note1], build: v => ({ id: j.id, note: v.note }), ok: () => T.jbCallSaved }), 'sec', { id: 'jobCallDone' })); }
  b.appendChild(btn(T.jbComplaint, () => actionDialog({ title: T.jbComplaint, action: 'job.complaint', fields: [{ k: 'source', l: T.jbCompSrc, t: 'sel', req: true, placeholder: true, o: opts('COMPLAINT_SRC') }, { k: 'text', l: T.jbCompText, t: 'area', req: true, max: 300 },
    { k: 'selfResolved', l: T.jbCompSelf, t: 'check', dflt: isMgr() ? 'N' : 'Y', ro: !isMgr() }], build: v => ({ id: j.id, source: v.source, text: v.text, selfResolved: isMgr() ? v.selfResolved : 'Y' }), ok: () => T.jbCompSaved }), 'sec', { id: 'jobComplaint' }));
  c.appendChild(b);
  return c;
}
/* saves the PDF the server made on this device; false when the browser could not */
function savePdf(r, id) {
  try {
    const bin = atob(r.pdf), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([u8], { type: 'application/pdf' })), a = h('a', { href: url, download: r.name || (id + '.pdf') });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); return true;
  } catch (e) { notify(String(e && e.message || e), 'bad'); return false; }
}
/* the job slip as a PDF: downloaded, and WhatsApp opened on the customer's chat with the message (the PDF is attached by hand: WhatsApp lets no page attach a file) */
async function slipPdf(b, j, kind) {
  b.disabled = true; const r = await api('job.slipPdf', { id: j.id, kind }); b.disabled = false;
  if (!r.ok) { notify(r.msg, 'bad'); return; }
  if (!savePdf(r, j.id)) return;
  if (r.waLink && /^https:\/\/wa\.me\//.test(r.waLink)) { window.open(r.waLink, '_blank', 'noopener'); if (kind === 'INTAKE' && !yes(j.slipSent)) api('job.slipSent', { id: j.id, via: 'WHATSAPP' }); }
  notify(T.jbPdfReady, 'ok');
}
/* owner 24 Dec 2026: only the download (Repair team sends the PDF from its own WhatsApp). A download alone does not mark the slip as sent: the
   person opens the customer's chat here, or presses "Mark slip as sent" after sending it. */
async function slipDownload(b, j, kind) {
  b.disabled = true; const r = await api('job.slipPdf', { id: j.id, kind }); b.disabled = false;
  if (!r.ok) { notify(r.msg, 'bad'); return; }
  if (!savePdf(r, j.id)) return;
  const m = openModal({ title: T.jbSlipDlTitle }); m.body.appendChild(note(fmt(T.jbSlipDlText, { name: r.name || (j.id + '.pdf') }), 'ok'));
  let marked = yes(j.slipSent);
  const wa = r.waLink && /^https:\/\/wa\.me\//.test(r.waLink) ? h('a', { class: 'btn good', id: 'slipDlWa', target: '_blank', rel: 'noopener noreferrer', href: r.waLink, text: T.jbSlipDlWa }) : null;
  if (wa) wa.addEventListener('click', () => { if (marked) return; marked = true; api('job.slipSent', { id: j.id, via: 'WHATSAPP' }).then(x => { if (x && x.ok) { j.slipSent = 'Y'; notify(T.jbSlipMarkedAuto, 'ok'); } else marked = false; }); });
  append(m.foot, h('div', { class: 'foot-btns' }, wa, marked ? null : btn(T.jbSlipMark, async e => { const x = await runAction(e.currentTarget, 'job.slipSent', { id: j.id }, { ok: T.jbSlipMarked }); if (x.ok) { j.slipSent = 'Y'; m.close(); } }, 'sec', { id: 'slipDlMark' }), btn(T.close, () => m.close(), 'sec')));
}
function techMonthDialog() {
  const m = openModal({ title: T.tmTitle, full: true }), now = new Date(), months = [];
  for (let i = 0; i < 6; i++) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); const v = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); months.push({ v, t: v }); }
  const F = mkForm([{ k: 'month', l: T.tmMonth, t: 'sel', req: true, o: months, dflt: months[0].v }].concat(isMgr() ? [{ k: 'techId', l: T.tmTech, t: 'sel', req: true, o: techOpts, dflt: (techOpts()[0] || {}).v }] : []));
  const out = h('div', { id: 'tmOut' });
  const show = () => { const v = F.get(); out.textContent = ''; load(out, 'job.techMonth', { month: v.month, techId: v.techId }, (r, box) => drawTechMonth(box, r)); };
  append(m.body, [F.el, h('div', { class: 'btns' }, btn(T.tmShow, show, '', { id: 'tmShow' })), out]);
  append(m.foot, h('div', { class: 'foot-btns' }, btn(T.close, () => m.close(), 'sec')));
  show();
  return m;
}
function drawTechMonth(box, r) {
  const ok = x => (x ? '✅ ' + T.yesTxt : '❌ ' + T.noTxt), hd = r.head || {};
  box.appendChild(h('h3', { text: (r.techName || '') + ' - ' + r.month }));
  box.appendChild(h('div', { class: 'card' }, kv([[T.tmJobs, r.jobsInMonth + ' / ' + r.myJobs], [T.tmShare, r.sharePct + '%'], [T.tmSameDay, String(r.sameDay)], [T.tmSameDayBonus, money(r.sameDayBonus)], [T.tmLate3, String(r.late3)],
    [T.tmComebacks, (r.comebacks || []).length ? r.comebacks.join(', ') : T.none], [T.tmRate, r.commissionPct + '%'], r.commission != null ? [T.tmCommission, money(r.commission)] : null,
    [T.tmAcc, money(r.accessories) + ' → ' + money(r.accessoryCommission)], [T.tmUpg, money(r.upgrades) + ' → ' + money(r.upgradeCommission)]].filter(Boolean))));
  const ck = r.targetChecks || {};
  box.appendChild(h('div', { class: 'card' }, h('h3', { text: T.tmChecks }), kv([[T.tmCheckSD, ok(ck.sameDay10)], [T.tmCheckShare, ok(ck.share40)], [T.tmCheckLate, ok(ck.late3Max4)]]), h('p', { class: 'hint', text: T.tmCheckManual })));
  box.appendChild(h('div', { class: 'card' }, h('h3', { text: T.tmHead }), kv([[T.tmCb, [hd.callbacksAsked, hd.callbacksOnTime, (hd.callbacksLate || []).length, hd.callbacksOpen].join(' / ')], [T.tmCbBonus, ok(hd.callbackBonus)],
    [T.tmComp, (hd.complaints || []).length ? hd.complaints.join('; ') : T.none], [T.tmCompSelf, String(hd.complaintsSelfSolved || 0)], [T.tmCompBonus, ok(hd.complaintBonus)]]),
    (hd.callbacksLate || []).length ? note(hd.callbacksLate.join(', '), 'bad') : null));
}

/* owner 9 Dec 2026: job sheet by e-mail, no pickup PIN, delivered with an earlier date */
Object.assign(T, {
  jbEmail: 'Customer e-mail', jbEmailHint: 'The job sheet is e-mailed to the customer as soon as the job is saved.',
  jbMailed: 'Job sheet e-mailed to the customer.', jbMailedTo: 'Job sheet e-mailed to {email}.', jbMailNot: 'The job sheet was NOT e-mailed ({why}). Use "E-mail job sheet" on the job card.',
  jbMailBtn: 'E-mail job sheet', jbMailSend: 'Send', jbNoEmail: 'No customer e-mail saved yet. Use "E-mail job sheet" to add it and send the job sheet.',
  jbCollectorHint: 'Leave blank if the customer collected it.',
  jbPastBtn: 'Mark delivered (earlier date)', jbPastTitle: 'Mark {id} as delivered', jbPastIntro: 'For a laptop that already went back to the customer. Choose the day it went; the money is counted on that day in all reports.',
  jbPastDate: 'Delivered on', jbPastAmount: 'Final amount (total bill)', jbPastPay: 'Balance paid by (if anything was paid at delivery)', jbPastBill: 'Bill no. (blank = job number)', jbPastDone: 'Marked as delivered.'
});
