// 원스토어(AI Games) 웹게임 페이지: index.html → onestore/index.html + onestore/game.js
// 원스토어 H5 Game SDK를 먼저 초기화한 뒤 게임을 실행한다. (sh build.sh 가 자동 실행)
const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const i = html.lastIndexOf('<script>'), j = html.lastIndexOf('</script>');
const game = html.slice(i + 8, j);
const boot = `<script type="module">
import { createSDK } from "https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js";
const sdk = createSDK(), H = () => window.VP_HOOK || {};
sdk.on("pause", () => H().pause && H().pause());
sdk.on("resume", () => H().resume && H().resume());
sdk.on("exit", () => {});
sdk.initializeAsync().then(async info => {
  if (info && info.safeArea) document.documentElement.style.setProperty("--sat", (info.safeArea.top || 0) + "px");
  sdk.setLoadingProgress(40);
  await window.__vpLoad();
  sdk.setLoadingProgress(100);
  await sdk.startGameAsync();
}).catch(() => window.__vpLoad());
</script>
<script>
window.__vpLoad=function(){if(window.__vpP)return window.__vpP;return window.__vpP=new Promise(function(r){var s=document.createElement('script');s.src='game.js?v=${Date.now()}';s.onload=r;s.onerror=r;document.body.appendChild(s)})};
setTimeout(function(){if(!window.VP_HOOK)window.__vpLoad()},5000);
</script>`;
html = html.slice(0, i) + boot + html.slice(j + 9);
html = html.replace('</style>', 'header{padding-top:calc(var(--sat,0px) + 7px)}\n/* 원스토어 앱 안에서는 카톡 공유가 열리지 않고, 외부 웹으로 유도하지 않도록 공유 영역을 숨김 */\n#inv,#kakao,.invs,#shareTxt{display:none!important}\n</style>');
html = html.replace(/href="privacy\.html"/g, 'href="../privacy.html"').replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">');
fs.mkdirSync('onestore', { recursive: true });
fs.writeFileSync('onestore/index.html', html);
fs.writeFileSync('onestore/game.js', game);
console.log('onestore/ 완성', html.length + game.length);
