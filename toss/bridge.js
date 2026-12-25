// 토스(앱인토스) 연결부: 저장소·공유·안전 영역을 게임에 이어 주고, 저장 데이터를 불러온 뒤 game.js를 실행한다.
import { Storage, Share, User, SafeAreaInsets } from '@apps-in-toss/web-framework';

const KEY = 'vp-all';
const APP = 'office-villain'; // 앱인토스 콘솔에 등록한 appName과 같아야 함
const timeout = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(undefined), ms))]);

function snapshot() {
  const o = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('vp-')) o[k] = localStorage.getItem(k);
  }
  return JSON.stringify(o);
}
let saveT = 0, last = '';
function flush() {
  clearTimeout(saveT); saveT = 0;
  let s; try { s = snapshot(); } catch (e) { return; }
  if (s === last) return;
  last = s;
  Storage.setItem(KEY, s).catch(() => { last = ''; });
}

function applyInsets(v) {
  if (!v) return;
  const r = document.documentElement.style;
  r.setProperty('--sat', (v.top || 0) + 'px');
  r.setProperty('--sab', (v.bottom || 0) + 'px');
  r.setProperty('--sar', (v.right || 0) + 'px');
}

window.PLAT = {
  name: 'toss',
  saved() { if (!saveT) saveT = setTimeout(flush, 1500); },
  async share(d) {
    let link = '';
    try { link = await Share.createLink({ path: 'intoss://' + APP }); } catch (e) {}
    const msg = d.text.replace(/\n?무료 · 설치 없이 바로 참교육 가능/, '') + (link ? '\n' + link : '');
    await Share.sendMessage({ message: msg });
  },
};

async function boot() {
  document.body.classList.add('toss');
  try { applyInsets(SafeAreaInsets.get()); SafeAreaInsets.subscribe({ onEvent: applyInsets }); } catch (e) {}
  try {
    const s = await timeout(Storage.getItem(KEY), 2000);
    if (s) {
      const o = JSON.parse(s);
      for (const k in o) if (k.startsWith('vp-') && typeof o[k] === 'string') localStorage.setItem(k, o[k]);
      last = s;
    }
  } catch (e) {}
  // 사용자 식별키: 한 번만 받아서 저장 (기기를 바꿔도 같은 값)
  if (!localStorage.getItem('vp-uid')) {
    try { const r = await timeout(User.getAnonymousKey(), 2000); if (r && r.hash) localStorage.setItem('vp-uid', JSON.stringify(r.hash)); } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  const sc = document.createElement('script');
  sc.src = 'game.js';
  document.body.appendChild(sc);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
