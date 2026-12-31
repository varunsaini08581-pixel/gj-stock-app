/* GJ App 5 — icon set (owner 9 Dec 2026, design system). Simple 24 px line icons drawn for the GJ App (no external font or host).
   icon(name) returns an inline SVG element (no inline style: the page CSP allows only the app stylesheet). Unknown names return null. */
'use strict';
const ICON_PATHS = {
  scan: ['M3 7V5a2 2 0 0 1 2-2h2', 'M17 3h2a2 2 0 0 1 2 2v2', 'M21 17v2a2 2 0 0 1-2 2h-2', 'M7 21H5a2 2 0 0 1-2-2v-2', 'M7 12h10'],
  stock: ['M21 8 12 3 3 8v8l9 5 9-5z', 'M3 8l9 5 9-5', 'M12 13v8'],
  sell: ['M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2', 'M10 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2', 'M18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2'],
  sales: ['M6 2h12v20l-3-2-3 2-3-2-3 2z', 'M9 7h6', 'M9 11h6', 'M9 15h4'],
  reservations: ['M8 2v4', 'M16 2v4', 'M4 6h16v15H4z', 'M4 10h16', 'M9 15l2 2 4-4'],
  exchanges: ['M17 3l4 4-4 4', 'M21 7H8a4 4 0 0 0-4 4', 'M7 21l-4-4 4-4', 'M3 17h13a4 4 0 0 0 4-4'],
  jobs: ['M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.8-.4-.4-2.8z'],
  parts: ['M7 7h10v10H7z', 'M9 2v3', 'M15 2v3', 'M9 19v3', 'M15 19v3', 'M2 9h3', 'M2 15h3', 'M19 9h3', 'M19 15h3'],
  acc: ['M3 14v-2a9 9 0 0 1 18 0v2', 'M3 14h4v6H5a2 2 0 0 1-2-2z', 'M21 14h-4v6h2a2 2 0 0 0 2-2z'],
  receive: ['M3 7h11v10H3z', 'M14 10h4l3 3v4h-7', 'M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4', 'M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4'],
  parcels: ['M21 8 12 3 3 8v8l9 5 9-5z', 'M7.5 5.5l9 5'],
  po: ['M9 3h6v3H9z', 'M5 5h4', 'M15 5h4v16H5V5', 'M9 12h6', 'M9 16h4'],
  dealers: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M22 21v-2a4 4 0 0 0-3-3.9', 'M16 3.1a4 4 0 0 1 0 7.8'],
  outside: ['M7 17 17 7', 'M8 7h9v9', 'M5 21h14'],
  count: ['M9 6h11', 'M9 12h11', 'M9 18h11', 'M3 6l1.5 1.5L7 5', 'M3 12l1.5 1.5L7 11', 'M3 18l1.5 1.5L7 17'],
  cycle: ['M21 12a9 9 0 0 1-15.5 6.2', 'M3 12a9 9 0 0 1 15.5-6.2', 'M18 2v4h-4', 'M6 22v-4h4'],
  rota: ['M8 2v4', 'M16 2v4', 'M4 6h16v15H4z', 'M4 10h16', 'M8 14h2', 'M14 14h2', 'M8 18h2'],
  approvals: ['M22 11.1V12a10 10 0 1 1-5.9-9.1', 'M22 4 12 14l-3-3'],
  alerts: ['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9', 'M10.3 21a1.9 1.9 0 0 0 3.4 0'],
  dash: ['M3 3v18h18', 'M7 15l4-4 3 3 5-6'],
  reports: ['M4 20V10', 'M10 20V4', 'M16 20v-7', 'M22 20H2'],
  bulk: ['M12 2 2 7l10 5 10-5z', 'M2 17l10 5 10-5', 'M2 12l10 5 10-5'],
  staff: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8'],
  devices: ['M7 2h10v20H7z', 'M11 18h2'],
  settings: ['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6', 'M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'],
  log: ['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5', 'M12 7v5l4 2'],
  pin: ['M15.5 7.5a3.5 3.5 0 1 0-4.9 4.9L3 20v1h3v-2h2v-2h2l2.6-2.6a3.5 3.5 0 0 0 2.9-6.9z'],
  fp: ['M12 10v4', 'M8.5 6.5A6 6 0 0 1 18 11v2', 'M6 11a6 6 0 0 1 .5-2.4', 'M6 15v-2', 'M9 20a9 9 0 0 1-1-4v-4a4 4 0 0 1 8 0v3', 'M16 19v-1', 'M12 18v3'],
  more: ['M5 5h4v4H5z', 'M15 5h4v4h-4z', 'M5 15h4v4H5z', 'M15 15h4v4h-4z'],
  dayclose: ['M3 7h18v12H3z', 'M3 11h18', 'M16 15h2'],
  daymoney: ['M6 4h12', 'M6 8h12', 'M15 21 6 12h3a4 4 0 0 0 0-8'],
  swap: ['M7 7h13', 'M16 3l4 4-4 4', 'M17 17H4', 'M8 13l-4 4 4 4'],
  rupee: ['M6 4h12', 'M6 9h12', 'M6 4h4a4.5 4.5 0 0 1 0 9H6l8 7'],
  home: ['M3 10l9-7 9 7v11H3z', 'M9 21v-7h6v7'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16', 'M21 21l-4.3-4.3'],
  chevron: ['M9 6l6 6-6 6'],
  dots: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  inbox: ['M22 12h-6l-2 3h-4l-2-3H2', 'M5.5 5h13L22 12v7H2v-7z'],
  info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20', 'M12 16v-4', 'M12 8h.01'],
  warn: ['M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', 'M12 9v4', 'M12 17h.01']
};
function icon(name, cls) {
  const ps = ICON_PATHS[name]; if (!ps) return null;
  const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false'); s.setAttribute('class', 'ico' + (cls ? ' ' + cls : ''));
  ps.forEach(d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); s.appendChild(p); });
  return s;
}
/* a count on a tile or a tab: never a wall of digits */
const badgeText = n => (n > 99 ? '99+' : String(n));
