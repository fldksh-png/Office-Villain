#!/bin/sh
# 심의용 테스트 apk 만들기 (토스 빌드 dist를 그대로 WebView에 담음, 인터넷 없이 실행)
# 필요: apt install aapt apksigner dalvik-exchange zipalign android-sdk-platform-23 openjdk
# 사용: cd toss && node make.js && sh release/apk/build_apk.sh
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
TOSS=$(cd "$HERE/../.." && pwd)
W=$(mktemp -d)
J=/usr/lib/android-sdk/platforms/android-23/android.jar
cp -r "$HERE/AndroidManifest.xml" "$HERE/src" "$HERE/res" "$W/"
mkdir -p "$W/assets/www" "$W/obj" "$W/bin"
cp -r "$TOSS/dist/." "$W/assets/www/"
# 토스 SDK 대신 게임만 바로 불러오는 로더
printf "(function(){function go(){var s=document.createElement('script');s.src='game.js';document.body.appendChild(s)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();\n" > "$W/assets/www/toss-bridge.js"
cd "$W"
javac --release 8 -classpath "$J" -d obj src/com/cocoranggames/officevillain/MainActivity.java
dalvik-exchange --dex --output=bin/classes.dex obj
aapt package -f -M AndroidManifest.xml -S res -A assets -I "$J" -F bin/unsigned.apk
cd bin && aapt add unsigned.apk classes.dex >/dev/null
zipalign -f 4 unsigned.apk aligned.apk
# 심의용 서명 키(매번 새로 만들어도 됨, 비밀 아님)
keytool -genkeypair -keystore test.jks -storepass testpass -keypass testpass -alias test -keyalg RSA -keysize 2048 -validity 3650 -dname "CN=Cocorang Games" >/dev/null 2>&1
rm -f "$HERE"/*.apk; apksigner sign --v4-signing-enabled false --ks test.jks --ks-pass pass:testpass --out "$HERE/직장빌런퇴치소_심의용.apk" aligned.apk
apksigner verify "$HERE/직장빌런퇴치소_심의용.apk" && echo "완성: $HERE/직장빌런퇴치소_심의용.apk"
