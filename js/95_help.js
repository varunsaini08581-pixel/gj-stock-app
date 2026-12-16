/* 95_help.js - GJ Help, the assistant (owner 15 Dec 2026). The Help button in the top bar opens a chat: the staff member writes what
   he wants to do or what went wrong and may add a screenshot; the server (help.ask, 41_help.js) answers in short steps. The screen that is
   open and the last error messages this app showed go along, so "why this error?" can be answered. Nothing is saved on the phone. */
Object.assign(T, {
  hlpBtn: 'Help', hlpTitle: 'GJ Help - ask how to do it', hlpIntro: 'Write what you want to do, or what went wrong. GJ Help already sees the screen you are on and the last error of this app. Problem on another laptop or the pendrive? Take a photo of that screen with this phone. You get the steps.',
  hlpAsk: 'Ask', hlpQ: 'Your question', hlpPh: 'e.g. How do I deliver a repair job? / What does this error mean?', hlpPic: 'Add screenshot', hlpPicChange: 'Change screenshot',
  hlpPicDel: 'Remove', hlpCam: 'Take photo of the screen', hlpLast: 'Explain my last error', hlpLastQ: 'What does my last error mean, and what should I do now?', hlpPicBad: 'This picture could not be read. Take the screenshot again.', hlpWait: 'Thinking...', hlpYou: 'You', hlpBot: 'GJ Help', hlpNew: 'New question',
  hlpLeft: '{n} questions left this month.', hlpPicSent: '(screenshot sent)', hlpNote: 'GJ Help can make mistakes. If the steps do not work, send the screenshot to Aakash sir.',
  hlpSet: 'AI assistant', hlpSetTitle: 'AI assistant (GJ Help)', hlpKey: 'Gemini API key (from Google AI Studio)', hlpKeyHint: 'Paste the key yourself. It is kept on the server only and never shown again. Leave empty to remove the key.',
  hlpSaved: 'Saved.', hlpStatus: 'Key: {key} · Switched on: {on} · Model: {model} · Questions today: {n}', hlpSet1: 'set', hlpSet0: 'not set'
});
const HELP_ERR = []; /* the last error messages this app showed (api replies that failed) - sent with a question */
function helpNoteErr(action, r) {
  if (!r || r.ok || r.cancelled || action === 'help.ask') return;
  HELP_ERR.push({ at: new Date().toTimeString().slice(0, 8), action, code: r.code || '', msg: String(r.msg || '').slice(0, 300) });
  if (HELP_ERR.length > 8) HELP_ERR.shift();
}
function helpScreen() {
  const titles = $$('.modal .modal-title').map(x => x.textContent.trim()).filter(Boolean);
  const view = ($('#view h1') || $('#view h2') || {}).textContent || '';
  return [location.hash || '#home', view.trim(), titles.length ? 'open dialog: ' + titles.join(' > ') : ''].filter(Boolean).join(' | ').slice(0, 200);
}
/* helpShrink: a phone screenshot -> JPEG of at most 1280 px, under ~430 KB of base64 */
async function helpShrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = url; });
    for (const [max, q] of [[1280, 0.72], [1024, 0.6], [800, 0.5]]) {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const d = c.toDataURL('image/jpeg', q).split(',')[1] || '';
      if (d.length && d.length < 430000) return { data: d, preview: 'data:image/jpeg;base64,' + d };
    }
  } catch (e) { /* unreadable picture */ } finally { URL.revokeObjectURL(url); }
  return null;
}
function openHelp() {
  const errs = HELP_ERR.slice(), screen = helpScreen(), hist = [];
  let pic = null, busy = false;
  const m = openModal({ title: T.hlpTitle, wide: true, dirty: () => !!(ta.value.trim() || pic) });
  const log = h('div', { class: 'hlp-log', 'aria-live': 'polite' });
  const ta = h('textarea', { class: 'hlp-q', rows: 3, maxlength: 1000, placeholder: T.hlpPh, 'aria-label': T.hlpQ });
  const fileIn = h('input', { type: 'file', accept: 'image/*', hidden: true });
  const thumb = h('div', { class: 'hlp-thumb', hidden: true });
  const picBtn = btn(T.hlpPic, () => fileIn.click(), 'sec sm');
  const camIn = h('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: true });
  const phone = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  const camBtn = phone ? btn(T.hlpCam, () => camIn.click(), 'sm') : null;
  const last = errs.length ? errs[errs.length - 1] : null;
  const lastBtn = last ? btn(T.hlpLast + ': ' + String(last.msg || last.code).slice(0, 70), () => { ta.value = T.hlpLastQ; send(); }, 'warn-btn sm hlp-last') : null;
  const err = h('div', { class: 'errbox', role: 'alert', hidden: true });
  const left = h('p', { class: 'hint' });
  const ask = btn(T.hlpAsk, send, '');
  const setPic = p => { pic = p; clear(thumb); thumb.hidden = !p; picBtn.textContent = p ? T.hlpPicChange : T.hlpPic; if (p) append(thumb, [h('img', { src: p.preview, alt: '' }), btn(T.hlpPicDel, () => setPic(null), 'ghost sm')]); };
  const takePic = inp => async () => { const f = inp.files && inp.files[0]; inp.value = ''; if (!f) return; const p = await helpShrink(f); if (!p) { err.textContent = T.hlpPicBad; err.hidden = false; return; } err.hidden = true; setPic(p); };
  fileIn.addEventListener('change', takePic(fileIn)); camIn.addEventListener('change', takePic(camIn));
  ta.addEventListener('paste', async e => { const it = [...(e.clipboardData && e.clipboardData.items || [])].find(x => x.type && x.type.indexOf('image/') === 0); if (!it) return; const f = it.getAsFile(); if (!f) return; e.preventDefault(); const p = await helpShrink(f); if (p) setPic(p); });
  const bubble = (who, text, cls) => { const b = h('div', { class: 'hlp-msg ' + cls }, h('div', { class: 'hlp-who', text: who }), h('div', { class: 'hlp-text', text })); log.appendChild(b); b.scrollIntoView({ block: 'nearest' }); return b; };
  async function send() {
    if (busy) return; err.hidden = true;
    const q = ta.value.trim();
    if (!q && !pic) { err.textContent = MSGX.HELP_EMPTY; err.hidden = false; return; }
    busy = true; ask.disabled = true;
    bubble(T.hlpYou, (q || '') + (pic ? (q ? '\n' : '') + T.hlpPicSent : ''), 'me');
    const wait = bubble(T.hlpBot, T.hlpWait, 'bot wait');
    const data = { question: q, screen, errors: errs, appVersion: APP_VERSION, history: hist.slice(-4) };
    if (pic) { data.image = pic.data; data.imageType = 'image/jpeg'; }
    const r = await api('help.ask', data);
    busy = false; ask.disabled = false;
    if (!r.ok) { wait.remove(); err.textContent = r.msg || fmt(T.errGeneric, { code: r.code || '?' }); err.hidden = false; return; }
    wait.classList.remove('wait'); $('.hlp-text', wait).textContent = r.answer || '';
    hist.push({ q: q || '(screenshot)', a: r.answer || '' });
    ta.value = ''; setPic(null); ta.placeholder = T.hlpNew;
    left.textContent = r.left != null ? fmt(T.hlpLeft, { n: r.left }) : '';
  }
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } });
  append(m.body, [h('p', { class: 'intro', text: T.hlpIntro }), lastBtn, log, ta, h('div', { class: 'btns hlp-row' }, camBtn, picBtn, fileIn, camIn), thumb, err, left, h('p', { class: 'hint', text: T.hlpNote })]);
  append(m.foot, h('div', { class: 'foot-btns' }, btn(T.close, () => m.requestClose(), 'sec'), ask));
  setTimeout(() => ta.focus(), 50);
}
const MSGX = { HELP_EMPTY: 'Write what you want to do (or what went wrong), or add a screenshot.' };
/* owner only: Settings -> AI assistant (key, on/off shown) */
async function helpSettings(b) {
  const st = await runAction(b, 'help.status', {}, { ok: false, refresh: false });
  if (!st.ok) return;
  actionDialog({ title: T.hlpSetTitle, intro: fmt(T.hlpStatus, { key: st.keySet ? T.hlpSet1 : T.hlpSet0, on: lbl('YN', st.on ? 'Y' : 'N'), model: st.model || '-', n: st.today || 0 }),
    action: 'help.setKey', pin: true, fields: [{ k: 'key', l: T.hlpKey, hint: T.hlpKeyHint, wide: true, max: 300 }], ok: T.hlpSaved, refresh: false });
}
