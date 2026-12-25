// 광고 시험용 페이지: src → adtest/index.html (원스토어 광고 자리를 가짜 광고로 체험)
// 본편 index.html, onestore/ 는 건드리지 않음. GA 없음, 검색 노출 안 함.
// 사용: node adtest.js
const fs = require('fs'), path = require('path');
const S = path.join(__dirname, 'src');
const parts = ['a-head.html','b-data.js','c-three.js','d-char.js','e-fx.js','f-weapons.js','g-combat.js','h-counter.js','i-skills.js','j-endings.js','k-ui.js'];
let html = parts.map(f => fs.readFileSync(path.join(S, f), 'utf8')).join('') + '\n})();\n</script>\n</body>\n</html>\n';
html = html.split('\n').filter(l => !/^if\(\/\[\?&\]debug\/\.test\(location\.search\)\)window\.__vp=/.test(l)).join('\n');
const mock = `<meta name="robots" content="noindex,nofollow">
<style>
#fakeAd{position:fixed;inset:0;z-index:99999;background:#111;color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:inherit;text-align:center;padding:24px}
#fakeAd.on{display:flex}#fakeAd b{font-size:26px}#fakeAd p{margin:0;opacity:.8;font-size:15px;line-height:1.5}
#fakeAd .bar{width:min(320px,80%);height:10px;border-radius:9px;background:#333;overflow:hidden}#fakeAd .bar i{display:block;height:100%;width:0;background:#ffd23f}
#fakeAd button{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);right:14px;border:2px solid #fff;background:none;color:#fff;border-radius:99px;padding:6px 14px;font:inherit;font-weight:800}
body:not(:has(#setup.on)) #adTestBadge{display:none}
/* 원스토어판과 같게: 카톡 공유 영역 숨김 */
#inv,#kakao,.invs,#shareTxt{display:none!important}
#adTestBadge{position:fixed;right:8px;top:calc(env(safe-area-inset-top,0px) + 76px);white-space:nowrap;z-index:9999;background:#1b1b1b;color:#ffd23f;font-size:11px;font-weight:800;border-radius:99px;padding:5px 10px;border:0;opacity:.85}
</style>
<script>
/* 테스트용 가짜 광고. 원스토어판(onestore.js)의 PLAT.ads 와 같은 모양 */
(function(){
  var box,tm;
  function el(){if(box)return box;box=document.createElement('div');box.id='fakeAd';box.innerHTML='<button>닫기 ✕</button><b></b><p></p><div class="bar"><i></i></div>';document.body.appendChild(box);return box}
  function play(title,sec,closable){return new Promise(function(res){var b=el(),i=b.querySelector('i'),x=b.querySelector('button'),t=0;
    b.querySelector('b').textContent=title;b.querySelector('p').innerHTML='테스트용 가짜 광고입니다<br>실제 원스토어 앱에서는 진짜 광고가 나와요';
    x.style.display=closable?'':'none';b.classList.add('on');i.style.width='0';clearInterval(tm);
    var H=window.VP_HOOK||{};if(H.pause)H.pause();
    function end(r){clearInterval(tm);b.classList.remove('on');if(H.resume)H.resume();res(r)}
    x.onclick=function(){end('skip')};
    tm=setInterval(function(){t+=.1;i.style.width=Math.min(100,t/sec*100)+'%';x.textContent=t<sec?'닫기 ✕ (보상 없음)':'닫기 ✕';if(t>=sec){x.style.display='';x.onclick=function(){end('ok')}}},100)})}
  window.PLAT=Object.assign(window.PLAT||{},{ads:{
    rw:function(){return true},it:function(){return true},
    rewarded:function(){return play('📺 보상형 광고 (5초)',5,true)},
    inter:function(){return play('📺 전면 광고 (3초)',3,false).then(function(){return {status:'completed'}})}
  }});
  document.addEventListener('DOMContentLoaded',function(){var b=document.createElement('button');b.id='adTestBadge';b.textContent='광고 테스트 · 초기화';
    b.onclick=function(){if(!confirm('오늘 광고로 연 것들을 지우고 처음부터 다시 볼까요?'))return;['vp-ad','vp-iat'].forEach(function(k){localStorage.removeItem(k)});location.reload()};document.body.appendChild(b)});
})();
</script>`;
html = html.replace('</title>', '</title>\n' + mock);
html = html.replace(/href="privacy\.html"/g, 'href="../privacy.html"');
fs.mkdirSync(path.join(__dirname, 'adtest'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'adtest', 'index.html'), html);
console.log('adtest/ 완성', html.length);
