
/* ================= weapon textures ================= */
const ptex=(()=>{const c=cvs(256,352),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,352);x.fillStyle='#1b1b1b';x.font='800 26px '+FONT;x.fillText('기획안 (v7)',24,44);x.fillStyle='#c4c9d1';for(let y=70;y<320;y+=22)x.fillRect(24,y,rnd(120,200),8);
 x.save();x.translate(170,240);x.rotate(-.3);x.strokeStyle=x.fillStyle='#e8251a';x.lineWidth=8;x.beginPath();x.arc(0,0,58,0,7);x.stroke();x.font='800 44px '+FONT;x.textAlign='center';x.fillText('반려',0,16);x.restore();return ctex(c)})();
const rtex=(()=>{const c=cvs(360,220),x=c.getContext('2d');x.fillStyle='#fbf7ee';x.fillRect(0,0,360,220);x.strokeStyle='#d8cfbd';x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.lineTo(180,120);x.lineTo(360,0);x.stroke();x.fillStyle='#1b1b1b';x.font='800 52px '+FONT;x.textAlign='center';x.fillText('사 직 서',180,170);x.fillStyle='#e8251a';x.beginPath();x.arc(300,180,16,0,7);x.fill();return ctex(c)})();
const kbTex=(()=>{const c=cvs(512,180),x=c.getContext('2d');x.fillStyle='#d9dde3';x.fillRect(0,0,512,180);const k=['ESC','F1','F2','F3','F5','DEL'];
 for(let r=0;r<5;r++)for(let i=0;i<14;i++){const w=r===4&&i>3&&i<10?0:30,px=10+i*35,py=10+r*33;if(r===4&&i===4){x.fillStyle='#fff';x.fillRect(px,py,200,27);x.strokeStyle='#999';x.strokeRect(px,py,200,27);continue}if(!w)continue;x.fillStyle=(r===0&&i===0)||(r===2&&i===13)?'#ff6a5e':'#fff';x.fillRect(px,py,w,27);x.strokeStyle='#999';x.lineWidth=2;x.strokeRect(px,py,w,27);
  x.fillStyle='#555';x.font='700 11px '+FONT;x.fillText(r===0?(k[i]||''):r===2&&i===13?'↵':'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹ'[i]||'',px+4,py+17)}return ctex(c)})();
const ncTex=(()=>{const c=cvs(256,150),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,150);x.fillStyle='#2f6fd6';x.fillRect(0,0,14,150);x.fillStyle='#1b1b1b';x.font='800 30px '+FONT;x.fillText('대리 나칼퇴',30,62);x.font='600 16px '+FONT;x.fillStyle='#777';x.fillText('칼퇴사업부 · 정시퇴근팀',30,94);x.fillText('010-1818-0600',30,120);return ctex(c)})();
const corpTex=(()=>{const c=cvs(256,160),x=c.getContext('2d');const g=x.createLinearGradient(0,0,256,160);g.addColorStop(0,'#ffe07a');g.addColorStop(1,'#d9a21b');x.fillStyle=g;x.fillRect(0,0,256,160);x.fillStyle='#c48a12';x.fillRect(26,46,44,34);x.strokeStyle='#a87410';x.lineWidth=2;x.strokeRect(26,46,44,34);x.fillStyle='#5a3d08';x.font='800 22px '+FONT;x.fillText('CORPORATE',26,124);x.font='700 16px '+FONT;x.fillText('한도 무제한',150,40);x.fillText('**** 1818',26,146);return ctex(c)})();
const postTex=['수정','다시','반려','급함!','왜?','확인'].map((w,i)=>{const c=cvs(128,128),x=c.getContext('2d');x.fillStyle=['#ffe066','#ff9fb3','#8fe3c4','#9fd6ff'][i%4];x.fillRect(0,0,128,128);x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,0,128,20);x.fillStyle='#1b1b1b';x.font='800 34px '+FONT;x.textAlign='center';x.fillText(w,64,80);return ctex(c)});
const remTex=textTex(['18°C'],128,64,'#20303a','#7fe3ff','800 40px '+FONT);
const jugTex=textTex(['생수 18.9L'],200,72,'#2f6fd6','#ffffff','900 34px '+FONT);
const a4Tex=(()=>{const c=cvs(256,96),x=c.getContext('2d');x.fillStyle='#2f6fd6';x.fillRect(0,0,256,96);x.fillStyle='#fff';x.font='900 40px '+FONT;x.textAlign='center';x.fillText('A4 복사용지',128,48);x.font='700 20px '+FONT;x.fillText('80g · 2,500매',128,80);return ctex(c)})();
const keyTex=['ㅁ','ㄴ','ㅇ','ㄹ','Esc','Z','Ctrl','↵','F5','Del'].map(k=>{const c=cvs(64,64),x=c.getContext('2d');x.fillStyle='#f4f4f4';x.fillRect(0,0,64,64);x.strokeStyle='#9aa3ad';x.lineWidth=6;x.strokeRect(3,3,58,58);x.fillStyle='#1b1b1b';x.font='800 '+(k.length>2?20:30)+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(k,32,34);return ctex(c)});
const wonTex=textTex(['₩'],64,64,null,'#ffd23f','900 54px '+FONT);

/* ================= weapon models ================= */
function hand(col=SKIN,sleeve){const g=new THREE.Group();const p=part(SP(.15,18,14),col,{ol:.014});p.scale.set(1.15,1.2,.48);g.add(p);
 for(let i=0;i<4;i++){const f=part(capsule(.042,.14+(i===1||i===2?.04:0)),col,{ol:.012});f.position.set(-.12+i*.08,.24+(i===1||i===2?.02:0),0);g.add(f)}
 const th=part(capsule(.045,.12),col,{ol:.012});th.position.set(-.2,.02,.03);th.rotation.z=.9;g.add(th);
 if(sleeve!==false){at(part(CY(.16,.16,.09,18),0xffffff,{ol:.012}),0,-.2,0,g);at(part(CY(.17,.18,.3,18),sleeve||0x2e3650,{ol:.014}),0,-.4,0,g)}
 return g}
function fist(col=SKIN){const g=new THREE.Group();const f=part(SP(.17,18,14),col,{ol:.014});f.scale.set(1.1,.9,.9);g.add(f);
 for(let i=0;i<4;i++)at(part(SP(.055,10,8),col,{ol:.01}),-.12+i*.08,-.13,.07,g);at(part(CY(.15,.15,.08,16),0xffffff,{ol:.012}),0,.2,0,g);at(part(CY(.16,.17,.25,16),0x2e3650,{ol:.014}),0,.36,0,g);return g}
const gajilTex=(()=>{const c=cvs(256,512),x=c.getContext('2d');x.fillStyle='#fff8e1';x.fillRect(0,0,256,512);x.strokeStyle='#e0cf9e';x.lineWidth=4;for(let y=30;y<512;y+=46){x.beginPath();x.moveTo(0,y);x.lineTo(256,y);x.stroke()}
 [64,192].forEach(cx=>{x.save();x.translate(cx,256);x.rotate(-Math.PI/2);x.fillStyle='#e8251a';x.font='900 120px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('계약서',0,0);x.restore()});
 const t=new THREE.CanvasTexture(c);return t})();
const MK={
 gajil(){const g=new THREE.Group();const r=part(CY(.085,.085,.7,20),0xffffff,{ol:.012});r.material=toon(0xffffff,gajilTex);g.add(r);
  [-1,1].forEach(s=>at(part(CY(.088,.088,.03,20),0xe9d9a8,{ol:.006}),0,s*.33,0,g));
  const st=part(CY(.07,.07,.025,20),0xe8251a,{ol:.008});st.rotation.x=Math.PI/2;at(st,0,.22,.085,g);g.rotation.z=.2;g.scale.setScalar(1.6);return g},
 slap(){const h=hand();h.scale.setScalar(1.25);return h},
 knuckle(){return fist()},
 hair(){const h=hand();h.children.slice(1,5).forEach(f=>{f.rotation.x=.9;f.position.z+=.06});return h},
 kick(){const g=new THREE.Group();const sh=part(SP(.13,20,14),0x1b1b1b,{ol:.014});sh.scale.set(1,.6,1.9);g.add(sh);const sole=part(SP(.135,20,10,),0xf0e6d8,{ol:0});sole.scale.set(1,.15,1.95);sole.position.y=-.06;g.add(sole);
  at(new THREE.Mesh(SP(.04,8,6),basic(0xffffff,{transparent:true,opacity:.7})),.04,.06,.12,g).scale.set(1.5,.6,1);
  at(part(CY(.11,.12,.5,14),0x2e3446,{ol:.014}),0,.28,-.1,g);at(part(CY(.07,.07,.04,12),0xffffff,{ol:0}),0,.05,-.1,g);return g},
 poke(){const g=new THREE.Group();for(const s of [-1,1]){const f=part(SP(.1,14,10),SKIN,{ol:.012});f.scale.set(.9,1.1,.9);at(f,s*.07,0,0,g);at(part(capsule(.035,.18),SKIN,{ol:.01}),s*.03,.2,0,g)}
  at(part(CY(.13,.13,.06,14),0xffffff,{ol:.01}),0,-.14,0,g);return g},
 stapler(){const g=new THREE.Group();g.add(part(BX(.38,.05,.11),0x2b2b2b,{ol:.012}));const t=new THREE.Group();at(t,-.17,.04,0,g);at(part(BX(.36,.07,.1),0xe23b3b,{ol:.012}),.18,.045,0,t);at(part(BX(.08,.02,.08),0xffffff,{ol:0}),.3,.09,0,t);g.userData.top=t;return g},
 postit(){const m=new THREE.Mesh(BX(.2,.2,.006),toon(0xffffff,pick(postTex)));m.castShadow=true;outline(m,.008);return m},
 tape(){const g=new THREE.Group();const b=part(BX(.12,.26,.06),0xffffff,{ol:.012});g.add(b);at(part(BX(.122,.1,.062),0x2f6fd6,{ol:0}),0,.06,0,g);
  const wh=part(CY(.045,.045,.065,16),0x9fd6ff,{ol:.008});wh.rotation.z=Math.PI/2;at(wh,0,-.04,0,g);const tip=part(BX(.03,.08,.03),0xe8e8e8,{ol:.008});at(tip,0,-.16,.0,g);
  const strip=new THREE.Mesh(BX(.06,.004,.001),basic(0xffffff));strip.visible=false;g.add(strip);g.userData.strip=strip;return g},
 namecard(){const m=new THREE.Mesh(BX(.26,.15,.006),[toon(0xffffff),toon(0xffffff),toon(0xffffff),toon(0xffffff),toon(0xffffff,ncTex),toon(0xffffff)]);m.castShadow=true;outline(m,.008);return m},
 keyboard(){const g=new THREE.Group();const b=part(BX(.72,.05,.26),0xb9bfc8,{ol:.014});g.add(b);const top=new THREE.Mesh(new THREE.PlaneGeometry(.7,.24),toon(0xffffff,kbTex));top.rotation.x=-Math.PI/2;top.position.y=.027;g.add(top);
  const cord=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(0,0,-.13),new V3(.05,-.05,-.3),new V3(-.1,-.15,-.45),new V3(.05,-.3,-.55)]),20,.012,6),toon(0x333333));g.add(cord);return g},
 slipper(){const g=new THREE.Group();const s=part(SP(.14,20,12),0x2f6fd6,{ol:.012});s.scale.set(.85,.16,1.7);g.add(s);
  const st=part(new THREE.TorusGeometry(.1,.035,8,20,Math.PI),0x2f6fd6,{ol:.01});st.position.set(0,.01,.1);st.scale.set(1.05,1.2,1);g.add(st);
  for(const k of [-1,0,1]){const w=new THREE.Mesh(new THREE.TorusGeometry(.102+k*.0,.006,4,20,Math.PI),basic(0xffffff));w.position.set(0,.015,.1+k*.04);w.scale.set(1.04,1.18,1);g.add(w)}
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.12,.05),basic(0xffffff,{map:textTex(['탕비실'],128,52,'#2f6fd6','#ffffff','800 30px '+FONT)}));lb.rotation.x=-Math.PI/2;lb.position.set(0,.025,-.1);g.add(lb);return g},
 cup(){const g=new THREE.Group();g.add(part(CY(.085,.062,.24,18),0xffffff,{ol:.012,mo:{transparent:true,opacity:.75}}));at(new THREE.Mesh(CY(.078,.058,.16,16),toon(0x5a3418)),0,-.035,0,g);
  for(let i=0;i<3;i++)at(new THREE.Mesh(BX(.04,.04,.04),basic(0xeaf8ff)),rnd(-.03,.03),.05,rnd(-.03,.03),g).rotation.set(rnd(3),rnd(3),0);
  const lid=part(new THREE.SphereGeometry(.088,18,8,0,Math.PI*2,0,Math.PI/2),0xffffff,{ol:.01,mo:{transparent:true,opacity:.7}});lid.scale.y=.4;at(lid,0,.12,0,g);
  const sw=part(CY(.012,.012,.26,8),0x2f9e5b,{ol:.006});sw.rotation.z=.2;at(sw,.02,.24,0,g);
  at(new THREE.Mesh(CY(.087,.077,.05,18),toon(0x2f9e5b)),0,.0,0,g);g.scale.setScalar(1.2);return g},
 wrench(){const g=new THREE.Group();at(part(BX(.08,.5,.04),0xb9c2cc,{ol:.012}),0,.27,0,g);at(part(capsule(.06,.16),0xe8251a,{ol:.012}),0,.06,0,g);at(part(BX(.24,.09,.05),0xb9c2cc,{ol:.012}),0,.54,0,g);for(const s of [-1,1])at(part(BX(.05,.14,.05),0xb9c2cc,{ol:.01}),s*.095,.64,0,g);
  const sc=part(CY(.03,.03,.1,10),0x8a96a3,{ol:.006});sc.rotation.z=Math.PI/2;at(sc,0,.46,.03,g);return g},
 board(){const g=new THREE.Group();g.add(part(BX(.44,.58,.03),0x6b3f2a,{ol:.012}));const p=new THREE.Mesh(new THREE.PlaneGeometry(.36,.46),basic(0xffffff,{map:ptex}));p.position.set(0,-.02,.017);g.add(p);at(part(BX(.2,.07,.04),0xb9c2cc,{ol:.008}),0,.28,.015,g);return g},
 paper(){const m=new THREE.Mesh(new THREE.PlaneGeometry(.24,.33),new THREE.MeshToonMaterial({map:ptex,gradientMap:GR,side:THREE.DoubleSide}));m.castShadow=true;return m},
 recorder(){const g=new THREE.Group();g.add(part(BX(.12,.26,.04),0x2b2b2b,{ol:.012}));for(let i=0;i<4;i++)at(new THREE.Mesh(BX(.08,.008,.005),basic(0x555555)),0,.08-i*.02,.022,g);
  const led=at(new THREE.Mesh(SP(.016,10,8),basic(0xff2020)),-.03,-.03,.024,g);g.userData.led=led;at(new THREE.Mesh(new THREE.PlaneGeometry(.07,.03),basic(0xffffff,{map:textTex(['REC'],64,28,'#2b2b2b','#ff4040','800 20px '+FONT)})),.015,-.03,.022,g);
  at(part(CY(.012,.012,.06,8),0x777777,{ol:0}),.04,.15,0,g);return g},
 jug(){const g=new THREE.Group(),cl={transparent:true,opacity:.55};at(part(CY(.17,.17,.4,22),0x9fd6ff,{ol:.014,mo:cl}),0,0,0,g);
  at(new THREE.Mesh(CY(.152,.152,.3,18),basic(0x3d9bff,{transparent:true,opacity:.5})),0,-.04,0,g);
  for(const y of [-.11,.07]){const r=new THREE.Mesh(new THREE.TorusGeometry(.172,.012,6,26),toon(0x7fbbe6));r.rotation.x=Math.PI/2;r.position.y=y;g.add(r)}
  const sh=part(new THREE.SphereGeometry(.17,22,10,0,Math.PI*2,0,Math.PI/2),0x9fd6ff,{ol:.012,mo:cl});sh.scale.y=.5;at(sh,0,.2,0,g);
  at(part(CY(.055,.06,.08,14),0x9fd6ff,{ol:.008,mo:cl}),0,.3,0,g);at(part(CY(.066,.066,.06,14),0x2f6fd6,{ol:.01}),0,.36,0,g);
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.22,.08),basic(0xffffff,{map:jugTex}));lb.position.set(0,-.02,.173);g.add(lb);return g},
 pot(){const g=new THREE.Group();at(part(CY(.13,.095,.17,18),0xc8693d,{ol:.012}),0,0,0,g);at(part(CY(.145,.14,.045,18),0xe0824f,{ol:.01}),0,.09,0,g);at(new THREE.Mesh(CY(.125,.125,.01,16),toon(0x5a3e2a)),0,.108,0,g);
  [[0,.0],[1.25,.25],[2.5,-.2],[3.8,.3],[5,-.1]].forEach(([a,tl])=>{const l=leaf(0x2f9e5b,.22,.075);l.rotation.set(-Math.PI/2+.35+tl,a,0);l.position.set(Math.sin(a)*.03,.27,Math.cos(a)*.03);g.add(l)});
  at(part(SP(.035,10,8),0xff6fa8,{ol:.006}),0,.42,0,g);return g},
 box(){const g=new THREE.Group();at(part(BX(.62,.42,.46),0xf2efe6,{ol:.014}),0,0,0,g);at(part(BX(.64,.07,.48),0xe4ddcc,{ol:.01}),0,.22,0,g);
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.52,.2),basic(0xffffff,{map:a4Tex}));lb.position.set(0,-.02,.232);g.add(lb);
  for(const s_ of [-1,1]){const h=new THREE.Mesh(new THREE.PlaneGeometry(.12,.05),basic(0x6b5a40));h.position.set(s_*.312,.08,0);h.rotation.y=s_*Math.PI/2;g.add(h)}return g},
 stamp(){const g=new THREE.Group();at(part(CY(.22,.26,.9,18),0x8a5a3a,{ol:.02}),0,.8,0,g);at(part(SP(.3,18,12),0x8a5a3a,{ol:.02}),0,1.3,0,g);at(part(CY(1.05,1.05,.35,32),0xe8251a,{ol:.03}),0,.2,0,g);
  const lb=new THREE.Mesh(new THREE.CircleGeometry(.85,32),basic(0xffffff,{map:textTex(['반려'],256,256,'#e8251a','#ffffff','900 120px '+FONT)}));lb.rotation.x=Math.PI/2;lb.position.y=.02;g.add(lb);return g},
 copier(){const g=new THREE.Group();g.add(part(BX(.7,.46,.5),0xe9ecef,{ol:.016}));at(part(BX(.72,.08,.52),0x9aa3ad,{ol:.012}),0,.27,0,g);at(part(BX(.5,.03,.25),0xffffff,{ol:.008}),.0,.05,.3,g);
  at(new THREE.Mesh(BX(.18,.08,.01),basic(0x2fd36b)),.2,.16,.255,g);at(new THREE.Mesh(SP(.02,8,6),basic(0xff3b30)),-.25,.16,.256,g);return g},
 water(){const g=new THREE.Group();const j=part(CY(.18,.18,.5,20),0x9fd6ff,{ol:.014,mo:{transparent:true,opacity:.85}});j.rotation.x=Math.PI/2;g.add(j);const cap=part(CY(.09,.12,.14,16),0x2f6fd6,{ol:.012});cap.rotation.x=Math.PI/2;at(cap,0,0,-.32,g);
  const nz_=part(CY(.05,.07,.18,12),0x3a3a3a,{ol:.01});nz_.rotation.x=Math.PI/2;at(nz_,0,0,-.45,g);at(part(BX(.06,.2,.06),0x3a3a3a,{ol:.01}),0,-.18,.05,g);return g},
 remote(){const g=new THREE.Group();g.add(part(BX(.12,.3,.04),0xf4f4f4,{ol:.012}));at(new THREE.Mesh(new THREE.PlaneGeometry(.09,.045),basic(0xffffff,{map:remTex})),0,.09,.021,g);[[0,.0,0x2f6fd6],[-.03,-.06,0xcccccc],[.03,-.06,0xcccccc]].forEach(([x_,y_,c])=>at(part(CY(.015,.015,.01,10),c,{ol:0}),x_,y_,.023,g).rotation.x=Math.PI/2);return g},
 chair(){const c=chair(0x2b2b2b);c.scale.setScalar(1.1);c.userData.chair=1;return c},
 resign(){const m=new THREE.Mesh(BX(.36,.22,.012),[toon(0xfbf7ee),toon(0xfbf7ee),toon(0xfbf7ee),toon(0xfbf7ee),toon(0xffffff,rtex),toon(0xffffff,rtex)]);m.castShadow=true;outline(m,.008);return m},
 corp(){const m=new THREE.Mesh(BX(.34,.21,.01),[toon(0xd9a21b),toon(0xd9a21b),toon(0xd9a21b),toon(0xd9a21b),toon(0xffffff,corpTex),toon(0xd9a21b)]);m.castShadow=true;outline(m,.008);return m}
};

/* ================= attack motions ================= */
function proj(m,from,to,dur,arc,spin,hit,after,h){S.add(m);m.position.copy(from);let k=0;
 const f=dt=>{k+=dt/dur;const kk=Math.min(k,1);m.position.lerpVectors(from,to(),kk);m.position.y+=Math.sin(kk*Math.PI)*arc;
  m.rotation.x+=spin[0]*dt;m.rotation.y+=spin[1]*dt;m.rotation.z+=spin[2]*dt;
  if(k<1)return true;if(hit)hit(m);
  if(after==='fall')toDebris(m,new V3(rnd(-1.4,1.4),rnd(1,2.2),rnd(-.4,.5)),h,{lay:'side'});
  else if(after==='flutter')toDebris(m,new V3(rnd(-1,1),rnd(.4,1),rnd(.4,1.1)),h,{fl:1,lay:'flat'});
  else if(after==='bounce')toDebris(m,new V3(rnd(-1.5,1.5),rnd(1.5,2.5),rnd(-.3,.6)),h,{lay:'flat'});
  else if(after==='stick'){}
  else if(after==='keep'){}
  else{let a=0;const v=new V3(rnd(-2.6,2.6),1.4,1);fx.push(d=>{a+=d;m.position.addScaledVector(v,d);m.rotation.y+=30*d;m.scale.setScalar(Math.max(.01,1-a*2.2));if(a<.45)return true;S.remove(m);return false})}
  return false};addFx(m,f)}
function pivotSwing(m,wp,hit,len,dur=.08,side=1){S.add(m);let k=0,ph=0;
 const f=dt=>{const P=wp().add(new V3(side*len,-.05,.35));m.position.copy(P);
  if(ph===0){k+=dt/dur;m.rotation.z=side*1.57*Math.min(1,k*k);if(k>=1){ph=1;k=0;hit()}return true}
  k+=dt/.2;m.rotation.z=side*(1.57-.5*k);m.scale.multiplyScalar(1-dt*4);if(k<1)return true;S.remove(m);return false};addFx(m,f)}
function sweep(m,wp,hit,side,dy=.1){S.add(m);let k=0,ph=0;
 const f=dt=>{const P=wp();
  if(ph===0){k+=dt/.08;const e=Math.min(1,k);m.position.copy(P).add(new V3(side*(1.5-1.42*e),dy,.4));m.rotation.y=side*(-1.1+1.2*e);if(k>=1){ph=1;k=0;hit()}return true}
  k+=dt/.15;m.position.copy(P).add(new V3(side*(.08-.7*k),-.1*k,.38));m.scale.setScalar(Math.max(.01,m.scale.x-dt*6));if(k<1)return true;S.remove(m);return false};addFx(m,f)}
function moveHit(m,from,to,dur,hit,back,hold=0){S.add(m);let k=0,ph=0;const s0=m.scale.x;
 const f=dt=>{const P=to();
  if(ph===0){k+=dt/dur;const e=Math.min(1,k*k);m.position.lerpVectors(from(),P,e);if(k>=1){ph=hold?2:1;k=0;hit(m)}return true}
  if(ph===2){k+=dt/hold;m.position.copy(P);if(k>=1){ph=1;k=0}return true}
  k+=dt/.22;m.position.copy(P).add(back.clone().multiplyScalar(k));m.scale.setScalar(Math.max(.01,s0*(1-k)));if(k<1)return true;S.remove(m);return false};addFx(m,f)}
function clamp_(m,wp,hit){S.add(m);let k=0,done=false;m.position.copy(wp()).add(new V3(.12,0,.25));m.rotation.set(0,-.5,0);
 const f=dt=>{k+=dt/.22;m.position.copy(wp()).add(new V3(.12,0,.25));m.scale.setScalar(k<.25?k/.25:Math.max(.01,1-(k-.55)/.45));m.userData.top.rotation.z=k<.35?-.4*(1-k/.35):k<.45?0:-.2;if(k>=.35&&!done){done=true;hit()}if(k<1)return true;S.remove(m);return false};addFx(m,f)}
const camPt=(x,y,d=1)=>C.localToWorld(new V3(x,y,-d));
/* speed streak line (chair dash) */
function streak(p,sd){const m=new THREE.Mesh(BX(.5,.012,.012),basic(0xffffff,{transparent:true,opacity:.9}));m.position.copy(p);S.add(m);let a=0;addFx(m,dt=>{a+=dt;m.position.x+=sd*dt*3;m.material.opacity=Math.max(0,.9-a*3);m.scale.x=1+a*3;if(a<.3)return true;S.remove(m);return false})}
/* keycaps fly off with real letters and scatter on the floor */
function keySpray(p){for(let i=0;i<16;i++){const k=new THREE.Mesh(BX(.07,.04,.07),[toon(0xe0e0e0),toon(0xe0e0e0),toon(0xffffff,pick(keyTex)),toon(0xd0d0d0),toon(0xe0e0e0),toon(0xe0e0e0)]);k.position.copy(p).add(new V3(rnd(-.3,.3),rnd(0,.1),rnd(0,.2)));S.add(k);toDebris(k,new V3(rnd(-2.2,2.2),rnd(1.5,3.4),rnd(.2,1.6)),.02,{life:6,lay:'flat'})}}
/* flower pot shatters: shards, soil and the plant fall down */
function potBreak(p){for(let i=0;i<8;i++){const sh=part(BX(rnd(.05,.1),rnd(.04,.08),.02),pick([0xc8693d,0xe0824f]),{ol:.006});sh.position.copy(p);S.add(sh);toDebris(sh,new V3(rnd(-2,2),rnd(1,2.6),rnd(.2,1.4)),.01,{life:6,lay:'flat'})}
 burst(p,'drop',18,2.2,{mat:'soil',sc:1.3});burst(p,'smoke',6,.6,{mat:'dust',g:-.5,l:.7,grow:1.4});for(let i=0;i<3;i++){const l=leaf(0x2f9e5b,.09,.035);l.position.copy(p);S.add(l);toDebris(l,new V3(rnd(-1,1),rnd(.5,1.5),rnd(.3,1)),.004,{fl:1,lay:'flat',life:5})}}
/* chair ride: the villain lands on the chair and is carried across the office and back */
let ride=null,chairIn=null;
const rideD=()=>1.9*Math.min(1,Math.max(.42,C.aspect/1.25));
function startRide(c,sd,home){if(ride)endRide(false);chairIn=null;ride={c,sd,a:0,x:home.x,x0:home.x,spin:0,spin0:0};B.expr.mode=null;fv='shock';faceDirty=true;shout(pick(['브레이크 어딨어어어!','으아아 멈춰!!','내 의자아아!']),1.6);sfx('wheee');npcs.forEach(n=>n.gasp=1.2);
 addFx(c,dt=>{if(!ride||ride.c!==c){return false}const r=ride;r.a+=dt;const ez=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  if(r.a<.6){r.x=r.x0-r.sd*rideD()*ez(r.a/.6);r.spin+=dt*r.sd*12}
  else if(r.a<1.25){const k=ez((r.a-.6)/.65);r.x=r.x0-r.sd*rideD()*(1-k);if(!r.sp1)r.sp1=r.spin;const tgt=Math.round(r.sp1/(Math.PI*2))*Math.PI*2;r.spin=r.sp1+(tgt-r.sp1)*k}
  else{endRide(true);return false}
  c.position.set(r.x,Math.abs(Math.sin(r.a*40))*.02,B.g.position.z+.02);c.rotation.y=r.spin;if(Math.random()<.7)burst(c.position.clone().add(new V3(0,.04,0)),'smoke',1,.2,{g:-.3,l:.35,grow:1.2});if(Math.random()<.4)streak(c.position.clone().add(new V3(0,rnd(.3,1.2),0)),-Math.sign(r.x-r.x0||1));return true})}
function endRide(hop){if(!ride)return;const r=ride;ride=null;B.g.position.x=r.x0;twT=twC=0;spinT=spinC=0;if(hop){hopV=3.4;sfx('chair')}toDebris(r.c,new V3(r.sd*2.4,1.8,.6),0,{lay:'side',life:5})}
/* ice block after enough cold air: any hit shatters it */
let iceT=0;
function freezeBlock(){if(B.ice)return;const g=new THREE.Group();const ib=BX(1.35,2.45,1.1),ice=new THREE.Mesh(ib,basic(0xe4f7ff,{transparent:true,opacity:.38,depthWrite:false}));g.add(ice);g.add(new THREE.LineSegments(new THREE.EdgesGeometry(ib),new THREE.LineBasicMaterial({color:0x7cc4ff})));const gl=new THREE.Mesh(new THREE.PlaneGeometry(.35,2.2),basic(0xffffff,{transparent:true,opacity:.45,depthWrite:false}));gl.position.set(-.35,0,.56);gl.rotation.z=.12;g.add(gl);
 for(let i=0;i<6;i++){const sh=new THREE.Mesh(new THREE.PlaneGeometry(rnd(.2,.5),.03),basic(0xffffff,{transparent:true,opacity:.8}));sh.position.set(rnd(-.5,.5),rnd(-.9,.9),.56);sh.rotation.z=rnd(-1,1);g.add(sh)}
 g.position.copy(B.g.position).setY(1.22);g.scale.setScalar(.01);S.add(g);B.ice=g;iceT=3.2;stunT=Math.max(stunT,3.2);let a=0;addFx(g,dt=>{a+=dt;g.scale.setScalar(Math.min(1,a*6));return a<.2});
 sfx('freeze');flash(.5,'#bfe9ff');toast('꽁꽁 얼었다! 지금 깨부숴! (데미지 ×2)',true);say('추… 추워… 꽁꽁…',2)}
function shatterIce(p){const g=B.ice;if(!g)return;B.ice=null;iceT=0;S.remove(g);sfx('glass');shake=.4;flash(.4,'#e6f7ff');frozen=.35;B.expr.frozen=frozen;faceDirty=true;
 for(let i=0;i<22;i++){const sh=part(new THREE.TetrahedronGeometry(rnd(.06,.16)),0xd6f2ff,{ol:.006,mo:{transparent:true,opacity:.75}});sh.position.copy(B.g.position).add(new V3(rnd(-.6,.6),rnd(.2,2.3),rnd(-.4,.5)));S.add(sh);toDebris(sh,new V3(rnd(-2.5,2.5),rnd(.5,3),rnd(-.5,2)),.03,{life:4})}
 const [sx,sy]=scr(p||B.headG.getWorldPosition(new V3()));pop('와장창!!',sx,sy-40,'pow huge')}
function meltIce(){const g=B.ice;if(!g)return;B.ice=null;let a=0;addFx(g,dt=>{a+=dt;g.scale.y=Math.max(.01,1-a*1.4);g.position.y=1.22*g.scale.y;if(Math.random()<.5)burst(g.position.clone().setY(.05).add(new V3(rnd(-.6,.6),0,rnd(-.4,.5))),'drop',1,.4,{mat:'water'});if(a<.7)return true;S.remove(g);return false})}

function attack(cx,cy,tg){
 const w=W[wi];tg=tg||target(cx,cy,w);const wp=wpOf(tg),hit=()=>doHit(w,tg);
 switch(w.id){
 case 'gajil':{slapSide=-slapSide;const h=MK.gajil();h.rotation.z=slapSide*-.5;sweep(h,wp,hit,slapSide);break}
 case 'slap':{slapSide=-slapSide;const h=MK.slap();h.rotation.z=slapSide*-.3;sweep(h,wp,hit,slapSide);break}
 case 'knuckle':{const m=MK.knuckle();m.scale.setScalar(1.15);const sd=Math.random()<.5?-1:1;m.rotation.set(.45,0,sd*.18);const hp_=v=>()=>B.headG.localToWorld(v.clone());moveHit(m,hp_(new V3(sd*.18,1.45,.42)),hp_(new V3(sd*.04,.6,.2)),.1,mm=>{hit(mm);sp.vfl+=6;shake=Math.max(shake,.18);burst(B.headG.localToWorld(new V3(0,.5,.15)),'star',6,1.4)},new V3(0,.7,.15),.09);break}
 case 'hair':{const m=MK.hair();m.rotation.z=Math.PI;const sd=tg.lp.x>=0?1:-1;moveHit(m,()=>wp().add(new V3(sd*.7,.9,.4)),()=>wp().add(new V3(0,.16,.05)),.08,hit,new V3(sd*1.1,.9,.6),.06);break}
 case 'kick':moveHit(MK.kick(),()=>wp().add(new V3(rnd(-.2,.2),-.4,1.4)),()=>wp().add(new V3(0,0,.22)),.07,hit,new V3(0,-.2,.8));break;
 case 'poke':moveHit(MK.poke(),()=>wp().add(new V3(0,-.9,-.3)),()=>wp().add(new V3(0,-.12,-.08)),.09,hit,new V3(0,-.6,-.3),.05);break;
 case 'stapler':clamp_(MK.stapler(),wp,hit);break;
 case 'postit':for(let i=0;i<3;i++){const o=new V3(rnd(-.14,.14),rnd(-.1,.14),.02);proj(MK.postit(),camPt(rnd(-.5,.5),-.55),()=>wp().add(o),.13+i*.04,.15,[rnd(-6,6),rnd(-6,6),rnd(-14,14)],i?null:hit,'flutter',.004)}break;
 case 'tape':{const m=MK.tape();m.rotation.z=Math.PI/2;const y0=.02;moveHit(m,()=>wp().add(new V3(-.5,y0,.45)),()=>wp().add(new V3(.25,y0,.45)),.14,hit,new V3(.5,0,.1));break}
 case 'namecard':proj(MK.namecard(),camPt(1.0,-.1),wp,.16,.08,[0,0,38],hit,'flutter',.004);break;
 case 'keyboard':{const g=new THREE.Group(),kb=MK.keyboard();kb.rotation.x=Math.PI/2-.2;g.add(kb);
  S.add(g);let a=0,hd=0;const P0=B.headG.localToWorld(new V3(0,0,0));const tgt=()=>B.headG.localToWorld(new V3(0,.12,.55));
  addFx(g,dt=>{a+=dt;const P=tgt();g.scale.setScalar(1.25);
   if(a<.16){const e=1-(1-a/.16)**2;g.position.set(P0.x+.6*(1-e),P0.y-.6+1.35*e,P0.z+.8);g.rotation.set(-.9*e,0,.5*(1-e))}
   else if(a<.23){const e=((a-.16)/.07)**2;g.position.set(P.x,P0.y+.75-(P0.y+.75-P.y)*e,P.z+.12);g.rotation.set(-.9+1.1*e,0,0)}
   else{if(!hd){hd=1;hit();keySpray(P)}const b=a-.23;g.position.set(P.x,P.y+Math.sin(Math.min(1,b/.3)*Math.PI)*.14,P.z+.12);g.rotation.set(.2,0,Math.sin(b*40)*.08*(1-Math.min(1,b/.4)));g.scale.setScalar(Math.max(.01,1.25*(1-Math.max(0,b-.3)/.15)))}
   if(a<.68)return true;S.remove(g);return false});break}
 case 'slipper':proj(MK.slipper(),camPt(rnd(-.6,.6),-.6),wp,.16,.35,[22,0,4],hit,'bounce',.03);break;
 case 'cup':proj(MK.cup(),camPt(rnd(-.4,.4),-.6),wp,.17,.25,[9,2,3],hit,'fall',.1);break;
 case 'wrench':pivotSwing(MK.wrench(),wp,hit,.62);break;
 case 'board':sweep(MK.board(),wp,hit,pick([-1,1]));break;
 case 'paper':for(let i=0;i<6;i++){const o=new V3(rnd(-.25,.25),rnd(-.25,.25),.05);proj(MK.paper(),camPt(rnd(-.5,.5),-.6),()=>wp().add(o),.16+i*.025,.2,[rnd(-9,9),rnd(-9,9),rnd(-9,9)],i?null:hit,'flutter',.004)}break;
 case 'jug':{const g=new THREE.Group(),j=MK.jug();j.rotation.z=Math.PI/2;g.add(j);g.scale.setScalar(1.35);const sd=pick([-1,1]);S.add(g);let a=0,h=0;const hp_=()=>B.headG.localToWorld(new V3(0,0,.42));
  addFx(g,dt=>{a+=dt;const P=hp_();if(a<.24){const e=(a/.24)**2;g.position.set(P.x+sd*(1.7-1.55*e),P.y+.15-.1*e,P.z+.55-.1*e);g.rotation.set(0,sd*(1.2-1.2*e),sd*.3*(1-e));if(Math.random()<.7)burst(g.position.clone(),'drop',1,.5,{mat:'water',g:5,l:.5})}
   else{if(!h){h=1;hit();burst(P,'drop',26,2.8,{mat:'water'})}const b=a-.24;g.position.set(P.x+sd*(.15-1.3*b/.3),P.y+.05-b*.4,P.z+.45);g.rotation.set(0,-sd*b*3,0);g.scale.setScalar(Math.max(.01,1.35*(1-b/.3)))}
   if(a<.54)return true;S.remove(g);return false});break}
 case 'pot':{const m=MK.pot();proj(m,camPt(rnd(-.45,.45),-.6),wp,.2,.32,[3,2,5],mm=>{S.remove(mm);hit();potBreak(mm.position.clone())},'keep',0);break}
 case 'box':{const m=MK.box();m.scale.set(2.1,2.9,2.95);const top=()=>B.headG.localToWorld(new V3(0,.12,0));m.position.copy(top()).setY(4.5);S.add(m);let a=0,h=0;sfx('whoosh');
  addFx(m,dt=>{a+=dt;const P=top();if(a<.2){m.position.set(P.x,lerp(4.5,P.y,(a/.2)**2),P.z);m.rotation.y=a*6;return true}if(!h){h=1;S.remove(m);hit()}return false});break}
 case 'stamp':{const g=MK.stamp();g.scale.setScalar(.75);const top=()=>B.headG.localToWorld(new V3(0,.6,0));g.position.copy(top()).setY(5);S.add(g);let a=0,h=0;
  addFx(g,dt=>{a+=dt;const p=top();if(a<.16){g.position.set(p.x,lerp(5,p.y,(a/.16)**2),p.z)}else if(a<.5){g.position.set(p.x,p.y-.02,p.z);if(!h){h=1;hit()}}else{g.position.y+=dt*8;g.scale.multiplyScalar(1-dt*2)}if(a<.9)return true;S.remove(g);return false});break}
 case 'copier':{const cp=MK.copier();cp.position.copy(camPt(.55,-.42,1.6));cp.lookAt(C.position);cp.scale.setScalar(.6);S.add(cp);let a=0;addFx(cp,dt=>{a+=dt;cp.scale.setScalar(.6+Math.sin(a*40)*.02);if(a<.45)return true;S.remove(cp);return false});
  for(let i=0;i<3;i++){const o=new V3(rnd(-.18,.18),rnd(-.18,.18),.05);setTimeout(()=>{if(state!=='play')return;proj(MK.paper(),cp.position.clone().add(new V3(0,.12,0)),()=>wp().add(o),.12,.05,[0,0,rnd(-6,6)],i?()=>{sfx('paper')}:hit,'flutter',.004)},i*70)}break}
 case 'water':{const cn=MK.water();cn.position.copy(camPt(.4,-.42,1.2));S.add(cn);cn.lookAt(wp());let a=0;addFx(cn,dt=>{a+=dt;cn.lookAt(wp());cn.rotateY(Math.PI);const P=wp(),from=cn.position.clone();if(a<.35)for(let i=0;i<4;i++){burst(from.clone().lerp(P,rnd(.1,.3)),'drop',1,0,{mat:'water',v:P.clone().sub(from).multiplyScalar(4.5),vr:.3,g:2,l:.24,sc:1.4})}if(a<.5)return true;S.remove(cn);return false});setTimeout(hit,90);break}
 case 'aircon':{const rm=MK.remote();rm.position.copy(camPt(.45,-.42,1));S.add(rm);rm.lookAt(acUnit.getWorldPosition(new V3()));let a=0;addFx(rm,dt=>{a+=dt;rm.position.y+=Math.sin(a*30)*.002;if(a<.4)return true;S.remove(rm);return false});
  acBlow(1.6,true);setTimeout(hit,160);break}
 case 'chair':{if(ride||chairIn){hit();break}const c=MK.chair();chairIn=c;const sd=pick([-1,1]);const home=B.g.position.clone();c.position.copy(home).add(new V3(sd*4.2,0,.05));c.rotation.y=sd*Math.PI/2;S.add(c);let a=0;const from=c.position.clone();sfx('roll');
  addFx(c,dt=>{a+=dt;if(a<.32){const e=a/.32;c.position.lerpVectors(from,home,e);c.position.y=Math.abs(Math.sin(a*45))*.025;c.rotation.y+=dt*sd*3;if(Math.random()<.8)burst(c.position.clone().add(new V3(0,.05,0)),'smoke',1,.2,{g:-.3,l:.35,grow:1.2});if(Math.random()<.5)streak(c.position.clone().add(new V3(sd*.3,rnd(.2,.7),0)),sd);return true}
   hit();startRide(c,sd,home);return false});break}
 case 'resign':for(let i=0;i<3;i++){const o=new V3(rnd(-.18,.18),rnd(-.2,.2),.04);proj(MK.resign(),camPt(pick([-.9,.9]),rnd(-.5,.3)),()=>wp().add(o),.14+i*.05,.05,[0,0,32],i?null:hit,'flutter',.008)}break;
 case 'corp':{const m=MK.corp();const dst=B.hips.localToWorld(new V3(pick([-1,1])*rnd(.45,.6),0,.55)).setY(.02);proj(m,camPt(.3,-.6),()=>dst,.3,.6,[10,6,0],()=>{m.rotation.set(-Math.PI/2,0,rnd(-.4,.4));m.position.y=.015;m.scale.setScalar(2.3);hit();lure=m;let a=0;
  const pil=new THREE.Mesh(CY(.32,.42,3.2,20,1,true),basic(0xffd23f,{transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));pil.position.copy(m.position).setY(1.6);S.add(pil);
  addFx(m,dt=>{a+=dt;pil.material.opacity=.16+Math.sin(a*8)*.08;pil.rotation.y+=dt;if(Math.random()<.45)burst(m.position.clone().add(new V3(rnd(-.3,.3),.05,rnd(-.2,.2))),'spark',1,.9,{mat:'gold',g:-1.4,l:.7});if(lureT>0||a<.2)return true;S.remove(m);S.remove(pil);if(lure===m)lure=null;return false})},'keep',0);break}
 default:hit()}}

/* the wall AC actually blows: flap opens, LED turns blue, display shows 18°C, snow gusts toward the villain */
function acBlow(dur,strong){if(!acUnit)return;const fl=acUnit.userData.flap,led=acUnit.userData.led;let a=0;led.material.color.setHex(0x6cc8ff);
 const temp=acUnit.children.find(c=>c.userData.isTemp);if(temp)temp.material.map=remTex;if(strong){sfx('wind');$('#frost').classList.add('blow')}
 addFx(null,dt=>{a+=dt;fl.rotation.x=lerp(fl.rotation.x,a<dur?1.1:.3,dt*8);
  const to=B?B.headG.localToWorld(new V3(0,0,0)):new V3(0,1.8,0);
  if(a<dur){for(let i=0;i<(strong?4:1);i++){const p=acUnit.localToWorld(new V3(rnd(-.45,.45),-.17,.15));burst(p,'flake',1,0,{mat:'flake',v:to.clone().add(new V3(rnd(-.6,.6),rnd(-.8,.4),rnd(0,.6))).sub(p).multiplyScalar(1.7),vr:.4,g:.4,l:1,sc:rnd(1,2)})}
   if(strong&&Math.random()<.6){const p=acUnit.localToWorld(new V3(rnd(-.4,.4),-.2,.2));const m=new THREE.Mesh(BX(.012,.012,.6),basic(0xe8f7ff,{transparent:true,opacity:.8}));m.position.copy(p);m.lookAt(to);S.add(m);const v=to.clone().sub(p).normalize().multiplyScalar(5);let b=0;addFx(m,d=>{b+=d;m.position.addScaledVector(v,d);m.material.opacity=Math.max(0,.8-b*1.6);if(b<.5)return true;S.remove(m);return false})}}
  if(a<dur+.4)return true;led.material.color.setHex(0x2fd36b);$('#frost').classList.remove('blow');return false})}

/* ================= per-weapon hit effects ================= */
const WFACE={gajil:['x','shock','cry'],slap:['x','tongue','cry'],knuckle:['o','x'],hair:['cry','shock'],kick:['o','cry'],poke:['shock','o'],stapler:['o','scared'],postit:['shock','o'],tape:['shock'],namecard:['o','scared'],keyboard:['x','stun','shock'],slipper:['x','tongue'],cup:['shock','cry'],wrench:['x','stun'],board:['x','tongue'],paper:['cry','o'],jug:['x','stun','o'],pot:['shock','x','cry'],box:['shock'],stamp:['x','stun'],copier:['scared','o'],water:['shock','cry'],aircon:['scared','shock'],chair:['shock','o'],resign:['scared','shock'],corp:['happy']};
function estSheet(){const r=stage.getBoundingClientRect(),e=document.createElement('div');e.className='est';
 e.innerHTML='<b>견 적 서</b><p><span>수정 30회</span><i>₩3,000,000</i></p><p><span>새벽 연락</span><i>₩500,000</i></p><p><span>“처음 거로”</span><i>₩∞</i></p><u>추가 견적 청구!!</u>';stage.appendChild(e);
 const [hx,hy]=scr(B.headG.localToWorld(new V3(0,B.R0*.9,0))),hb=$('#hud').getBoundingClientRect().bottom-r.top;e.style.left=clamp(hx-e.offsetWidth/2,8,r.width-e.offsetWidth-8)+'px';e.style.top=clamp(hy-e.offsetHeight*.7,hb+8,r.height-e.offsetHeight-150)+'px';
 [.5,.75,1].forEach(d=>setTimeout(()=>sfx('tap'),d*1000));setTimeout(()=>{sfx('stamp');shake=.3;buzz(60)},1250);setTimeout(()=>e.remove(),2600)}
function headUV(tg){if(tg.obj===B.head&&tg.uv)return [tg.uv.x*FW,(1-tg.uv.y)*FH];return [256+rnd(-50,50),300+rnd(-40,40)]}
function torsoDecal(kind,tg){const x=B.tx,px=tg.uv&&tg.obj===B.torso?tg.uv.x*1024:512+rnd(-120,120),py=tg.uv&&tg.obj===B.torso?(1-tg.uv.y)*512:200+rnd(-60,80);
 if(kind==='coffee'){x.fillStyle='rgba(90,52,24,.7)';for(let i=0;i<7;i++){x.beginPath();x.arc(px+rnd(-50,50),py+rnd(-36,36),rnd(10,36),0,7);x.fill()}x.fillRect(px-6,py,12,rnd(60,140))}
 else if(kind==='water'){x.fillStyle='rgba(60,110,170,.35)';for(let i=0;i<6;i++){x.beginPath();x.ellipse(px+rnd(-70,70),py+rnd(-40,60),rnd(20,40),rnd(30,60),0,0,7);x.fill()}}
 else if(kind==='staple'){x.strokeStyle='#8a96a3';x.lineWidth=5;for(let i=0;i<2;i++){const sx=px+rnd(-20,20),sy=py+rnd(-20,20);x.beginPath();x.moveTo(sx-12,sy+6);x.lineTo(sx-12,sy-3);x.lineTo(sx+12,sy-3);x.lineTo(sx+12,sy+6);x.stroke()}}
 else if(kind==='stamp'){x.save();x.translate(px,py);x.rotate(rnd(-.4,.4));x.strokeStyle=x.fillStyle='rgba(232,37,26,.85)';x.lineWidth=9;x.beginPath();x.arc(0,0,70,0,7);x.stroke();x.font='800 54px '+FONT;x.textAlign='center';x.fillText('반려',0,18);x.restore()}
 else if(kind==='shoe'){x.save();x.translate(px,py);x.rotate(rnd(-.6,.6));x.fillStyle='rgba(40,40,40,.35)';x.beginPath();x.ellipse(0,0,36,80,0,0,7);x.fill();x.restore()}
 else if(kind==='paper'){x.save();x.translate(px,py);x.rotate(rnd(-.5,.5));x.fillStyle='#fff';x.fillRect(-60,-80,120,160);x.strokeStyle='#999';x.lineWidth=3;x.strokeRect(-60,-80,120,160);x.fillStyle='#c4c9d1';for(let i=0;i<6;i++)x.fillRect(-46,-64+i*18,rnd(60,92),7);x.strokeStyle=x.fillStyle='rgba(232,37,26,.9)';x.lineWidth=6;x.beginPath();x.arc(20,46,28,0,7);x.stroke();x.font='800 22px '+FONT;x.textAlign='center';x.fillText('반려',20,54);x.restore()}
 else if(kind==='dirt'){x.fillStyle='rgba(92,62,38,.6)';for(let i=0;i<10;i++){x.beginPath();x.arc(px+rnd(-70,70),py+rnd(-50,50),rnd(10,30),0,7);x.fill()}}
 else if(kind==='soot'){x.fillStyle='rgba(30,30,30,.5)';for(let i=0;i<20;i++){x.beginPath();x.arc(rnd(1024),rnd(512),rnd(20,60),0,7);x.fill()}}
 B.tTex.needsUpdate=true}
const LUMPS=[[256,62],[205,78],[307,78],[256,100],[170,104],[342,104],[228,52],[284,52],[150,80],[362,80],[214,122],[298,122]];
function addLump(tg,big){const n=B.lumps.length;
 if(n>=LUMPS.length){const m=pick(B.lumps);m.userData.grow=Math.min(1.9,(m.userData.grow||1)+(big?.35:.15));m.scale.setScalar(m.userData.grow*1.25);return}
 const [px,py]=LUMPS[n],r=big?.11:.075;const m=part(SP(r,14,10),n%3===2?0xffc4a8:SKIN,{ol:.012});m.position.copy(uvPt(px+rnd(-8,8),py+rnd(-6,6),B.R0*1.0));m.scale.setScalar(.01);m.userData.grow=1;m.raycast=noRay;B.head.add(m);B.lumps.push(m);
 if(n===5)toast('혹이 혹을 낳았다!');if(n===11)toast('머리가 포도송이가 됐다!',true)}
function stickCard(tg,pt){if((B.cards=B.cards||[]).length>=10)return;const m=MK.namecard();m.scale.setScalar(.75);const obj=tg.obj,lp=tg.lp.clone();const n=obj===B.head?lp.clone().normalize():new V3(0,0,1);m.position.copy(lp).add(n.clone().multiplyScalar(.04));m.lookAt(obj.localToWorld(lp.clone().add(n)));m.rotateZ(rnd(-.8,.8));m.rotateX(rnd(-.3,.3));m.raycast=noRay;obj.add(m);B.cards.push(m)}
function growSprout(n){if(!B.sprout){const g=new THREE.Group();const st=part(CY(.012,.016,.16,6),0x2f9e5b,{ol:.005});st.position.y=.08;g.add(st);for(const s_ of [-1,1]){const l=leaf(0x45c06a,.06,.03);l.position.set(s_*.045,.16,0);l.rotation.set(0,Math.PI/2,s_*.5);g.add(l)}
  g.position.copy(uvPt(256,26,B.R0*.97));g.lookAt(g.position.clone().multiplyScalar(2));g.rotateX(Math.PI/2);g.scale.setScalar(.01);g.traverse(o=>{if(o.isMesh)o.raycast=noRay});B.head.add(g);B.sprout=g;B.sproutN=0;toast('머리에 새싹이 났다!',true);npcSay(0,`새싹 ${B.rk.n}님ㅋㅋ`,1.4)}
 B.sproutN+=n;const sc=Math.min(1.9,.8+B.sproutN*.2);B.sprout.userData.tg=sc;let a=0;const g=B.sprout,s0=g.scale.x;addFx(null,dt=>{a+=dt;g.scale.setScalar(lerp(s0,sc,Math.min(1,a*5))*(1+Math.sin(a*30)*.08*(1-Math.min(1,a*2))));return a<.5});
 if(B.sproutN>=5&&!B.flower){const f=new THREE.Group();for(let i=0;i<5;i++){const p_=part(SP(.035,8,6),0xff6fa8,{ol:.005});const an=i/5*Math.PI*2;p_.position.set(Math.cos(an)*.04,.2,Math.sin(an)*.04);p_.scale.set(1,.5,1);f.add(p_)}f.add(at(part(SP(.025,8,6),0xffd23f,{ol:.004}),0,.21,0,f));B.sprout.add(f);B.flower=f;toast('꽃까지 피었다!',true);sfx('bell')}}
/* water: hold & release = ceiling waterfall */
const fallTex=(()=>{const c=cvs(64,256),x=c.getContext('2d');x.fillStyle='rgba(150,215,255,.55)';x.fillRect(0,0,64,256);for(let i=0;i<46;i++){x.fillStyle=pick(['rgba(255,255,255,.85)','rgba(210,240,255,.8)','rgba(90,170,240,.6)']);x.fillRect(Math.random()*64,Math.random()*256,1+Math.random()*3,20+Math.random()*70)}const t=ctex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
function waterfall(w,tg,lvl,jm){const big=lvl>=2,dur=big?2.2:1.5,top=4.6;const hp0=()=>B.headG.localToWorld(new V3(0,.5,0));
 // jug flies up to the ceiling, flips and bursts
 const from=jm.position.clone(),s0=jm.scale.x;let a=0,hitN=0;sfx('whoosh');
 const R=big?.62:.45,geo=new THREE.CylinderGeometry(R*.75,R,1,24,1,true);const mat=new THREE.MeshBasicMaterial({map:fallTex,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});fallTex.repeat.set(3,1.5);
 const col=new THREE.Mesh(geo,mat);col.raycast=noRay;S.add(col);
 const cloud=new THREE.Mesh(new THREE.CylinderGeometry(R*1.6,R*1.3,.25,24),basic(0x5aaef0,{transparent:true,opacity:0}));cloud.raycast=noRay;S.add(cloud);
 const P0=B.g.position;
 addFx(col,dt=>{a+=dt;const H=hp0();
  if(a<.28){const e=(a/.28);jm.position.lerpVectors(from,new V3(H.x,top,H.z),e*e);jm.rotation.z+=dt*14;jm.scale.setScalar(s0*(1+e))}
  else{if(jm.parent){S.remove(jm);sfx('fall');sfx('glass');shake=.35;flash(.35,'#cfeaff');burst(new V3(H.x,top,H.z),'drop',30,3,{mat:'water'})}
   const k=a-.28,fallE=Math.min(1,k/.18),yb=lerp(top,P0.y+.02,fallE),hgt=Math.max(.01,top-yb);
   col.scale.set(1,hgt,1);col.position.set(H.x,top-hgt/2,H.z);cloud.position.set(H.x,top+.05,H.z);
   const op=k<dur?Math.min(.85,k*6):Math.max(0,.85-(k-dur)*3);mat.opacity=op;cloud.material.opacity=op*.8;fallTex.offset.y+=dt*4.5;
   if(k<dur){const sx=(Math.random()-.5);for(let i=0;i<(big?5:3);i++)burst(new V3(P0.x+rnd(-.5,.5),.05,P0.z+rnd(-.4,.4)),'drop',1,0,{mat:'water',v:new V3(rnd(-2.4,2.4),rnd(1.4,3.2),rnd(-.6,2)),vr:.3,g:9,l:.5,sc:1.3});
    if(Math.random()<.5)burst(B.headG.localToWorld(new V3(rnd(-.4,.4),.45,rnd(-.2,.4))),'drop',1,0,{mat:'water',v:new V3(rnd(-1.6,1.6),rnd(.4,1.4),rnd(0,1.4)),vr:.2,g:8,l:.4});
    shake=Math.max(shake,.06);sp.hvz+=rnd(-1,1)*2;sp.bvz+=rnd(-1,1);B.expr.mode='shock';
    if(fallE>=1&&hitN===0){hitN=1;doHit(w,tg,lvl);puddle();if(big)puddle()}
    else if(hitN>0&&hitN<(big?4:2)&&k>.4+hitN*.45){hitN++;const [px,py]=[256+rnd(-120,120),260+rnd(-120,120)];faceDecal(B.F,'water',px,py);torsoDecal('water',{});const [sx,sy]=scr(B.headG.localToWorld(new V3(0,0,.3)));pop(pick(['콸콸콸!','쏴아아!','철퍽!']),sx+rnd(-60,60),sy+rnd(-40,40),'pow b');faceDirty=true}}
   wetT=Math.max(wetT,big?9:6)}
  if(a<.28+dur+.35)return true;S.remove(col);S.remove(cloud);B.expr.mode=null;faceDirty=true;if(tapedT<=0&&boxT<=0)say(pick(['나 완전 다 젖었어…','속옷까지 젖었어!!','정수기 물 다 썼잖아!']),1.8);return false})}
/* post-it stickers that really stick to the head */
function stickNote(uv,big){if(!B||!B.head)return;B.notes=B.notes||[];const [px,py]=uv||[256+rnd(-210,210),260+rnd(-170,120)];
 const m=MK.postit();m.traverse(o=>{if(o.isMesh)o.raycast=noRay});const p=uvPt(px,py,B.R0*1.02);m.position.copy(p);B.head.add(m);m.lookAt(B.head.localToWorld(p.clone().multiplyScalar(3)));m.rotateZ(rnd(-.5,.5));
 const s1=big?.9:.75;m.scale.setScalar(s1*1.9);let a=0;addFx(m,dt=>{a+=dt;const e=Math.min(1,a/.12);m.scale.setScalar(s1*(1.9-.9*e)+(e>=1?Math.sin(Math.min(1,(a-.12)/.3)*Math.PI)*.08:0));return a<.45});
 sfx('postit');B.notes.push(m);if(B.notes.length>18){const o=B.notes.shift();if(o.parent)toDebris(o,new V3(rnd(-1,1),1.2,1),.004,{fl:1,lay:'flat',life:3})}}
function shedNotes(){if(!B||!B.notes)return;B.notes.forEach(o=>{if(o.parent)toDebris(o,new V3(rnd(-2,2),rnd(1.5,3),rnd(0,2)),.004,{fl:1,lay:'flat',life:4})});B.notes=[]}
function puddle(){const m=new THREE.Mesh(new THREE.CircleGeometry(1,28),basic(0x7cc4ff,{transparent:true,opacity:.45,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.copy(B.g.position).setY(.012);m.scale.setScalar(.01);S.add(m);let a=0;addFx(m,dt=>{a+=dt;m.scale.setScalar(Math.min(1.1,a*3));if(a>5)m.material.opacity=Math.max(0,.45-(a-5)*.3);if(a<6.5)return true;S.remove(m);return false})}
function wonOrbit(){const n=3,ms=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.22,.22),basic(0xffffff,{map:wonTex,transparent:true,depthWrite:false}));S.add(m);ms.push(m)}let a=0;
 addFx(null,dt=>{a+=dt;const c=B.headG.localToWorld(new V3(0,.1,0));ms.forEach((m,i)=>{const an=a*4+i/n*Math.PI*2;m.position.set(c.x+Math.cos(an)*.55,c.y+.35+Math.sin(a*6+i)*.05,c.z+Math.sin(an)*.55);m.lookAt(C.position)});if(lureT>0)return true;ms.forEach(m=>S.remove(m));return false})}
const WFX={
 gajil(tg,pt,big){const [px,py]=headUV(tg);faceDecal(B.F,'red',px,py);B.expr.blush=Math.min(1,B.expr.blush+(big?.6:.16));sp.hvy+=slapSide*(big?20:12);burst(pt,'spark',big?18:5,1.5,{mat:'gold'});sfx('slap');if(big){spinT+=Math.PI*4*slapSide;torsoDecal('paper',tg);estSheet()}},
 slap(tg,pt,big){const [px,py]=headUV(tg);faceDecal(B.F,'hand',px,py,slapSide);B.expr.blush=Math.min(1,B.expr.blush+(big?.6:.14));sp.hvy+=slapSide*(big?20:11);burst(pt,'drop',big?14:5,1.6,{mat:'red'});if(big)spinT+=Math.PI*4*slapSide},
 knuckle(tg,pt,big){addLump(tg,big);burst(pt,'star',big?16:6,2.2);sp.svq+=big?8:3},
 hair(tg,pt,big){hairPull+=big?6:1;for(let i=0;i<(big?8:3);i++){const s=new THREE.Mesh(CY(.006,.006,.2,4),basic(B.ch.hc?new THREE.Color(B.ch.hc).getHex():0x4a4a4a));s.position.copy(pt);S.add(s);toDebris(s,new V3(rnd(-1,1),rnd(1,2),rnd(.5,1.2)),.01,{fl:1,lay:'flat'})}
  sp.hvz+=(tg.lp.x>=0?1:-1)*6;sp.hvx+=4;
  if(hairPull>=10&&B.hairG.parent===B.head&&B.hairG.children.length&&!B.wigGone){B.wigGone=true;toDebris(B.hairG,new V3(pick([-1.6,1.6]),3.4,-1.0),.05,{life:3});if(!B.shine){const shn=new THREE.Mesh(new THREE.CircleGeometry(B.R0*.13,20),basic(0xffffff,{transparent:true,opacity:.55,depthWrite:false}));const sp_=uvPt(205,120,B.R0*1.005);shn.position.copy(sp_);shn.scale.set(1.5,.55,1);shn.raycast=noRay;B.head.add(shn);shn.lookAt(B.head.localToWorld(sp_.clone().multiplyScalar(2)));shn.rotateZ(.5);B.shine=shn}
   toast(B.fem?'붙임머리였어?!':'가발이었어?!',true);sfx('up');say('내… 내 머리…!',2);npcs.forEach(n=>n.gasp=1.2);npcSay(0,'헐 가발…',1.8)}},
 kick(tg,pt,big,z){kickT=.7;kickI=z==='legL'?0:1;hopV=Math.max(hopV,big?3:1.4);burst(pt,'star',big?12:5,2)},
 poke(tg,pt,big){pokeT=.9;hopV=Math.max(hopV,big?5.5:2.8);burst(B.pelvis.localToWorld(new V3(0,0,-.3)),'smoke',big?16:6,.6,{g:-1,l:.9,grow:1.5})},
 stapler(tg,pt,big){if(tg.obj===B.head){const [px,py]=headUV(tg);faceDecal(B.F,'staple',px,py)}else torsoDecal('staple',tg);burst(pt,'staple',big?30:3,1.6*(big?1.8:1))},
 postit(tg,pt,big){const k=big?12:2;for(let i=0;i<k;i++)setTimeout(()=>{if(B&&state==='play')stickNote(i===0&&tg.obj===B.head?headUV(tg):null,big)},i*(big?45:70));
  burst(pt,'conf',big?40:10,big?3.2:1.6,{l:.9});if(big){sfx('boom');shake=.4;flash(.3,'#fff6a0');for(let i=0;i<16;i++){const m=MK.postit();m.position.copy(pt);m.rotation.set(rnd(6),rnd(6),rnd(6));S.add(m);toDebris(m,new V3(rnd(-3,3),rnd(1,4),rnd(-.5,2.5)),.004,{fl:1,lay:'flat',life:4})}}
  sp.hvz+=rnd(-1,1)*(big?10:4);sp.hvx=(sp.hvx||0)-(big?8:3);const n=big?8:1;for(let i=0;i<n;i++){const [px,py]=headUV(tg);faceDecal(B.F,'postit',px+(i?rnd(-150,150):0),py+(i?rnd(-110,90):0))}B.postits=(B.postits||0)+n;if(B.postits>=7&&!B.blind){B.blind=true;say('앞이 안 보여!!',1.6);toast('얼굴이 메모판이 됐다')}},
 tape(tg,pt,big){tapedT=big?14:6;B.expr.taped=1;faceDirty=true;burst(pt,'drop',4,1,{mat:'btn'});if(big){toast('입 영구 봉인!',true)}},
 namecard(tg,pt,big){stickCard(tg,pt);const n=big?14:0;for(let i=0;i<n;i++){const c=MK.namecard();c.position.copy(pt).add(new V3(rnd(-.4,.4),rnd(-.5,.4),.1));c.rotation.set(rnd(3),rnd(3),rnd(3));S.add(c);toDebris(c,new V3(rnd(-1,1),rnd(.2,1),rnd(.3,1)),.004,{fl:1,lay:'flat'})}if(big)for(let i=0;i<4;i++)stickCard(forced(pick(['face','head','body']),0))},
 keyboard(tg,pt,big){const [px,py]=headUV(tg);faceDecal(B.F,'key',px,py);if(big)for(let i=0;i<3;i++)faceDecal(B.F,'key',256+rnd(-120,120),260+rnd(-90,90));addLump(tg,big);sp.svq+=big?9:5;sp.vfl+=big?5:2.5;burst(pt,'star',big?14:6,2.2);const [sx,sy]=scr(pt);pop(pick(['Ctrl+Z!','ㅁㄴㅇㄹ','Alt+F4!','저장 안 됨']),sx+rnd(-60,60),sy-50,'pow r')},
 slipper(tg,pt,big){const [px,py]=headUV(tg);faceDecal(B.F,'sole',px,py);B.expr.blush=Math.min(1,B.expr.blush+.1);sp.hvy+=rnd(-1,1)*12;burst(pt,'smoke',big?10:3,.5,{g:-1,l:.5,grow:1})},
 cup(tg,pt,big){burst(pt,'drop',big?26:12,2.2*(big?1.6:1),{mat:'coffee'});for(let i=0;i<(big?8:3);i++){const ic=new THREE.Mesh(PG.ice,PM.ice);ic.position.copy(pt);S.add(ic);toDebris(ic,new V3(rnd(-1.5,1.5),rnd(1,2.2),rnd(.5,1.5)),.025,{life:4})}
  if(tg.obj===B.head||tg.zone==='face'){const [px,py]=headUV(tg);faceDecal(B.F,'coffee',px,py)}else torsoDecal('coffee',tg);wetT=3},
 wrench(tg,pt,big){addLump(tg,big);burst(pt,'star',big?18:7,2.4);sp.svq+=big?8:4},
 board(tg,pt,big){const [px,py]=headUV(tg);faceDecal(B.F,'board',px,py);B.expr.blush=Math.min(1,B.expr.blush+.12);spinT+=Math.PI*2*(Math.random()<.5?1:-1)*(big?3:Math.random()<.35?1:0);burst(pt,'drop',5,1.4,{mat:'red'})},
 paper(tg,pt,big){if(big){for(let i=0;i<26;i++){const m=MK.paper();m.position.set(rnd(-1.6,1.6),rnd(2.8,3.8),rnd(-.8,.9));m.rotation.set(rnd(6),rnd(6),rnd(6));S.add(m);toDebris(m,new V3(rnd(-.3,.3),-.2,rnd(-.2,.2)),.004,{fl:1,lay:'flat'})}torsoDecal('stamp',tg)}
  if(tg.obj===B.head){const [px,py]=headUV(tg);faceDecal(B.F,'reject',px,py)}else torsoDecal('paper',tg)},
 jug(tg,pt,big){addLump(tg,big);wetT=Math.max(wetT,big?7:4);const [px,py]=headUV(tg);faceDecal(B.F,'water',px,py);torsoDecal('water',tg);sp.hvz+=(Math.random()<.5?-1:1)*(big?14:8);sp.svq+=big?9:5;spinT+=Math.PI*2*(big?2:Math.random()<.3?1:0);burst(pt,'star',big?14:6,2.2);
  if(big){for(let i=0;i<40;i++)burst(pt,'drop',1,3.2,{mat:'water',sc:1.6});puddle()}},
 pot(tg,pt,big){const [px,py]=headUV(tg);if(tg.obj===B.head||tg.zone==='face')faceDecal(B.F,'dirt',px,py);else torsoDecal('dirt',tg);growSprout(big?3:1)},
 box(tg,pt,big){boxT=Math.max(boxT,big?5.5:2.6);if(!B.boxHat){const m=MK.box();m.scale.set(1.88,2.6,2.65);m.position.set(0,.04,-.02);m.traverse(o=>{if(o.isMesh)o.raycast=noRay});B.headG.add(m);B.boxHat=m;toast(big?'A4박스 감옥! 한참 못 나온다':'A4박스 장착 완료!',big);npcs.forEach(n=>n.cheer=1.6);npcSay(pick([0,1,2]),pick(['ㅋㅋㅋㅋ',`A4 ${B.rk.n}님ㅋㅋ`,'사진 찍어!','복사용지보다 하얗게 질렸어ㅋㅋ']),1.5)}
  B.boxHat.userData.sq=.35;for(let i=0;i<(big?14:4);i++){const m=MK.paper();m.position.copy(B.headG.localToWorld(new V3(rnd(-.3,.3),.1,.4)));m.rotation.set(rnd(6),rnd(6),rnd(6));S.add(m);toDebris(m,new V3(rnd(-1.4,1.4),rnd(.6,1.8),rnd(.3,1.2)),.004,{fl:1,lay:'flat'})}say('(박스 안에서) 웅웅웅!!',1.2)},
 stamp(tg,pt,big){faceDecal(B.F,'stamp',256,250);torsoDecal('stamp',tg);sp.vfl+=big?12:8;sp.svq+=10;burst(pt,'star',20,3);ringWave(B.g.position.clone().setY(.05),0xe8251a,10,.5)},
 copier(tg,pt,big){if(Math.random()<.5||big){const [px,py]=headUV(tg);faceDecal(B.F,'soot',px,py)}if(Math.random()<.4)torsoDecal('paper',tg);if(big)for(let i=0;i<30;i++){const m=MK.paper();m.position.copy(pt).add(new V3(rnd(-.8,.8),rnd(.2,1.6),rnd(-.2,.6)));m.rotation.set(rnd(6),rnd(6),rnd(6));S.add(m);toDebris(m,new V3(rnd(-1,1),rnd(0,1),rnd(.2,1)),.004,{fl:1,lay:'flat'})}},
 water(tg,pt,big){wetT=big?6:3;const [px,py]=headUV(tg);if(tg.obj===B.head||tg.zone==='face')faceDecal(B.F,'water',px,py);torsoDecal('water',tg);burst(pt,'drop',big?30:10,2,{mat:'water'})},
 aircon(tg,pt,big){frozen=Math.min(1,frozen+(big?1:.34));B.expr.frozen=frozen;faceDirty=true;for(let i=0;i<3;i++)burst(B.headG.localToWorld(new V3(rnd(-.05,.05),-.12,.45)),'smoke',1,.3,{mat:'breath',v:new V3(rnd(-.2,.2),.25,.6),vr:.1,g:-.3,l:.8,grow:1.6});
  faceDecal(B.F,'frost',256,200);if(frozen>=.99)freezeBlock()},
 chair(tg,pt,big){burst(pt,'star',big?14:6,2);if(big)spinT+=Math.PI*4},
 resign(tg,pt,big){B.expr.pale=true;faceDirty=true;sp.vpz+=4;npcs.forEach(n=>n.gasp=1.4);npcSay(pick([0,1,2]),pick(['사직서?!','진짜 내는 거야?','레전드…']),1.6);if(!B.envelope){const m=MK.resign();m.scale.setScalar(.55);m.position.copy(uvPt(256,MY+6,B.R0*1.05));m.lookAt(m.position.clone().multiplyScalar(2));m.rotateZ(.25);m.raycast=noRay;B.head.add(m);B.envelope=m;toast('사직서를 입에 물었다…')}},
 corp(tg,pt,big){lureT=big?5:3.2;stunT=Math.max(stunT,lureT);B.expr.mode='happy';say(pick(W.find(w=>w.id==='corp').re),1.8);toast('법카 줍는 중! 지금 공격하면 데미지 ×2',true);wonOrbit()},
};
