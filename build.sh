#!/bin/sh
# 개발용: src/ 파일을 합쳐 index.html 을 만든다.
#   sh build.sh        → 배포판 (디버그 치트 제거, 정식 공유 주소)
cd "$(dirname "$0")"
URL="https://office-villain.cocoranggames.com/"
KAKAO="fa7a3e5d8167277ad99e1dfc56f7dd65"  # 카카오 JavaScript 키 (공개 키)
(cd src && cat a-head.html b-data.js c-three.js d-char.js e-fx.js f-weapons.js g-combat.js h-counter.js i-skills.js j-endings.js k-ui.js; printf '\n})();\n</script>\n</body>\n</html>\n') \
 | sed -e "s#const SHARE_CFG={kakaoKey:'',url:'',img:''}#const SHARE_CFG={kakaoKey:'${KAKAO}',url:'${URL}',img:'${URL}og.png'}#" \
       -e '/^if(\/\[?&\]debug\/.test(location.search))window.__vp=/d' \
       -e "s#<title>직장 빌런 퇴치소</title>#<title>직장 빌런 퇴치소</title>\n<meta name=\"description\" content=\"우리 회사 그분, 여기서 참교육해 드립니다. 직급·말버릇까지 똑같이 만들어 연타로 스트레스 푸는 3D 게임.\">\n<meta property=\"og:type\" content=\"website\">\n<meta property=\"og:title\" content=\"직장 빌런 퇴치소\">\n<meta property=\"og:description\" content=\"우리 회사 그분, 여기서 참교육해 드립니다\">\n<meta property=\"og:url\" content=\"${URL}\">\n<meta property=\"og:image\" content=\"${URL}og.png\">\n<meta name=\"twitter:card\" content=\"summary_large_image\">#" \
 > index.html
wc -c index.html
