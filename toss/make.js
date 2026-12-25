// 토스용 빌드: ../src 조각을 합쳐 dist/에 외부 서버 없이 도는 게임을 만든다.
//   node make.js  →  dist/ (index.html, game.js, toss-bridge.js, three.min.js, fonts/, privacy.html)
const fs = require('fs'), path = require('path'), esbuild = require('esbuild');
const R = p => path.join(__dirname, p), D = p => path.join(__dirname, 'dist', p);
const parts = ['a-head.html','b-data.js','c-three.js','d-char.js','e-fx.js','f-weapons.js','g-combat.js','h-counter.js','i-skills.js','j-endings.js','k-ui.js'];
let html = parts.map(f => fs.readFileSync(R('../src/' + f), 'utf8')).join('') + '\n})();\n</script>\n</body>\n</html>\n';

const must = (from, to) => { if (!html.includes(from)) throw new Error('못 찾음: ' + from.slice(0, 80)); html = html.split(from).join(to); };
// 디버그 도구 제거
html = html.replace(/^if\(\/\[\?&\]debug\/\.test\(location\.search\)\)window\.__vp=.*$/m, '');
// 외부 CDN → 번들 안 파일
must('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">', '<link rel="stylesheet" href="fonts/pretendard/pretendardvariable-dynamic-subset.css">');
must('<link rel="preconnect" href="https://fonts.googleapis.com">\n', '');
must('<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Do+Hyeon&display=swap" rel="stylesheet">', '<link rel="stylesheet" href="fonts/gf.css">');
must('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>', '<script src="three.min.js"></script>');
// 크레딧: 외부 링크 빼고 글자만, 개인정보처리방침은 번들 안 페이지
html = html.replace(/<a href="https:\/\/cocoranggames\.com\/"[^>]*>코코랑 게임즈<\/a> · <a href="https:\/\/cocoranggames\.com\/"[^>]*>다른 게임<\/a>/g, '코코랑 게임즈');
html = html.replace(/<a href="privacy\.html" target="_blank" rel="noopener">/g, '<a href="privacy.html">');
// 확대 막기(토스 미니앱 권장)
must('<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">', '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">');
// 검색엔진용 메타 제거
html = html.replace(/<meta name="claude:search"[^>]*>\n?/, '');
// 토스 내비게이션 바(더보기·X)와 겹치지 않게
must('</style>', 'body.toss #tick{display:none}body.toss header{padding-top:calc(var(--sat,0px) + 7px);padding-right:calc(var(--sar,0px) + 108px)}\n</style>');
// 토스에서는 쓰지 않는 외부 SDK(카카오·애드센스) 호출 끄기
must('function kakaoReady(){', 'function kakaoReady(){return Promise.resolve(false);');
must('function adsInit(){', 'function adsInit(){return;');
html = html.replace("'https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js'", "''").replace(/'https:\/\/pagead2\.googlesyndication\.com[^']*'/, "''").replace("'https://claude.ai/artifact/73eLDxbDcYoKhAvD1uDZRm'", "''");
// 마지막 인라인 스크립트 → game.js (토스 저장소를 먼저 불러온 뒤 실행)
const i = html.lastIndexOf('<script>'), j = html.lastIndexOf('</script>');
const game = html.slice(i + 8, j);
html = html.slice(0, i) + '<script src="toss-bridge.js"></script>' + html.slice(j + 9);

// 남은 외부 주소 검사 (https://cocoranggames 등 글자 안 문자열은 허용 목록으로)
const ext = (html + game).match(/https?:\/\/[^\s"'`)<]+/g) || [];
const allow = /w3\.org|cocoranggames\.com|claude\.ai\/artifact|t1\.kakaocdn\.net|pagead2\.googlesyndication|googletagmanager/;
const bad = [...new Set(ext)].filter(u => !allow.test(u));
if (bad.length) console.warn('확인 필요한 외부 주소:', bad);

fs.rmSync(D(''), { recursive: true, force: true });
fs.mkdirSync(D('fonts'), { recursive: true });
fs.writeFileSync(D('index.html'), html);
fs.writeFileSync(D('game.js'), game);
fs.copyFileSync(R('node_modules/three/build/three.min.js'), D('three.min.js'));
fs.copyFileSync(R('privacy.html'), D('privacy.html'));
fs.cpSync(R('assets/fonts'), D('fonts'), { recursive: true });
const pv = R('node_modules/pretendard/dist/web/variable');
fs.mkdirSync(D('fonts/pretendard'), { recursive: true });
fs.copyFileSync(path.join(pv, 'pretendardvariable-dynamic-subset.css'), D('fonts/pretendard/pretendardvariable-dynamic-subset.css'));
fs.cpSync(path.join(pv, 'woff2-dynamic-subset'), D('fonts/pretendard/woff2-dynamic-subset'), { recursive: true });
esbuild.buildSync({ entryPoints: [R('bridge.js')], bundle: true, format: 'iife', minify: true, target: 'es2019', outfile: D('toss-bridge.js'), logLevel: 'warning' });
const size = d => fs.readdirSync(d, { withFileTypes: true }).reduce((a, e) => a + (e.isDirectory() ? size(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log('dist 완성:', (size(D('')) / 1048576).toFixed(1) + 'MB');
