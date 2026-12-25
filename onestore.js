// 원스토어(AI Games) 웹게임 페이지: index.html → onestore/index.html + onestore/game.js
// 원스토어 H5 Game SDK를 먼저 초기화한 뒤 게임을 실행한다. (sh build.sh 가 자동 실행)
const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const i = html.lastIndexOf('<script>'), j = html.lastIndexOf('</script>');
let game = html.slice(i + 8, j);
const boot = `<script type="module">
import { createSDK } from "https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js";
const sdk = createSDK(), H = () => window.VP_HOOK || {};
// 원스토어 광고 지면 ID (ONEconsole > 수익화 > 인앱 광고에서 발급). 비어 있으면 광고 기능이 모두 꺼진다.
const AD = { rewarded: "", interstitial: "" };
let ready = false;
const wait = ms => new Promise(r => setTimeout(r, ms));
// 게임(k-ui.js)이 쓰는 광고 창구. rewarded() → 'ok'(지급) | 'none'(보여 줄 광고 없음, 보상 없음) | 'skip'(중도 종료) | 'fail'
window.PLAT = Object.assign(window.PLAT || {}, { ads: {
  // 보상 확인(getRewardStatus)이 안 되는 구버전 앱(원스토어 v8.41.0 미만)에서는 보상형 광고를 아예 끔 → 게임은 광고 없는 웹판처럼 동작
  rw: () => ready && !!AD.rewarded && sdk.ads.isSupported("rewarded") && sdk.ads.isSupported("getRewardStatus"),
  it: () => ready && !!AD.interstitial && sdk.ads.isSupported("interstitial"),
  async rewarded(onCheck) {
    const requestId = "vp-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10); // 광고마다 새로 발급
    const r = await sdk.ads.showRewardedAsync({ placementId: AD.rewarded, requestId });
    sdk.ads.loadRewarded({ placementId: AD.rewarded });
    if (r.status === "dismissed") return "skip";
    if (r.status === "failed") return ["no_fill", "ad_opt_out", "platform_not_supported"].includes(r.reason) ? "none" : "fail"; // 광고가 안 나오면 보상 없음(원스토어 정책)
    if (r.status !== "rewarded") return "fail";
    // 게임 서버가 없어 포스트백 대신 광고 서버 보상 수신을 조회 (2초 간격, 최대 30초)
    onCheck && onCheck();
    const end = Date.now() + 30000;
    while (Date.now() < end) {
      const s = await sdk.ads.getRewardStatusAsync(requestId);
      if (s.status === "received") return "ok";
      if (s.status === "failed") { console.warn("reward check failed", s.reason, requestId); return "fail"; }
      await wait(2000);
    }
    return "fail";
  },
  async inter() {
    const r = await sdk.ads.showInterstitialAsync({ placementId: AD.interstitial });
    sdk.ads.loadInterstitial({ placementId: AD.interstitial });
    return r;
  }
}});
sdk.on("pause", () => H().pause && H().pause());
sdk.on("resume", () => H().resume && H().resume());
sdk.on("exit", () => {});
sdk.initializeAsync().then(async info => {
  if (info && info.safeArea) document.documentElement.style.setProperty("--sat", (info.safeArea.top || 0) + "px");
  ready = !!info && !info.err;
  sdk.setLoadingProgress(40);
  await window.__vpLoad();
  sdk.setLoadingProgress(100);
  await sdk.startGameAsync();
  if (ready && AD.rewarded) sdk.ads.loadRewarded({ placementId: AD.rewarded });
  if (ready && AD.interstitial) sdk.ads.loadInterstitial({ placementId: AD.interstitial });
}).catch(() => window.__vpLoad());
</script>
<script>
window.__vpLoad=function(){if(window.__vpP)return window.__vpP;return window.__vpP=new Promise(function(r){var s=document.createElement('script');s.src='game.js?v=${Date.now()}';s.onload=r;s.onerror=r;document.body.appendChild(s)})};
setTimeout(function(){if(!window.VP_HOOK)window.__vpLoad()},5000);
</script>`;
html = html.slice(0, i) + boot + html.slice(j + 9);
html = html.replace('</style>', 'header{padding-top:calc(var(--sat,0px) + 7px)}\n/* 원스토어 앱 안에서는 카톡 공유가 열리지 않고, 외부 웹으로 유도하지 않도록 공유 영역을 숨김 */\n#inv,#kakao,.invs,#shareTxt{display:none!important}\n</style>');
html = html.replace(/href="privacy\.html"/g, 'href="../privacy.html"').replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">');
// 원스토어 정책: 원스토어 인앱 광고만 사용 가능(외부 광고 SDK·스크립트 금지) → 애드센스는 원스토어판에서 항상 끔
game = game.replace(/const AD_CFG=\{client:'[^']*'/, "const AD_CFG={client:''");
if (/pagead2|adsbygoogle\.js/.test(html)) throw new Error('원스토어판에 애드센스 스크립트가 있음');
fs.mkdirSync('onestore', { recursive: true });
fs.writeFileSync('onestore/index.html', html);
fs.writeFileSync('onestore/game.js', game);
console.log('onestore/ 완성', html.length + game.length);
