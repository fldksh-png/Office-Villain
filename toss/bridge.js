// 토스(앱인토스) 연결부: 저장소·공유·안전 영역을 게임에 이어 주고, 저장 데이터를 불러온 뒤 game.js를 실행한다.
import { Storage, Share, User, SafeAreaInsets, graniteEvent, closeView } from '@apps-in-toss/web-framework';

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
  back: () => askExit(),
  saved() { if (!saveT) saveT = setTimeout(flush, 1500); },
  async share(d) {
    let link = '';
    try { link = await Share.createLink({ path: 'intoss://' + APP }); } catch (e) {}
    const msg = d.text.replace(/\n?무료 · 설치 없이 바로 참교육 가능/, '') + (link ? '\n' + link : '');
    await Share.sendMessage({ message: msg });
  },
};


// 시스템 뒤로가기: 바로 닫지 않고 게임을 멈춘 뒤 나갈지 물어본다
function askExit() {
  if (document.getElementById('tossExit')) return;
  try { window.VP_HOOK && VP_HOOK.pause && VP_HOOK.pause(); } catch (e) {}
  flush();
  const d = document.createElement('div');
  d.id = 'tossExit';
  d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;font-family:inherit';
  d.innerHTML = '<div style="background:#fff;border:3px solid #111;border-radius:18px;padding:22px 20px 16px;width:min(300px,82vw);text-align:center;box-shadow:0 6px 0 #111">'
    + '<b style="font-size:19px;display:block;margin-bottom:8px">게임을 그만할까요?</b>'
    + '<p style="margin:0 0 16px;color:#555;font-size:14px">참교육 기록은 저장돼 있어요.</p>'
    + '<div style="display:flex;gap:8px"><button id="tossStay" style="flex:1;padding:12px;border:2px solid #111;border-radius:12px;background:#ffd84d;font-weight:800;font-size:15px">계속하기</button>'
    + '<button id="tossLeave" style="flex:1;padding:12px;border:2px solid #111;border-radius:12px;background:#fff;font-weight:800;font-size:15px">나가기</button></div></div>';
  document.body.appendChild(d);
  const close = () => { d.remove(); try { window.VP_HOOK && VP_HOOK.resume && VP_HOOK.resume(); } catch (e) {} };
  d.querySelector('#tossStay').onclick = close;
  d.onclick = e => { if (e.target === d) close(); };
  d.querySelector('#tossLeave').onclick = () => { closeView().catch(() => {}); };
}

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
  try { graniteEvent.addEventListener('backEvent', { onEvent: askExit }); } catch (e) {}
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  const sc = document.createElement('script');
  sc.src = 'game.js';
  document.body.appendChild(sc);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
