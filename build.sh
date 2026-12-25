#!/bin/sh
# 개발용: src/ 파일을 합쳐 index.html 을 만든다.
#   sh build.sh        → 배포판 (디버그 치트 제거, 정식 공유 주소)
cd "$(dirname "$0")"
URL="https://office-villain.cocoranggames.com/"
KAKAO="fa7a3e5d8167277ad99e1dfc56f7dd65"  # 카카오 JavaScript 키 (공개 키)
(cd src && cat a-head.html b-data.js c-three.js d-char.js e-fx.js f-weapons.js g-combat.js h-counter.js i-skills.js j-endings.js k-ui.js; printf '\n})();\n</script>\n</body>\n</html>\n') \
 | sed -e "s#const SHARE_CFG={kakaoKey:'',url:'',img:''}#const SHARE_CFG={kakaoKey:'${KAKAO}',url:'${URL}',img:'${URL}og.png'}#" \
       -e '/^if(\/\[?&\]debug\/.test(location.search))window.__vp=/d' \
       -e "/<title>직장 빌런 퇴치소<\/title>/r prod-head.html" \
 > index.html
wc -c index.html
node onestore.js
