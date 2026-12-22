/* GJ App v4 — V22 reports (SPEC section 10). Every report has a period picker, Download CSV and Print.
   Column keys are the app's assumption of the server row fields (see APP_NOTES.md); when the server sends its own
   `columns` list it is used instead, and unknown row fields are appended so nothing the server sends is hidden. */
'use strict';
Object.assign(T, {
  rpTitle: 'Reports', rpPick: 'Choose a report', rpFrom: 'From', rpTo: 'To', rpDate: 'Date', rpMonth: 'Month', rpShow: 'Show report', rpTotals: 'Totals', rpNoData: 'No data for this period.', rpGaps: 'Bill numbers missing in the sequence: {list}',
  rpGstNote: 'Excluding GST (estimate)', rpDiff: 'Difference from the live count: {n}', rpExpiredUnsold: 'Dealer warranty expired, unsold: {n}', rpNotCosted: 'Not costed',
  rProfit: 'Profit by month', rModels: 'Model-wise margin', rSales: 'Sales register', rPurchases: 'Purchase register', rDealers: 'Dealer scorecard', kBoosted: 'Boosted batteries', rDealerReturns: 'Dealer returns to settle', rValuation: 'Stock valuation', rAgeing: 'Ageing / slow movers',
  rDayClose: 'Daily closing — stock', rRepair: 'Repair income', rStaff: 'Staff activity', rCustody: 'Custody (ज़िम्मेदारी)', rWarranty: 'Dealer warranty expiry', rCustWarranty: 'Customer warranty register', rParts: 'Parts and accessories',
  rExchanges: 'Exchange / buyback register', rStickers: 'Sticker gaps',
  kMonth: 'Month', kUnits: 'Units sold', kSalesAll: 'Sales (all)', kSalesCosted: 'Sales with cost known', kCost: 'Cost', kProfit: 'Profit', kMargin: 'Margin %', kNotCostedN: 'Not costed (units)', kNotCostedValue: 'Not costed (value)', kReturnsN: 'Returns', kRefunds: 'Refunds',
  kProfitReversed: 'Profit reversed', kNetProfit: 'Net profit (all)', kModel: 'Model', kSub: 'Variant', kBought: 'Units bought', kSold: 'Units sold', kAvgRate: 'Avg. purchase rate', kRateMissing: 'Rate missing', kLowRate: 'Lowest rate', kHighRate: 'Highest rate',
  kAvgSale: 'Avg. sale price', kAvgProfit: 'Avg. profit', kAvgDays: 'Avg. days to sell', kInStock: 'In stock now', kTag: 'Tag', kDealer: 'Dealer', kPo: 'PO', kBillNo: 'Bill no.', kBillDate: 'Bill date', kOrdered: 'Ordered', kGood: 'Received good', kFaulty: 'Faulty on arrival',
  kShort: 'Short', kReturned: 'Returned', kReplaced: 'Replaced', kCreditPending: 'Credit pending', kValue: 'Value', kReceived: 'Received', kUnfit: 'Unfit', kFaultyLater: 'Faulty later', kWrongItem: 'Wrong item', kTransit: 'Transit damage (not in rate)',
  kFaultRate: 'Fault rate %', kWithDealer: 'With dealer now', kCredited: 'Credited', kAvgSettle: 'Avg. days to settle', kFlag: 'Flag', kStock: 'Stock ID', kSent: 'Sent on', kTracking: 'Tracking', kDays: 'Days', kOutcome: 'Outcome', kGroup: 'Group', kN: 'Laptops',
  kNoCost: 'Without cost', kBucket: 'Age', kOldest: 'Oldest (days)', kLine: 'Line', kAmount: 'Amount', kDelivered: 'Jobs delivered', kCollected: 'Collected', kPartsCost: 'Parts cost', kOutCost: 'Outside cost', kNet: 'Net', kZero: 'Zero-amount jobs',
  kCancelParts: 'Cancelled with parts', kUnrepaired: 'Returned unrepaired', kAvgTicket: 'Avg. ticket', kAvgReady: 'Avg. days to ready', kOverdue: 'Over due days', kComebacks: 'Comebacks', kUser: 'Staff member', kScans: 'Pendrive scans', kCycResp: 'Cycles responsible',
  kCycSub: 'Cycles submitted', kCycMiss: 'Cycles missed', kUnscanned: 'Laptops unscanned while responsible', kCounts: 'Counts done', kEntries: 'Entries', kHandSent: 'Handovers sent', kHandAcc: 'Handovers accepted', kNoScan: 'No-scan actions', kSalesN: 'Sales',
  kSalesValue: 'Sales value', kJobs: 'Jobs', kReservations: 'Reservations', kAlerts: 'Alerts caused', kSpot: 'Spot checks missed', kHolder: 'Held by', kKind: 'Kind', kWarrantyTill: 'Warranty till', kDaysLeft: 'Days left', kCustomer: 'Customer', kMobile: 'Mobile',
  kSaleDate: 'Sale date', kType: 'Type', kSpec: 'Specification', kUsed: 'Used', kTech: 'Technician', kAtDealer: 'At dealer', kPulled: 'Pulled', kLow: 'Low stock', kDate: 'Date', kSeller: 'Seller', kId: 'ID proof', kPay: 'Payment mode', kPayee: 'Paid to', kHold: 'Hold until',
  kResale: 'Resale price', kResult: 'Result', kSection: 'Section', kStartedBy: 'Started by', kClosedBy: 'Closed by', kExpected: 'Expected', kFound: 'Found', kMissing: 'Missing', kExtra: 'Extra', kUnknown: 'Unknown', kLate: 'Late lines', kTyped: 'Typed %',
  kDuration: 'Duration (min)', kSticker: 'Missing sticker number', kPrefix: 'Series'
});
const RC = {
  t: (k, l, o) => Object.assign({ k, l }, o), n: (k, l, o) => Object.assign({ k, l, num: true }, o), d: (k, l) => ({ k, l, fmt: v => (v ? fmtDate(v) : '') }), u: (k, l) => ({ k, l, v: r => r[k + 'Name'] || userName(r[k]) }),
  m: (k, l, o) => Object.assign({ k, l, num: true, fmt: v => (v == null || v === '' ? '' : money(v)), csv: r => (r[k] == null ? '' : r[k]) }, o), c: (k, l, g) => ({ k, l, v: r => lbl(g, r[k]) })
};
const profitOnly = { hide: () => !has('profit.view') }, costOnly = { hide: () => !has('cost.view') };
/* Column keys = the server's row fields (server/src/17_reports.js). `shape(r)` turns a reply that is not a plain {rows} list into rows + sections. */
const sect = (title, rows, cols) => ({ title, rows: rows || [], cols });
const REPORTS = [
  { key: 'profit', title: 'rProfit', action: 'report.profit', perm: () => has('profit.view'), period: 'range', cols: () => [RC.t('month', T.kMonth, { main: true }), RC.n('units', T.kUnits), RC.m('salesAll', T.kSalesAll), RC.m('salesCostKnown', T.kSalesCosted), RC.m('cost', T.kCost), RC.m('profit', T.kProfit), RC.n('marginPct', T.kMargin), RC.n('notCostedUnits', T.kNotCostedN), RC.m('notCostedValue', T.kNotCostedValue), RC.n('returns', T.kReturnsN), RC.m('refunds', T.kRefunds), RC.m('profitReversed', T.kProfitReversed), RC.m('laptopNetProfit', T.kLaptopNet), RC.m('kitCost', T.kKitCost), RC.m('partSales', T.kPartSales), RC.m('partCost', T.kPartCost), RC.m('accSales', T.kAccSales), RC.m('accCost', T.kAccCost), RC.m('repairNet', T.kRepairNet), RC.m('cancelledJobCost', T.kCancelledJobCost), RC.m('writeOffLaptops', T.kWoLaptops), RC.m('writeOffReversed', T.kWoBack), RC.m('writeOffAcc', T.kWoAcc), RC.m('writeOffParts', T.kWoParts), RC.m('dealerLoss', T.kDealerLoss), RC.m('dealerParts', T.kDealerParts), RC.m('recovered', T.kRecovered), RC.m('netProfit', T.kNetProfit)],
    shape: r => ({ rows: r.rows || [], exGst: (r.rows || []).filter(x => x.exGst).map(x => Object.assign({ month: x.month }, x.exGst)) }) },
  { key: 'models', title: 'rModels', action: 'report.models', paged: true, perm: () => has('profit.view'), period: 'none', cols: () => [RC.t('model', T.kModel, { main: true }), RC.t('sub', T.kSub), RC.n('bought', T.kBought), RC.n('sold', T.kSold), RC.m('avgRate', T.kAvgRate), RC.n('rateMissing', T.kRateMissing), RC.m('minRate', T.kLowRate), RC.m('maxRate', T.kHighRate), RC.m('avgSalePrice', T.kAvgSale), RC.m('avgProfit', T.kAvgProfit), RC.n('avgDaysToSell', T.kAvgDays), RC.n('inStock', T.kInStock), RC.c('tag', T.kTag, 'TAG')],
    shape: r => ({ rows: [].concat.apply([], (r.rows || []).map(m => [Object.assign({}, m, { sub: T.all })].concat((m.configs || []).map(x => Object.assign({}, x, { model: m.model, sub: x.config }))))),
      /* R49A-07: which dealer is cheaper for a model - per model and dealer, from the dealer purchases (first life) */
      sections: [sect(T.rpByDealer, [].concat.apply([], (r.rows || []).map(m => (m.dealers || []).map(x => Object.assign({ model: m.model }, x)))), [RC.t('model', T.kModel), RC.t('dealer', T.kDealer), RC.n('units', T.kBought), RC.m('avgRate', T.kAvgRate), RC.m('lastRate', T.kLastRate), RC.n('faultRatePct', T.kFaultRate)])] }) },
  { key: 'sales', title: 'rSales', action: 'report.sales', perm: () => has('dash'), period: 'range', cols: () => [RC.d('saleDate', T.kSaleDate), RC.t('billNo', T.kBillNo), RC.t('stockId', T.kStock, { main: true }), RC.t('model', T.kModel, { main: true }), RC.t('serial', T.fSerial), RC.t('customer', T.kCustomer), RC.t('mobile', T.kMobile), RC.m('price', T.fPrice), RC.c('payMode', T.kPay, 'PAY'), RC.d('warrantyTill', T.kWarrantyTill), RC.t('salesperson', T.fSalesperson), RC.t('enteredBy', T.saEntered), RC.t('confirmedBy', T.saConfirmedBy), RC.t('exchangeId', T.saExchange), RC.c('status', T.fStatus, 'SALE_STATUS'), RC.m('cost', T.kCost, profitOnly), RC.m('profit', T.kProfit, profitOnly)],
    shape: r => ({ rows: r.rows || [], totals: r.totals ? { price: r.totals.price, cost: r.totals.cost, profit: r.totals.profit, stockId: fmt(T.rpUnits, { n: r.totals.units }) } : null, gaps: r.billGaps || r.gaps,
      extra: r.returned && r.returned.units ? fmt(T.rpReturnedLine, { n: r.returned.units, v: money(r.returned.price) }) : '' }) }, /* R49A-05: the totals are the sales that stand; returned sales on their own line */
  { key: 'purchases', title: 'rPurchases', action: 'report.purchases', perm: () => has('dash'), period: 'range', cols: () => [RC.t('dealer', T.kDealer, { main: true }), RC.t('month', T.kMonth), RC.t('poNo', T.kPo, { main: true }), RC.c('status', T.fStatus, 'PO_STATUS'), RC.t('bills', T.kBillNo), RC.n('ordered', T.kOrdered), RC.n('receivedGood', T.kGood), RC.n('faulty', T.kFaulty), RC.n('short', T.kShort), RC.n('returned', T.kReturned), RC.n('replaced', T.kReplaced), RC.n('creditPending', T.kCreditPending), RC.m('value', T.kValue)],
    shape: r => ({ rows: r.rows || [], totals: r.totals || null }) },
  { key: 'dealers', title: 'rDealers', action: 'report.dealers', perm: () => has('dash'), period: 'range', cols: () => [RC.t('dealer', T.kDealer, { main: true }), RC.n('received', T.kReceived), RC.n('faultyOnArrival', T.kFaulty), RC.n('unfit', T.kUnfit), RC.n('boostedBatt', T.kBoosted), RC.n('faultyLater', T.kFaultyLater), RC.n('faultyWithinWindow', T.kWithinWindow), RC.n('faultyAfterWindow', T.kAfterWindow), RC.n('wrongItem', T.kWrongItem), RC.n('transitDamage', T.kTransit), RC.n('short', T.kShort), RC.n('faultRatePct', T.kFaultRate), RC.n('returned', T.kReturned), RC.n('withDealerNow', T.kWithDealer), RC.n('replaced', T.kReplaced), RC.n('credited', T.kCredited), RC.n('avgDaysToSettle', T.kAvgSettle), RC.m('avgRate', T.kAvgRate), RC.n('rateMissing', T.kRateMissing), { k: 'flag', l: T.kFlag, v: r => (yes(r.flag) ? T.yes : ''), el: r => (yes(r.flag) ? h('span', { class: 'pill bad', text: T.kFlag }) : null) }],
    shape: r => ({ rows: (r.rows || []).map(x => Object.assign({}, x, { returnWindowDays: undefined })), sections: [sect(T.rpRolling60, (r.rolling60 || []).map(x => Object.assign({}, x, { returnWindowDays: undefined }))), sect(T.rpByModel, r.byModel, [RC.t('model', T.kModel), RC.t('dealer', T.kDealer), RC.n('units', T.kReceived), RC.m('avgRate', T.kAvgRate), RC.m('lastRate', T.kLastRate), RC.n('faultRatePct', T.kFaultRate)])],
      extra: (r.rows || [])[0] && r.rows[0].returnWindowDays != null ? fmt(T.rpWindowNote, { n: r.rows[0].returnWindowDays }) : '' }) }, /* R49A-07 / R49A-14 */
  { key: 'dealerReturns', title: 'rDealerReturns', action: 'report.dealerReturns', perm: () => has('dash'), period: 'none', cols: () => [RC.t('stockId', T.kStock, { main: true }), RC.t('model', T.kModel), RC.t('dealer', T.kDealer, { main: true }), { k: 'sent', l: T.kSent, fmt: v => (v ? fmtDT(v) : '') }, RC.t('tracking', T.kTracking), RC.n('days', T.kDays), RC.m('value', T.kValue, costOnly), { k: 'returned', l: T.ouReturned, v: r => lbl('YN', r.returned) }, RC.c('outcome', T.kOutcome, 'MOVE_OUTCOME'), RC.d('warrantyTill', T.kWarrantyTill)], onRow: r => openLaptop(r.stockId) },
  { key: 'valuation', title: 'rValuation', action: 'report.valuation', perm: () => has('dash'), period: 'none', cols: () => [RC.t('group', T.kGroup, { main: true }), RC.n('laptops', T.kN), RC.m('value', T.kValue), RC.n('withoutCost', T.kNoCost)],
    shape: r => ({ rows: (r.byLocation || []).map(x => ({ group: x.key, laptops: x.laptops, value: x.value, withoutCost: x.withoutCost })).concat([{ group: T.rpLaptopsTotal, laptops: r.laptops, value: r.laptopValue, withoutCost: r.withoutCost }, { group: T.rpPartsValue, value: r.partsValue }].concat(r.partsInJobsValue ? [{ group: T.rpPartsInJobs, value: r.partsInJobsValue }] : [], r.partsAtDealerValue ? [{ group: T.rpPartsAtDealer, value: r.partsAtDealerValue }] : [], r.partsFaultyValue ? [{ group: T.rpPartsFaulty, value: r.partsFaultyValue }] : [], [{ group: T.rpAccValue, value: r.accValue }, { group: T.rpTotalValue, value: r.totalValue }])), /* R49A-13: parts in open jobs / at the dealer / faulty */
      sections: [sect(T.rpByAge, (r.byAge || []).map(x => ({ group: x.key, laptops: x.laptops, value: x.value, withoutCost: x.withoutCost }))), sect(T.rpHistory, r.history)] }) },
  { key: 'ageing', title: 'rAgeing', action: 'report.ageing', paged: true, perm: () => has('dash'), period: 'none', cols: () => [RC.t('id', T.kStock, { main: true }), RC.t('model', T.kModel, { main: true }), RC.t('config', T.kSpec), RC.d('arrivedOn', T.fArrived), RC.n('ageDays', T.fAge), RC.c('section', T.kSection, 'LOCATION'), RC.c('status', T.fStatus, 'STATUS'), RC.m('laptopCost', T.kValue)], onRow: r => openLaptop(r.id),
    shape: r => ({ rows: r.rows || [], total: r.total, sections: [sect(T.rpByAge, (r.buckets || []).map(b => ({ bucket: b.bucket, laptops: b.laptops, value: b.value })), [RC.t('bucket', T.kBucket), RC.n('laptops', T.kN), RC.m('value', T.kValue)])] }) },
  { key: 'dayClose', title: 'rDayClose', action: 'report.dayClose', perm: () => has('dash'), period: 'date', cols: () => [RC.t('line', T.kLine, { main: true }), RC.n('n', T.kN), RC.t('items', T.kStock)],
    shape: r => { const it = r.items || {}, L2 = (k, n, ids) => ({ line: T['dc_' + k] || humanCode(k), n, items: (ids || []).join(', ') }); const mn = r.money || {}, modes = o => Object.keys(o || {}).map(k => lbl('PAY', k) + ' ' + money(o[k])).join(', ');
      return { rows: [L2('opening', r.opening), L2('received', r.received, it.received), L2('customerReturns', r.customerReturns, it.customerReturns)].concat(r.reentries ? [L2('reentries', r.reentries, it.reentries)] : [], [L2('sold', r.sold, it.sold), L2('returnedToDealer', r.returnedToDealer, it.returnedToDealer), L2('writtenOff', r.writtenOff, it.writtenOff)], r.reentryBack ? [L2('reentryBack', r.reentryBack, it.reentryBack)] : [], [L2('closing', r.closing)]).concat(r.liveNow != null ? [L2('liveNow', r.liveNow)] : []),
        difference: r.difference, sections: [sect(T.rpMoney, [{ line: T.dc_laptopSales, amount: modes(mn.laptopSales) }, { line: T.dc_repair, amount: modes(mn.repairCollections) }, { line: T.dc_acc, amount: money(mn.accessorySales || 0) }, { line: T.dc_parts, amount: money(mn.partSales || 0) }, { line: T.dc_refunds, amount: money(mn.refunds || 0) }, { line: T.dc_exchange, amount: money(mn.exchangePayouts || 0) }].concat(Object.keys(mn.exchangeSetOff || {}).length ? [{ line: T.dc_setoff, amount: modes(mn.exchangeSetOff) }] : [], Object.keys(mn.voidedReceived || {}).length ? [{ line: T.dc_voided, amount: modes(mn.voidedReceived) }] : [], Object.keys(mn.duesSales || {}).length ? [{ line: T.dc_dues, amount: modes(mn.duesSales) }] : []), [RC.t('line', T.kLine), RC.t('amount', T.kAmount)])] }; } },
  { key: 'repair', title: 'rRepair', action: 'report.repair', perm: () => has('dash'), period: 'range', cols: () => [RC.t('key', T.kGroup, { main: true }), RC.n('delivered', T.kDelivered), RC.m('collected', T.kCollected), RC.m('partsCost', T.kPartsCost, profitOnly), RC.m('outsideCost', T.kOutCost, profitOnly), RC.m('net', T.kNet, profitOnly), RC.n('zeroAmount', T.kZero), RC.n('cancelledWithParts', T.kCancelParts), RC.n('returnedUnrepaired', T.kUnrepaired), RC.m('avgTicket', T.kAvgTicket), RC.n('avgDaysToReady', T.kAvgReady), RC.n('overDue', T.kOverdue), RC.n('comebacks', T.kComebacks)],
    shape: r => ({ rows: r.rows || [], sections: [sect(T.rpLeakage, (r.leakage || []).map(x => ({ jobId: x.jobId, kind: humanCode(x.kind), technician: x.technician, by: x.by || '', reason: /^[A-Z_]+$/.test(x.reason || '') ? lbl('ZERO_REASON', x.reason) : x.reason || '', cost: x.cost })), [RC.t('jobId', T.jbId), RC.t('kind', T.kKind), RC.t('technician', T.kTech), RC.t('by', T.cBy), RC.t('reason', T.fReason)].concat(has('profit.view') ? [RC.m('cost', T.kCost)] : []))] }) },
  { key: 'staff', title: 'rStaff', action: 'report.staff', perm: () => has('profit.view'), period: 'range', cols: () => [RC.t('name', T.kUser, { main: true }), RC.c('role', T.usRole, 'ROLE'), RC.n('pendriveScans', T.kScans), RC.n('cyclesResponsible', T.kCycResp), RC.n('cyclesSubmitted', T.kCycSub), RC.n('cyclesMissed', T.kCycMiss), RC.n('unscannedWhileResponsible', T.kUnscanned), RC.n('countsDone', T.kCounts), RC.n('entries', T.kEntries), RC.n('handoversSent', T.kHandSent), RC.n('handoversAccepted', T.kHandAcc), RC.n('noScanActions', T.kNoScan), RC.n('salesUnits', T.kSalesN), RC.m('salesValue', T.kSalesValue), RC.n('jobsDelivered', T.kJobs), RC.n('reservations', T.kReservations), RC.n('alertsCaused', T.kAlerts), RC.n('spotChecksMissed', T.kSpot)] },
  { key: 'custody', title: 'rCustody', action: 'report.custody', perm: () => has('dash'), period: 'none', cols: () => [RC.t('group', T.kKind, { main: true }), RC.t('holder', T.kHolder, { main: true }), RC.n('laptops', T.kN), RC.m('value', T.kValue), { k: 'ids', l: T.kStock, v: r => (r.ids || []).join(', ') }],
    shape: r => ({ rows: r.rows || [], sections: [sect(T.rpJobsOutside, (r.jobsOutside || []).map(m => ({ itemId: m.itemId, partner: m.partner, sentBy: m.sentBy, dueAt: m.dueAt })), [RC.t('itemId', T.jbId), RC.t('partner', T.ouPartner), RC.t('sentBy', T.ouSentBy), { k: 'dueAt', l: T.ouDue, fmt: v => (v ? fmtDT(v) : '') }])] }) },
  { key: 'warranty', title: 'rWarranty', action: 'report.warranty', perm: () => has('dash'), period: 'none', cols: () => [RC.t('id', T.kStock, { main: true }), RC.t('model', T.kModel, { main: true }), RC.t('dealer', T.kDealer), RC.d('warrantyTill', T.kWarrantyTill), RC.n('daysLeft', T.kDaysLeft), RC.c('status', T.fStatus, 'STATUS'), RC.c('section', T.kSection, 'LOCATION'), RC.c('fitLevel', T.kResult, 'FIT')], onRow: r => openLaptop(r.id) },
  { key: 'custWarranty', title: 'rCustWarranty', action: 'report.custWarranty', paged: true, perm: () => has('dash'), period: 'none', cols: () => [RC.t('stockId', T.kStock, { main: true }), RC.t('model', T.kModel), RC.t('serial', T.fSerial), RC.t('customer', T.kCustomer, { main: true }), RC.t('mobile', T.kMobile), RC.d('saleDate', T.kSaleDate), RC.t('billNo', T.kBillNo), RC.d('warrantyTill', T.kWarrantyTill), RC.n('daysLeft', T.kDaysLeft), { k: 'comebacks', l: T.kComebacks, v: r => (r.comebacks || []).join(', ') }] },
  { key: 'parts', title: 'rParts', action: 'report.parts', perm: () => has('dash'), period: 'range', cols: () => [RC.c('type', T.kType, 'PART_TYPE'), RC.t('spec', T.kSpec, { main: true }), RC.t('technician', T.kTech), RC.n('fitted', T.kUsed), RC.m('cost', T.kCost, costOnly)],
    shape: r => ({ rows: r.consumption || [], sections: [sect(T.rpByStatus, Object.keys(r.byStatus || {}).map(k => ({ status: lbl('PART_STATUS', k), n: r.byStatus[k] })), [RC.t('status', T.fStatus), RC.n('n', T.kN)]),
      sect(T.kLow, (r.lowStock || []).map(x => ({ type: lbl('PART_TYPE', x.type), spec: x.spec, inStock: x.inStock, reorder: x.reorder })), [RC.t('type', T.kType), RC.t('spec', T.kSpec), RC.n('inStock', T.kInStock), RC.n('reorder', T.ptReorder)]),
      sect(T.kPulled, (r.pulled || []).map(x => ({ partId: x.partId, target: x.target, by: x.by, time: x.time })), [RC.t('partId', T.ptId), RC.t('target', T.ptTarget), RC.t('by', T.cBy), { k: 'time', l: T.cAt, fmt: fmtDT }]),
      sect(T.acTitle, (r.accessories || []).map(x => ({ item: x.item, balance: x.balance, reorder: x.reorder, writeOffs: x.writeOffs, accValue: x.accValue })), [RC.t('item', T.acItem), RC.n('balance', T.acBalance), RC.n('reorder', T.acReorder), RC.n('writeOffs', T.rpWriteOffs)].concat(has('cost.view') ? [RC.m('accValue', T.kValue)] : []))],
      extra: has('cost.view') && r.partsValue != null ? fmt(T.rpPartsStock, { v: money(r.partsValue) }) : '' }) },
  { key: 'exchanges', title: 'rExchanges', action: 'report.exchanges', perm: () => has('dash'), period: 'range', cols: () => [{ k: 'time', l: T.kDate, fmt: v => (v ? fmtDT(v) : '') }, RC.t('id', T.exId, { main: true }), RC.c('kind', T.kKind, 'EX_KIND'), RC.t('customer', T.kSeller, { main: true }), { k: 'idType', l: T.kId, v: r => (r.idType ? lbl('ID_TYPE', r.idType) + (r.idLast4 ? ' …' + r.idLast4 : '') : '') }, RC.m('value', T.kValue), RC.c('payMode', T.kPay, 'PAY'), RC.t('payee', T.kPayee), RC.t('stockId', T.kStock), RC.c('status', T.fStatus, 'EX_STATUS'), RC.d('holdUntil', T.kHold), RC.m('resalePrice', T.kResale, profitOnly), RC.m('resaleProfit', T.kProfit, profitOnly)] },
  { key: 'countHistory', title: 'rpCountHist', action: 'count.history', perm: () => has('dash'), period: 'range', cols: () => [RC.d('date', T.kDate), RC.c('section', T.kSection, 'SECTION'), RC.c('kind', T.kKind, 'COUNT_KIND'), RC.t('startedBy', T.kStartedBy), RC.t('closedBy', T.kClosedBy), RC.n('expected', T.kExpected), RC.n('found', T.kFound), RC.n('missing', T.kMissing), RC.n('extra', T.kExtra), RC.n('unknown', T.kUnknown), RC.n('lateLines', T.kLate), RC.n('noSticker', T.ctNoSticker), RC.n('typedPct', T.kTyped), RC.n('minutes', T.kDuration), RC.c('status', T.fStatus, 'COUNT_STATUS')] },
  { key: 'stickers', title: 'rStickers', action: 'report.stickers', perm: () => has('dash'), period: 'none', cols: () => [RC.t('prefix', T.kPrefix), RC.t('id', T.kSticker, { main: true })],
    shape: r => ({ rows: (r.gj || []).map(id => ({ prefix: 'GJ', id })).concat((r.rj || []).map(id => ({ prefix: 'RJ', id }))), sections: [sect(T.rpVoid, (r.voidStickers || []).map(id => ({ id })), [RC.t('id', T.kSticker)])] }) }
];
/* R49A: report texts of round 49 */
Object.assign(T, { kLaptopNet: 'Laptop profit (net of returns)', kKitCost: 'Free kit cost', kPartSales: 'Part sales', kPartCost: 'Part cost', kAccSales: 'Accessory sales', kAccCost: 'Accessory cost', kRepairNet: 'Repair net', kCancelledJobCost: 'Parts on cancelled jobs',
  kWoLaptops: 'Laptops written off', kWoBack: 'Write-offs reversed', kWoAcc: 'Accessories written off', kWoParts: 'Parts scrapped', kDealerLoss: 'Dealer return loss', kDealerParts: 'Parts gone to the dealer', kRecovered: 'Parts recovered', kLastRate: 'Last rate',
  kWithinWindow: 'Faulty within return window', kAfterWindow: 'Faulty after return window', rpByDealer: 'By dealer', rpByModel: 'By model and dealer', rpReturnedLine: 'Returned by customers (not in the totals): {n} sales, {v}',
  rpWindowNote: 'Return window: {n} days after arrival (setting "Dealer Return Days").', rpPartsInJobs: 'Parts in open repair jobs', rpPartsAtDealer: 'Parts at the dealer', rpPartsFaulty: 'Faulty parts (decision pending)', rpShowing: 'Showing {n} of {total} rows - the rest could not be loaded. Try again.',
  dc_reentryBack: 'Of written off / void: buyback entries rejected (laptop back to the customer)', dc_reentries: 'Of the customer returns: bought back / exchanged' });
Object.assign(T, { rpUnits: '{n} laptops', rpRolling60: 'Last 60 days', rpLaptopsTotal: 'All laptops', rpPartsValue: 'Parts in stock', rpAccValue: 'Accessories in stock', rpTotalValue: 'Total stock value', rpByAge: 'By age', rpHistory: 'Month-end history', rpMoney: 'Money of the day',
  rpLeakage: 'Possible leakage', rpJobsOutside: 'Customer jobs outside', rpByStatus: 'Parts by status', rpWriteOffs: 'Written off', rpPartsStock: 'Parts in stock are worth {v}.', rpVoid: 'Cancelled stickers',
  dc_opening: 'Opening stock', dc_received: 'Received', dc_customerReturns: 'Customer returns', dc_sold: 'Sold', dc_returnedToDealer: 'Returned to dealer', dc_writtenOff: 'Written off / void', dc_closing: 'Closing stock', dc_liveNow: 'In stock now (live)',
  dc_laptopSales: 'Laptop sales', dc_repair: 'Repair collections', dc_acc: 'Accessory sales', dc_parts: 'Part sales', dc_refunds: 'Refunds', dc_exchange: 'Exchange / buyback payouts', dc_setoff: 'Old laptops taken in exchange (set off on the bill, no money)', dc_voided: 'Taken for sales cancelled later with a refund', dc_dues: 'Abandoned laptops sold' });
VIEWS.reports = {
  title: T.rpTitle, perm: () => REPORTS.some(r => r.perm()),
  render(root, arg) {
    const rep = REPORTS.find(r => r.key === arg && r.perm());
    if (!rep) {
      viewHead(root, T.rpTitle); root.appendChild(h('p', { class: 'intro', text: T.rpPick }));
      const tiles = h('div', { class: 'tiles', id: 'reportMenu' }); REPORTS.filter(r => r.perm()).forEach(r => tiles.appendChild(h('button', { type: 'button', class: 'tile', dataset: { rep: r.key }, text: T[r.title] })));
      tiles.appendChild(h('button', { type: 'button', class: 'tile', dataset: { view: 'stock' }, text: T.slTitle }));
      tiles.addEventListener('click', e => { const b = e.target.closest('.tile'); if (!b) return; if (b.dataset.view) go(b.dataset.view); else go('reports', b.dataset.rep); });
      root.appendChild(tiles); return;
    }
    const title = T[rep.title]; viewHead(root, title);
    const pf = rep.period === 'range' ? [{ k: 'from', l: T.rpFrom, t: 'date', req: true, dflt: thisMonth() + '-01' }, { k: 'to', l: T.rpTo, t: 'date', req: true, dflt: todayISO() }] : rep.period === 'date' ? [{ k: 'date', l: T.rpDate, t: 'date', req: true, dflt: todayISO(), maxToday: true }] : [];
    const F = mkForm(pf, {}, { cls: 'filters' }), out = h('div');
    const run = () => { if (F.check()) return; clear(out); const q = rep.paged ? Object.assign(F.get(), { limit: RP_PAGE }) : F.get(); S.refresh = load(out, rep.action, q, async (r, box) => drawReport(box, rep, title, rep.paged ? await rpAll(rep.action, q, r) : r)); }; /* R49A-12: every page */
    append(root, [pf.length ? h('div', { class: 'listbar' }, F.el, btn(T.rpShow, run, '', { id: 'rpShow' })) : null, out]);
    run();
  }
};
/* R49A-12: a paged report (ageing, model-wise margin, customer warranty) is read page by page up to its total; when a page fails the rows
   read so far are shown with "Showing x of y" */
const RP_PAGE = 5000;
async function rpAll(action, q, first) {
  const rows = (first.rows || []).slice(); let total = first.total == null ? rows.length : Number(first.total), guard = 0;
  while (rows.length < total && guard++ < 200) { const r = await api(action, Object.assign({}, q, { offset: rows.length })); if (!r.ok || !(r.rows || []).length) break; rows.push.apply(rows, r.rows); total = r.total == null ? total : Number(r.total); }
  return Object.assign({}, first, { rows, total, cut: rows.length < total });
}
function drawReport(box, rep, title, raw) {
  const r = rep.shape ? Object.assign({}, raw, rep.shape(raw)) : raw;
  const rows = r.rows || [];
  let cols = Array.isArray(r.columns) && r.columns.length ? r.columns.map(c => (c.type === 'money' ? RC.m(c.key, c.label) : (c.type === 'number' ? RC.n(c.key, c.label) : (c.type === 'date' ? RC.d(c.key, c.label) : RC.t(c.key, c.label))))) : rep.cols().filter(c => !(c.hide && c.hide()));
  if (!Array.isArray(r.columns)) { const known = {}; rep.cols().forEach(c => { known[c.k] = 1; known[c.k + 'Name'] = 1; }); const extra = {}; rows.forEach(x => Object.keys(x).forEach(k => { if (!known[k] && typeof x[k] !== 'object') extra[k] = 1; })); ['idLast4', 'userId', 'name', 'techName', 'exGst', 'configs', 'dealerId', 'config', 'moveId', 'saleId'].forEach(k => delete extra[k]); Object.keys(extra).forEach(k => cols.push(RC.t(k, humanCode(k.replace(/([a-z])([A-Z])/g, '$1_$2').toUpperCase())))); }
  if (cols.length) cols[0].main = true;
  box.appendChild(tools(rep.key, title, cols, async () => rows));
  box.appendChild(rows.length ? buildTable(cols, rows, { onRow: rep.onRow, foot: r.totals && !Array.isArray(r.totals) ? r.totals : null }) : h('p', { class: 'empty', text: T.rpNoData }));
  if (Array.isArray(r.gaps) && r.gaps.length) box.appendChild(note(fmt(T.rpGaps, { list: r.gaps.join(', ') }), 'warn'));
  if (r.difference != null && Number(r.difference) !== 0) box.appendChild(note(fmt(T.rpDiff, { n: r.difference }), 'bad'));
  if (r.expiredUnsold != null) box.appendChild(note(fmt(T.rpExpiredUnsold, { n: r.expiredUnsold })));
  if (Array.isArray(r.exGst) && r.exGst.length) { box.appendChild(h('h3', { text: T.rpGstNote })); box.appendChild(buildTable(cols, r.exGst, {})); }
  if (r.extra) box.appendChild(note(r.extra));
  if (raw.cut) box.appendChild(note(fmt(T.rpShowing, { n: rows.length, total: raw.total }), 'warn'));
  (r.sections || []).forEach(s => { if (!s || !Array.isArray(s.rows) || !s.rows.length) return; box.appendChild(h('h3', { text: s.title || '' })); const sc = s.cols || Object.keys(s.rows[0] || {}).filter(k => typeof s.rows[0][k] !== 'object').map(k => (rep.cols().find(c => c.k === k) || RC.t(k, humanCode(k.replace(/([a-z])([A-Z])/g, '$1_$2').toUpperCase())))); box.appendChild(simpleTable(sc, s.rows)); });
}

/* ---- fix round 5: cash book and day close (R5money-03) ---- */
Object.assign(T, { tDayClose: 'Cash and day close', dcTitle: 'Cash and day close', dcOut: 'Record cash in / out', dcClose: 'Close the day', dcOutTitle: 'Cash paid out or put in', dcOutIntro: 'Every rupee that leaves the drawer is recorded here: a vendor payment, a shop expense, cash handed to the owner or taken to the bank. Cash put into the drawer (owner or manager) is recorded here too.',
  dcKind: 'Kind of entry', dcAmount: 'Amount', dcMode: 'Mode', dcNote: 'What for / why', dcRef: 'Bill / reference', dcSaved: 'Cash entry saved', dcCloseTitle: 'Close the day - {date}', dcCloseIntro: 'Count the cash in the drawer and read today\'s UPI total in the merchant app. The owner is told the difference from what the system expects.',
  dcCounted: 'Cash counted in the drawer', dcUpiSeen: 'UPI total in the merchant app', dcHanded: 'Cash handed over now (0 if none)', dcHandedTo: 'Handed to', dcCloseNote: 'Note (required when there is a difference)', dcClosed: 'Day closed. Cash: {cash}; UPI: {upi}.', dcMatches: 'matches', dcShort: '{amount} short', dcOver: '{amount} more than expected',
  dcExpected: 'Cash expected in the drawer', dcOpening: 'Cash left at the last close', dcNetToday: 'Cash received today (net)', dcUpiExp: 'UPI expected', dcPaidOut: 'Cash paid out today', dcNotTallied: 'Entries without a clear pay mode (not in the tally)', dcStatus: 'Day close', dcNotDone: 'Not done yet', dcDoneBy: 'Closed by {by} at {at} - cash difference {cash}, UPI difference {upi}',
  dcEntries: 'Cash paid out today', dcVendors: 'Paid to outside vendors (from the laptops that came back)', dcNoEntries: 'No cash paid out today.', dcMine: 'Your cash entries of today', kKind: 'Kind', kBy: 'By', kTime: 'Time', kNote: 'For', kPartner: 'Vendor', kItem: 'Item',
  pinAskTitle: 'Enter your PIN', pinAskIntro: 'This change needs your PIN.', pinCancelled: 'Cancelled - the PIN was not entered.', jbCheckCharge: 'Amount charged (0 if nothing)', jbAdvRefund: 'Advance refunded now (advance taken: {advance})', jbAdvRefundMode: 'Advance refunded by', jbPartsNotSeen: 'Reason, when a booked part was not seen by the delivery scan (manager)',
  ptScrap: 'Scrap', ptScrapIntro: 'Scrap this faulty part only with the part in your hand. The owner is told.', bSight: 'Record sighting', sgTitle: 'Sighting of {id}', sgIntro: 'This laptop cannot be scanned. Look at it and tick what is present.', sgRam: 'RAM present', sgDisk: 'Disk present', sgScreen: 'Screen present', sgBattery: 'Battery present', sgNote: 'Note (required when something is missing)', sgDone: 'Sighting recorded', sgMissing: 'Sighting recorded - the owner has been told what is missing',
  cfOutsideCharge: 'Outside charge alert above (Rs) - {reason}', usOwnDevices: 'May sign in only on (empty = any approved device)' });
Object.assign(C.TODO, { PARTS_COUNT_DUE: 'Parts count is due - last count {days} days ago', EXEMPT_SIGHT: '{n} laptops that cannot be scanned are waiting for a sighting', DAY_CLOSE: 'Close the day: count the cash and enter the UPI total' });
C.CASH_KIND = { EXPENSE: 'Shop expense', VENDOR: 'Vendor payment', TO_OWNER: 'Handed to the owner', BANK: 'Deposited in the bank', HANDOVER: 'Handed over at the first close of the day', PART_REFUND: 'Refund for a part taken back', CASH_IN: 'Cash put into the drawer', MOVED_IN: 'Counted at this close (entered on a later day)', MOVED_OUT: 'Already counted at an earlier close' }; /* R22-05 / R22-01 */ /* fix round 7: two kinds the server writes itself (R7combo-04 / -03) */
HOME_TILES.push(['dayclose', 'tDayClose', () => has('cash.out')]);
function cashDiffText(v) { v = Number(v) || 0; return v === 0 ? T.dcMatches : fmt(v < 0 ? T.dcShort : T.dcOver, { amount: money(Math.abs(v)) }); }
/* fix round 6: the count is blind (R6diff-08) - no expected amount before the close; the view can show and close an earlier open day
   (R6diff-12); a close takes in every day since the last close (R6diff-01 / -02 / -03) */
Object.assign(T, { dcCloseIntro: 'Count the cash in the drawer now and read the UPI total in the merchant app. The expected amounts are shown after you close; the owner is told any difference.',
  dcDay: 'Day', dcShowDay: 'Show day', dcCloseDate: 'Close for the day', dcUpiSeenDays: 'UPI total in the merchant app for {days}', dcBlind: 'The expected cash and UPI are shown after the day is closed.',
  dcTakesIn: 'This close also takes in the days that were not closed: {days}. Add their UPI totals to the UPI figure.', dcOpenDay: '{date} was not closed. Close it first (before today\'s first sale if you can), or close today - the close takes that day in.',
  dcCovered: 'This day was not closed on its own: it is inside the close of {date}.', dcLate: 'Money recorded on days already closed (inside the expected cash)', dcAfter: 'Recorded after this close (goes into the next close)', dcUpiRefunds: 'UPI refunds given (check the bank)',
  dcOutRefVendor: 'Laptop / job number or bill (for a vendor: GJ-... or RJ-..., so the payment is tied to the work)', dcCountedNow: 'Cash counted in the drawer now', dcCloseOlder: 'Close {date}',
  dcLink: 'Counted at an earlier close', dcLinkTitle: 'Money already counted at an earlier close', dcLinkIntro: 'Use this when a sale or repair delivery is entered today, but its cash was already in the drawer at the close of an earlier day (that close found extra cash). The money then belongs to that close and is not expected again today. Only before today\'s close, only for a sale or job entered after that close and paid in cash, and at most its cash. A link by anyone but the owner is reported to the owner at once.',
  dcLinkDay: 'Day the cash was in the drawer', dcLinkRef: 'Sale or job number (SL-... or RJ-...)', dcLinked: 'Linked to the close of {date}', dcOutAbove: 'Saved. This payout is more than the cash the drawer should hold - the owner has been told. Record cash put into the drawer if that happened.' });
VIEWS.dayclose = {
  title: T.dcTitle, perm: () => has('cash.out'),
  render(root) {
    const mgr = has('cash.close'); let cur = null, day = todayISO();
    const outDlg = () => actionDialog({ title: T.dcOutTitle, intro: T.dcOutIntro, action: 'cash.out', fields: [{ k: 'kind', l: T.dcKind, t: 'sel', req: true, placeholder: true, o: () => opts('CASH_KIND', mgr ? ['EXPENSE', 'VENDOR', 'TO_OWNER', 'BANK', 'CASH_IN'] : ['EXPENSE', 'VENDOR']) }, { k: 'amount', l: T.dcAmount, t: 'money', req: true, min: 1 },
      { k: 'mode', l: T.dcMode, t: 'sel', req: true, o: payOpts1, dflt: 'CASH' }, { k: 'note', l: T.dcNote, req: true, max: 200, wide: true }, { k: 'ref', l: T.dcOutRefVendor, max: 60, wide: true }], ok: r => ((r.warnings || []).indexOf('CASH_OUT_ABOVE_DRAWER') >= 0 ? T.dcOutAbove : T.dcSaved) });
    /* R22-01: money entered today that was already counted as extra cash at an earlier close (a delivery or sale entered late) */
    const linkDlg = () => actionDialog({ title: T.dcLinkTitle, intro: T.dcLinkIntro, action: 'cash.link', fields: [{ k: 'day', l: T.dcLinkDay, t: 'date', req: true, maxToday: true }, { k: 'amount', l: T.dcAmount, t: 'money', req: true, min: 1 },
      { k: 'ref', l: T.dcLinkRef, req: true, max: 60 }, { k: 'note', l: T.dcNote, max: 200, wide: true }], ok: r => (r.approvalId ? (r.msg || T.sentForApproval) : fmt(T.dcLinked, { date: fmtDate(r.closeDay) })) }); /* RVV: the manager's link is an owner approval */
    const closeDlg = (forDay) => {
      const d0 = forDay || todayISO(), days = cur && cur.date === d0 && (cur.upiDays || []).length ? cur.upiDays.map(fmtDate).join(' + ') : fmtDate(d0), skipped = cur && cur.date === d0 ? (cur.notClosedDays || []) : [];
      actionDialog({ title: fmt(T.dcCloseTitle, { date: fmtDate(d0) }), intro: T.dcCloseIntro, warn: skipped.length ? fmt(T.dcTakesIn, { days: skipped.map(fmtDate).join(', ') }) : null, action: 'cash.close', pin: true, submit: T.dcClose,
        fields: [{ k: 'date', l: T.dcCloseDate, t: 'date', req: true, maxToday: true, dflt: d0 }, { k: 'countedCash', l: T.dcCountedNow, t: 'money', req: true, min: 0 }, { k: 'upiSeen', l: fmt(T.dcUpiSeenDays, { days }), t: 'money', req: true, min: 0 },
          { k: 'handedOver', l: T.dcHanded, t: 'money', min: 0, dflt: 0 }, { k: 'handedTo', l: T.dcHandedTo, max: 60, req: true, show: v => Number(v.handedOver) > 0 }, { k: 'note', l: T.dcCloseNote, t: 'area', max: 300, wide: true }],
        init: { date: d0 }, ok: r => fmt(T.dcClosed, { cash: cashDiffText(r.cashDiff), upi: cashDiffText(r.upiDiff) }) });
    };
    const dayIn = h('input', { type: 'date', id: 'cashDay', value: day, max: todayISO(), 'aria-label': T.dcDay });
    dayIn.addEventListener('change', () => { if (dayIn.value && dayIn.value <= todayISO()) { day = dayIn.value; if (S.refresh) S.refresh(); } });
    viewHead(root, T.dcTitle, [btn(T.dcOut, outDlg, 'sec', { id: 'cashOut' }), mgr ? btn(T.dcLink, linkDlg, 'sec', { id: 'cashLink' }) : null, mgr ? btn(T.dcClose, () => closeDlg(cur && cur.canClose === 'Y' ? cur.date : todayISO()), '', { id: 'cashClose' }) : null]);
    if (mgr) root.appendChild(h('div', { class: 'toolbar' }, h('label', { for: 'cashDay', text: T.dcShowDay + ' ' }), dayIn));
    const out = h('div'); root.appendChild(out);
    S.refresh = load(out, 'cash.day', () => ({ date: day }), (r, box) => {
      cur = r; const ent = r.entries || [];
      if (mgr) {
        const cl = r.closed;
        if (r.openDay && r.openDay !== r.date) box.appendChild(h('div', { class: 'note warn' }, h('span', { text: fmt(T.dcOpenDay, { date: fmtDate(r.openDay) }) + ' ' }), btn(fmt(T.dcCloseOlder, { date: fmtDate(r.openDay) }), () => { day = r.openDay; dayIn.value = day; S.refresh(); }, 'sec', { id: 'cashCloseOpenDay' })));
        if (r.coveredBy) box.appendChild(note(fmt(T.dcCovered, { date: fmtDate(r.coveredBy) })));
        if (r.blind === 'Y') box.appendChild(note(T.dcBlind));
        if ((r.notClosedDays || []).length && r.canClose === 'Y') box.appendChild(note(fmt(T.dcTakesIn, { days: r.notClosedDays.map(fmtDate).join(', ') }), 'warn'));
        box.appendChild(h('div', { class: 'card' }, kv([r.blind === 'Y' ? null : [T.dcOpening, money(r.openingCash)], r.blind === 'Y' ? null : [T.dcNetToday, money(r.cashReceivedNet)], r.blind === 'Y' ? null : [T.dcExpected, money(r.cashExpected)], r.blind === 'Y' ? null : [T.dcUpiExp, money(r.upiExpected)], r.blind !== 'Y' && r.upiRefunds ? [T.dcUpiRefunds, money(r.upiRefunds)] : null,
          [T.dcPaidOut, money((r.paidOut || {}).CASH || 0)], r.notTallied ? [T.dcNotTallied, money(r.notTallied)] : null,
          (r.lateDays || []).length ? [T.dcLate, r.lateDays.map(x => fmtDate(x.day) + ': ' + money(x.cash) + (x.upi ? ' / UPI ' + money(x.upi) : '')).join('; ')] : null,
          r.afterClose && (r.afterClose.cash || r.afterClose.upi) ? [T.dcAfter, money(r.afterClose.cash) + (r.afterClose.upi ? ' / UPI ' + money(r.afterClose.upi) : '')] : null,
          [T.dcStatus, cl ? fmt(T.dcDoneBy, { by: cl.by, at: fmtDT(cl.at), cash: cashDiffText(cl.cashDiff), upi: cashDiffText(cl.upiDiff) }) : T.dcNotDone]])));
        if ((r.vendorPayments || []).length) { box.appendChild(h('h3', { text: T.dcVendors })); box.appendChild(buildTable([RC.t('item', T.kItem, { main: true }), RC.t('partner', T.kPartner), RC.m('amount', T.dcAmount), { k: 'mode', l: T.dcMode, v: x => lbl('PAY', x.mode) }, RC.t('by', T.kBy)], r.vendorPayments)); }
      }
      box.appendChild(h('h3', { text: mgr ? T.dcEntries : T.dcMine }));
      box.appendChild(ent.length ? buildTable([{ k: 'kind', l: T.kKind, v: x => lbl('CASH_KIND', x.kind), main: true }, RC.m('amount', T.dcAmount), { k: 'mode', l: T.dcMode, v: x => lbl('PAY', x.mode) }, RC.t('note', T.kNote), RC.t('by', T.kBy), { k: 'time', l: T.kTime, fmt: v => (v ? fmtDT(v) : '') }], ent) : h('p', { class: 'empty', text: T.dcNoEntries }));
    });
  }
};

/* ---- CASH-OFF (4.0.4, owner decision 19 Nov 2026): the cash day close can be switched off on the server (Config "Cash Close" = N, the
   default). "Cash and day close" above needs the permission cash.out, which the server gives to nobody while it is off. In its place the owner
   and the manager get "Day money" (permission cash.summary): the money of a day by mode, read only, computed from the records
   (report.daySummary) - no count, no expected amount, no alert. With "Cash Close" = Y the old screen is back and this one is hidden. */
Object.assign(T, { tDayMoney: 'Day money', dmTitle: 'Day money', dmIntro: 'The money of the day from the records: what was received for sales and repairs, and what was given back or paid out, by mode. Read only - nothing is counted or compared here.',
  dmLine: 'Money', dmCash: 'Cash', dmUpi: 'UPI', dmCard: 'Card', dmBank: 'Bank', dmOther: 'Mode not clear', dmTotal: 'Total',
  dm_sales: 'Sales received (laptops, accessories, parts, balances collected, advances)', dm_repairs: 'Repairs received (deliveries and job advances)', dm_refunds: 'Refunds given', dm_buybacks: 'Paid for laptops bought or taken in exchange', dm_vendors: 'Paid to outside vendors', dm_otherOut: 'Other payouts in the cash book', dm_net: 'Net money of the day',
  dmCounts: 'Count of the day', dmBills: 'Bills', dmLaptops: 'Laptops sold', dmRepairs: 'Repairs delivered', dmJobAdv: 'Job advances taken', dmAcc: 'Accessory sales', dmParts: 'Part sales', dmRefundsN: 'Refunds', dmBuybacks: 'Laptops bought or taken in exchange', dmVendorsN: 'Vendor payments', dmDue: 'Balance due on the bills of this day (not received yet)',
  apCashOff: 'The cash day close is switched off. This request no longer changes anything - dismiss it.', apDismiss: 'Dismiss', apDismissed: 'Request dismissed',
  apCashRecvQ: 'Did you receive this cash?', apCashRecvYes: 'Yes', apCashRecvNo: 'No', apCashRecvUnsure: 'Not sure' }); /* 4.0.5 (RVM-08) */
HOME_TILES.push(['daymoney', 'tDayMoney', () => has('cash.summary')]);
VIEWS.daymoney = {
  title: T.dmTitle, perm: () => has('cash.summary'),
  render(root) {
    let day = todayISO();
    const dayIn = h('input', { type: 'date', id: 'dmDay', value: day, max: todayISO(), 'aria-label': T.dcDay });
    dayIn.addEventListener('change', () => { if (dayIn.value && dayIn.value <= todayISO()) { day = dayIn.value; if (S.refresh) S.refresh(); } });
    viewHead(root, T.dmTitle, []);
    root.appendChild(note(T.dmIntro));
    root.appendChild(h('div', { class: 'toolbar' }, h('label', { for: 'dmDay', text: T.dcShowDay + ' ' }), dayIn));
    const out = h('div', { id: 'dmBox' }); root.appendChild(out);
    S.refresh = load(out, 'report.daySummary', () => ({ date: day }), (r, box) => {
      const rows = r.rows || [], anyOther = rows.some(x => Number(x.other));
      const mc = (k, l) => ({ k, l, num: true, v: x => (x.out === 'Y' && Number(x[k]) ? '− ' : '') + money(x[k] || 0) });
      box.appendChild(buildTable([{ k: 'line', l: T.dmLine, main: true, v: x => T['dm_' + x.line] || humanCode(x.line) }, mc('cash', T.dmCash), mc('upi', T.dmUpi), mc('card', T.dmCard), mc('bank', T.dmBank)].concat(anyOther ? [mc('other', T.dmOther)] : [], [mc('total', T.dmTotal)]), rows));
      const c = r.counts || {}, n = v => String(Number(v) || 0);
      box.appendChild(h('div', { class: 'card', id: 'dmCounts' }, h('h3', { text: T.dmCounts }), kv([[T.dmBills, n(c.bills)], [T.dmLaptops, n(c.laptopsSold)], [T.dmRepairs, n(c.repairsDelivered)], [T.dmJobAdv, n(c.jobAdvances)], [T.dmAcc, n(c.accessorySales)], [T.dmParts, n(c.partSales)],
        [T.dmRefundsN, n(c.refunds)], [T.dmBuybacks, n(c.buybacks)], [T.dmVendorsN, n(c.vendorPayments)], Number(r.balanceDueOnBills) ? [T.dmDue, money(r.balanceDueOnBills)] : null])));
    });
  }
};
