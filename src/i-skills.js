
/* ================= dopamine skills ================= */
function headPt(){return B.headG.localToWorld(new V3(0,.45,.2))}
let skDmg=0,skPrev=false;
function impact(big){if(opt.low||reduce)return;const e=$('#impact');e.classList.remove('on','big');void e.offsetWidth;e.classList.add('on');if(big)e.classList.add('big')}
function skHit(d,label,big,calm){if(big)snapCand(4,160);const p=headPt();const h0=hp;hurt(d);hud();skDmg+=h0-hp;const [x,y]=scr(p);pop(label,x+rnd(-40,40),y+rnd(-20,30),'pow'+(big?' huge':' r'));pop('-'+Math.round((h0-hp)/HPM*100)+'%',x+rnd(-90,90),y+rnd(40,90),'pow dmg');shake=Math.min(.9,shake+(big?.55:.32));sfx('boom');buzz(big?[80,30,120]:60);
 impact(big);fovK=big?11:7;hs=big?.12:.07;burst(p,'star',big?26:14,3.2);burst(p,'conf',big?30:12,3,{l:1.2});ringWave(B.g.position.clone().setY(.05),big?0xff4fa3:0xffd23f,big?14:9,.5);if(big){ts=.3;slowT=.35}if(!calm){twT+=(Math.random()<.5?-1:1)*Math.PI*2*(big?2:1);hopV=Math.max(hopV,big?3.6:2)}
 fv=pick(['x','o','cry','tongue']);flinch=.6;faceDirty=true;sp.bvx-=4;sp.hvx-=3;sp.svq+=4;sp.vaL+=rnd(-8,8);sp.vaR+=rnd(-8,8);
 zoneDmg(pick(['face','head','body','armL','armR','legL','legR']),d*.2);npcs.forEach(n=>n.cheer=2)}
function segBolt(){const g=new THREE.Group(),top=new V3(rnd(-1.5,1.5),7,rnd(-.5,.5)),end=headPt().add(new V3(0,.2,0));let p=top.clone();const mat=basic(0xfff6a0),mat2=basic(0xffd23f,{transparent:true,opacity:.6});
 for(let i=1;i<=7;i++){const q=i===7?end:top.clone().lerp(end,i/7).add(new V3(rnd(-.4,.4),0,rnd(-.2,.2)));const len=p.distanceTo(q),mid=p.clone().add(q).multiplyScalar(.5);
  for(const [r,mt] of [[.05,mat],[.13,mat2]]){const c=new THREE.Mesh(CY(r,r,len,6),mt);c.position.copy(mid);c.quaternion.setFromUnitVectors(new V3(0,1,0),q.clone().sub(p).normalize());g.add(c)}p=q}
 S.add(g);let a=0;addFx(g,dt=>{a+=dt;g.visible=Math.floor(a*30)%2===0;if(a<.22)return true;S.remove(g);return false})}
/* light-weight coworker for crowd scenes (same style as partition NPCs) */
function worker(i){const g=new THREE.Group(),cols=[0x2f6fd6,0xff8fb1,0x2f9e5b,0xffb000,0x7a3fb0],hc=[0x2a1a10,0x5b3a1c,0x1b1b1b,0x3a2418,0x2a2a2a];
 at(part(capsule(.2,.5),cols[i%5],{ol:.014}),0,.75,0,g);for(const s of [-1,1])at(part(capsule(.07,.5),0x3a4256,{ol:.012}),s*.09,.3,0,g);
 const h=new THREE.Mesh(SP(.22,24,16),toon(0xffffff,npcFace[2]));h.position.y=1.32;h.castShadow=true;g.add(h);outline(h,.012);const hr=part(SP(.235,20,14),hc[i%5],{ol:.01});hr.position.set(0,.06,-.05);hr.scale.set(1.02,.8,1);h.add(hr);
 const arm=new THREE.Group();at(arm,.25,1.05,0,g);at(part(capsule(.06,.4),cols[i%5],{ol:.01}),0,-.22,0,arm);at(part(SP(.08,12,10),SKIN,{ol:.01}),0,-.48,0,arm);g.userData.arm=arm;
 at(part(capsule(.06,.4),cols[i%5],{ol:.01}),-.25,.85,0,g);return g}
function actor(kind){
 if(kind==='mom')return buildChar({g:'f',body:'belly',gl:'none',hair:'perm',hc:'#3a2418',o:{out:'apron',top:'#9fd6ff',pa:'#6b5aa0',shoe:'#ff8fb1',stock:'#e8c3a0'}});
 if(kind==='agent')return buildChar({g:'m',body:'m',gl:'sun',hair:'slick',hc:'#1b1b1b',o:{out:'suit',top:'#16171a',pa:'#111215',tie:'#111111'}});
 if(kind==='inspector')return buildChar({g:'m',body:'m',gl:'horn',hair:'short',hc:'#2a2a2a',o:{out:'shirt',top:'#ffffff',pa:'#3a4256',vest:1}});
 if(kind==='ceo')return buildChar({g:'m',body:'belly',gl:'gold',hair:'slick',hc:'#bdbdbd',mu:true,o:{out:'suit',top:'#2b2b2b',pa:'#1f1f1f',tie:'#d9a21b',gold:1}});
 if(kind==='exec')return buildChar({g:'m',body:'belly',gl:'horn',hair:'bald',hc:'#5c5c5c',mu:true,o:{out:'suit',top:'#1f2024',pa:'#16171a',tie:'#9b1c31',gold:1}});
 if(kind==='boss98')return buildChar({g:'m',body:'belly',gl:'horn',hair:'slick',hc:'#1b1b1b',mu:true,o:{out:'suit',top:'#6b5544',pa:'#3a2f28',tie:'#d9a21b'}});
 if(kind==='rookie')return buildChar({g:cfg.g,body:'slim',gl:'none',hair:(HAIR[cfg.g].find(h=>h[0]!==cfg.hair&&h[0]!=='bald'&&h[0]!=='perm')||HAIR[cfg.g][0])[0],hc:'#2a2018',card:1,label:'신입',o:cfg.g==='f'?{out:'cardi',top:'#ffe066',pa:'#3a4256'}:{out:'shirt',top:'#ffffff',pa:'#3a4256',tie:'#2f9e5b'}})}
function walkIn(rig,from,to,dur,onDone){S.add(rig.g);rig.g.position.copy(from);const d=to.clone().sub(from);rig.g.rotation.y=Math.atan2(d.x,d.z);let a=0;
 addFx(null,dt=>{a+=dt;const k=Math.min(1,a/dur);rig.g.position.lerpVectors(from,to,k);walkPose(rig,a*11,.55);if(Math.floor(a*5.5)!==Math.floor((a-dt)*5.5))sfx('step');if(k<1)return true;restPose(rig);if(onDone)onDone();return false})}
function mkTruck(){const g=new THREE.Group(),RED=0xe8251a,RED2=0xb81c14,DK=0x2b2b2b;
 /* chassis + dump bed with ribs and cargo */
 at(part(BX(2.7,.14,.92),DK,{ol:.012}),.05,.5,0,g);
 at(part(BX(1.6,.72,1.1),0xffb000,{ol:.02}),-.45,.97,0,g);
 for(const x of [-1.1,-.72,-.18,.2])at(part(BX(.07,.74,1.14),0xe39500,{ol:.008}),x,.97,0,g);
 at(part(BX(1.66,.08,1.18),0xd18a00,{ol:.01}),-.45,1.36,0,g);
 const bx=[[-.95,.12,.25,.3],[-.62,-.2,.22,.26],[-.3,.18,.24,.22],[-.62,.26,.2,.2]];
 bx.forEach(([x,z,w,h],k)=>{const b=part(BX(w,h,w),k===3?0xffffff:0xc8a26a,{ol:.008});b.rotation.y=k*.4;at(b,x,1.4+h/2+(k===3?.26:0),z,g)});
 const lb=new THREE.Mesh(new THREE.PlaneGeometry(1.25,.42),basic(0xffffff,{map:textTex(['칼퇴운수'],320,100,'#1b1b1b','#ffd23f','900 60px '+FONT)}));lb.position.set(-.45,.97,.585);g.add(lb);
 const lb2=lb.clone();lb2.position.z=-.585;lb2.rotation.y=Math.PI;g.add(lb2);
 /* cab: body, roof, hood, bumper, grille, lights */
 at(part(BX(.8,.5,1.06),RED,{ol:.02}),.74,.79,0,g);at(part(BX(.8,.07,1.06),RED,{ol:.012}),.74,1.49,0,g);at(part(BX(.07,.46,1.06),RED,{ol:.012}),.375,1.27,0,g);
 for(const z of [-.5,.5])at(part(BX(.06,.46,.06),RED,{ol:.008}),1.11,1.27,z,g);
 at(part(BX(.12,.3,.9),0x333333,{ol:.006}),.5,1.12,0,g);const stw=part(new THREE.TorusGeometry(.1,.02,6,16),0x222222,{ol:0});stw.rotation.y=Math.PI/2;stw.rotation.x=.5;at(stw,.98,1.15,-.18,g);
 at(part(BX(.86,.07,1.1),RED2,{ol:.01}),.74,1.55,0,g);
 at(part(BX(.36,.52,1.02),RED,{ol:.016}),1.31,.79,0,g);
 at(part(BX(.12,.15,1.1),0xd9d9d9,{ol:.01}),1.5,.5,0,g);
 at(part(BX(.03,.34,.72),0x333333,{ol:.006}),1.495,.8,0,g);
 for(const y of [.7,.8,.9])at(new THREE.Mesh(BX(.035,.035,.66),toon(0x9a9a9a)),1.505,y,0,g);
 for(const z of [-.4,.4]){at(new THREE.Mesh(SP(.085,10,8),basic(0xfff3b0)),1.49,.88,z,g);at(new THREE.Mesh(BX(.03,.06,.12),basic(0xff7a00)),1.49,.66,z,g)}
 const ws=new THREE.Mesh(new THREE.PlaneGeometry(.94,.44),basic(0x9fd8ff,{transparent:true,opacity:.28,depthWrite:false}));ws.rotation.y=Math.PI/2;at(ws,1.14,1.27,0,g);
 /* roof beacons */
 for(const z of [-.3,.3]){at(part(CY(.07,.08,.1,10),0x555555,{ol:.006}),.74,1.63,z,g);at(new THREE.Mesh(SP(.07,10,8),basic(0xff9a1f)),.74,1.7,z,g)}
 /* exhaust stack */
 const ex=part(CY(.045,.045,.75,10),0xa8a8a8,{ol:.008});at(ex,.29,1.3,-.48,g);at(part(CY(.055,.045,.06,10),0x777777,{ol:.006}),.29,1.69,-.48,g);
 /* both sides: window, door, handle, mirror, step */
 for(const sd of [-1,1]){
  const win=new THREE.Mesh(new THREE.PlaneGeometry(.66,.44),basic(0xbfe6ff,{transparent:true,opacity:.22,depthWrite:false}));win.position.set(.76,1.27,sd*.53);if(sd<0)win.rotation.y=Math.PI;g.add(win);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(.06,.38),basic(0xffffff,{transparent:true,opacity:.55}));gl.position.set(.95,1.27,sd*.532);gl.rotation.z=.5;if(sd<0)gl.rotation.y=Math.PI;g.add(gl);
  at(new THREE.Mesh(BX(.012,.62,.012),toon(0x1b1b1b)),.39,1.0,sd*.534,g);
  at(new THREE.Mesh(BX(.11,.03,.02),toon(0xdddddd)),.5,.96,sd*.54,g);
  at(part(BX(.03,.03,.16),0x333333,{ol:.004}),1.1,1.32,sd*.6,g);at(part(BX(.05,.2,.1),0x333333,{ol:.006}),1.1,1.3,sd*.69,g);
  at(part(BX(.3,.05,.12),0x9a9a9a,{ol:.006}),.74,.56,sd*.56,g)}
 /* driver: cap + sunglasses + grin, elbow out of the window on the camera side */
 const dr=new THREE.Group();at(dr,.74,1.25,-.18,g);
 const hd=new THREE.Group();hd.rotation.y=1.3;dr.add(hd);at(part(SP(.17,16,12),SKIN,{ol:.008}),0,0,0,hd);
 const cap=part(new THREE.SphereGeometry(.178,16,10,0,Math.PI*2,0,Math.PI/2),0x1e5fd0,{ol:.006});at(cap,0,.03,0,hd);at(part(BX(.16,.02,.16),0x1e5fd0,{ol:.004}),.12,.04,0,hd);
 at(new THREE.Mesh(BX(.04,.05,.24),toon(0x111111)),.16,.02,0,hd);const mo=new THREE.Mesh(new THREE.TorusGeometry(.05,.012,6,12,Math.PI),toon(0x8a2a1a));mo.rotation.set(Math.PI,Math.PI/2,0);at(mo,.165,-.07,0,hd);
 const sh=part(BX(.22,.2,.3),0xffffff,{ol:.006});at(sh,-.02,-.24,0,dr);
 const arm=part(capsule(.045,.22),SKIN,{ol:.006});arm.rotation.x=Math.PI/2;at(arm,.02,-.2,-.33,dr);
 const slv=part(capsule(.05,.08),0xffffff,{ol:.005});slv.rotation.x=Math.PI/2;at(slv,.02,-.2,-.22,dr);
 g.userData.driver=dr;
 /* wheels: front + dual rear, with fenders */
 for(const [x,z] of [[1.08,.5],[1.08,-.5],[-.55,.5],[-.55,-.5],[-.98,.5],[-.98,-.5]]){const w=part(CY(.28,.28,.22,18),0x1b1b1b,{ol:.014});w.rotation.x=Math.PI/2;at(w,x,.3,z,g);
  at(new THREE.Mesh(CY(.13,.13,.23,12),toon(0xbbbbbb)),x,.3,z,g).rotation.x=Math.PI/2;at(new THREE.Mesh(CY(.04,.04,.24,8),toon(0x555555)),x,.3,z,g).rotation.x=Math.PI/2}
 at(part(BX(.68,.07,1.14),DK,{ol:.008}),1.08,.62,0,g);at(part(BX(1.1,.07,1.18),DK,{ol:.008}),-.77,.62,0,g);
 return g}
function mkHeli(){const g=new THREE.Group();const b=part(SP(.6,24,16),0x2f9e5b,{ol:.02});b.scale.set(1.5,1,1);g.add(b);at(new THREE.Mesh(SP(.42,16,12),basic(0xbfe6ff)),.55,.1,0,g).scale.set(.6,.8,.95);
 const tail=part(capsule(.12,1.3),0x2f9e5b,{ol:.014});tail.rotation.z=Math.PI/2;at(tail,-1.4,.15,0,g);const tr=part(BX(.05,.5,.08),0x333333,{ol:.008});at(tr,-2.1,.35,0,g);
 const rot=new THREE.Group();at(rot,0,.75,0,g);for(let i=0;i<2;i++){const bl=part(BX(3,.03,.16),0x333333,{ol:.008});bl.rotation.y=i*Math.PI/2;rot.add(bl)}at(part(CY(.06,.06,.2,8),0x333333,{ol:.008}),0,.65,0,g);g.userData.rot=rot;
 for(const z of [-.4,.4])at(part(BX(1.4,.05,.05),0x333333,{ol:.008}),0,-.75,z,g);
 const lb=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.36),basic(0xffffff,{map:textTex(['지방 발령'],320,96,'#ffffff','#e8251a','900 56px '+FONT)}));lb.position.set(0,-.05,.62);g.add(lb);
 const rope=new THREE.Mesh(CY(.012,.012,1.4,6),toon(0x8a6a4a));rope.position.set(0,-1.4,0);g.add(rope);const hook=part(new THREE.TorusGeometry(.1,.025,8,16,Math.PI*1.4),0x999999,{ol:.008});at(hook,0,-2.12,0,g);g.userData.hook=hook;return g}
let _stk;function stackTex(){if(_stk)return _stk;const c=cvs(256,256),x=c.getContext('2d');x.fillStyle='#fbf8ee';x.fillRect(0,0,256,256);
 for(let y=0;y<256;y+=5){x.fillStyle=Math.random()<.5?'#e4dfcf':'#d6d0bd';x.fillRect(0,y,256,1.5)}
 const cols=['#e8251a','#2f6fd6','#ffb000','#2f9e5b','#7a3fb0'];for(let i=0;i<26;i++){x.fillStyle=cols[i%5];x.fillRect(Math.random()*240,Math.random()*250,14+Math.random()*30,5)}
 x.strokeStyle='#8a8370';x.lineWidth=1;for(let i=0;i<40;i++){const px=Math.random()*256,py=Math.random()*256;x.strokeRect(px,py,18,12)}
 _stk=new THREE.CanvasTexture(c);_stk.wrapS=_stk.wrapT=THREE.RepeatWrapping;_stk.repeat.set(3,4);return _stk}
const SKF={
 stamp(d){const g=MK.stamp();g.scale.setScalar(1.25);g.position.set(0,9,.1);S.add(g);let a=0;const top=()=>B.headG.localToWorld(new V3(0,.6,0)).y;
  addFx(g,dt=>{a+=dt;if(a<.5)g.position.y=9-(9-top())*(a/.5)**2;else if(a<1.3)g.position.y=top()-.02;else g.position.y+=dt*9;if(a<2)return true;S.remove(g);return false});
  return [[[0,()=>{sfx('whoosh');toast('결재 요청이 하늘에서 내려옵니다',true)}],[.5,()=>{sp.vfl+=12;skHit(d,'반려!!!',1);faceDecal(B.F,'stamp',256,250);torsoDecal('stamp',{});burst(headPt(),'star',20,3);ringWave(new V3(0,.05,0),0xe8251a,12,.6);sfx('stamp');toast('초대형 반려 도장 쾅!')}]],2.1]},
 manhole(d){const hole=new THREE.Mesh(new THREE.CircleGeometry(.75,40),basic(0x0d0d0d));hole.rotation.x=-Math.PI/2;hole.position.set(0,.012,0);hole.scale.setScalar(.01);S.add(hole);
  const rim=part(new THREE.TorusGeometry(.75,.06,8,40),0x555555,{ol:.01});rim.rotation.x=Math.PI/2;rim.position.y=.02;rim.scale.setScalar(.01);S.add(rim);
  const cov=part(CY(.7,.7,.06,32),0x5a5a5a,{ol:.012});cov.position.set(0,.04,0);S.add(cov);const ct=new THREE.Mesh(new THREE.CircleGeometry(.6,32),basic(0xffffff,{map:textTex(['하수구'],256,256,'#5a5a5a','#2a2a2a','900 70px '+FONT)}));ct.rotation.x=-Math.PI/2;ct.position.y=.031;cov.add(ct);
  let a=0;const y0=0;addFx(hole,dt=>{a+=dt;const s=Math.min(1,a*3);hole.scale.setScalar(s);rim.scale.setScalar(s);
   if(a>.2&&a<.8){cov.position.x+=dt*4;cov.position.y=.04+Math.sin((a-.2)/.6*Math.PI)*.8;cov.rotation.z+=dt*12}
   if(a>.7&&a<1.3)B.g.position.y=-(a-.7)/.6*3.2;else if(a>=1.3&&a<1.9)B.g.position.y=-3.2;else if(a>=1.9&&a<2.3)B.g.position.y=-3.2+(a-1.9)/.4*5.2;else if(a>=2.3&&a<2.7)B.g.position.y=2-(a-2.3)/.4*2;else if(a>=2.7)B.g.position.y=0;
   if(a>2.4){hole.scale.setScalar(Math.max(.01,1-(a-2.4)*3));rim.scale.copy(hole.scale)}
   if(a<3)return true;B.g.position.y=y0;S.remove(hole);S.remove(rim);S.remove(cov);return false});
  return [[[.2,()=>{sfx('stamp');toast('발밑 조심!',true)}],[.75,()=>{shout('어어어어어~',1.4);sfx('whoosh')}],[1.4,()=>{sfx('thunder');skHit(d*.45,'풍덩!')}],[1.95,()=>{sfx('boom');faceDecal(B.F,'soot',256,256);torsoDecal('soot',{});faceDirty=true;burst(new V3(0,.2,0),'smoke',20,1.2,{g:-1,l:1.2,grow:2})}],[2.7,()=>{skHit(d*.55,'퉤!!',1);sp.vfl+=8;toast('하수구가 뱉어냈다')}]],3.1]},
 paper(d){const items=[],R=1.45,c0=B.g.position.clone();const top=B.headG.getWorldPosition(new V3()).y+B.R0*1.15;let H=0,Ht=0,a=0,burst_=0;
  const mound=part(new THREE.LatheGeometry(Array.from({length:13},(_,i)=>new THREE.Vector2(R*(1-i/12)+.001,Math.pow(1-Math.pow(1-i/12,2),.35))),28),0xffffff,{ol:.02,map:stackTex()});
  mound.position.set(c0.x,0,c0.z+.15);mound.scale.set(.55,.001,.55);S.add(mound);
  const surf=r=>r>=R*sc_?0:H*Math.pow(1-(r/(R*sc_))**2,.35);let sc_=.55;
  const flag=new THREE.Group();at(part(CY(.012,.012,.6,6),0x8a6a4a,{ol:.006}),0,.3,0,flag);const fl=new THREE.Mesh(new THREE.PlaneGeometry(.3,.2),basic(0xffffff,{side:THREE.DoubleSide}));at(fl,.15,.5,0,flag);flag.visible=false;S.add(flag);
  const mk=()=>{const k=Math.random();let m;if(k<.62){m=MK.paper();m.scale.setScalar(1.5);m.userData.sheet=1}
   else if(k<.86){m=part(BX(.34,.44,.09),pick([0xe8251a,0x2f6fd6,0xffb000,0x2f9e5b,0x7a3fb0]),{ol:.012});at(new THREE.Mesh(new THREE.PlaneGeometry(.2,.1),basic(0xffffff)),0,.08,.046,m)}
   else{m=new THREE.Group();const n=3+Math.floor(rnd(0,4));for(let j=0;j<n;j++)at(part(BX(.36,.035,.27),0xffffff,{ol:.006}),rnd(-.02,.02),j*.04,rnd(-.02,.02),m).rotation.y=rnd(-.2,.2)}
   return m};
  const drop=()=>{const m=mk();const ang=rnd(0,Math.PI*2),r=Math.sqrt(Math.random())*R*1.15;const x=c0.x+Math.cos(ang)*r,z=c0.z+.15+Math.sin(ang)*r*.8;
   m.position.set(x+rnd(-.4,.4),rnd(3.4,4.6),z);m.rotation.set(rnd(6),rnd(6),rnd(6));S.add(m);const it={m,r:Math.hypot(x-c0.x,(z-c0.z-.15)),x,z,v:0,land:0,ph:rnd(6),off:rnd(.01,.06)};items.push(it)};
  addFx(mound,dt=>{a+=dt;if(burst_)return false;H=lerp(H,Ht,Math.min(1,dt*6));sc_=.55+.45*Math.min(1,H/top*1.8);mound.scale.set(sc_,Math.max(.001,H),sc_);
   for(const it of items){const m=it.m;if(!it.land){const sh=m.userData.sheet;it.v=sh?Math.max(it.v-9*dt,-3.2):it.v-16*dt;m.position.y+=it.v*dt;
     if(sh){m.position.x+=Math.sin(a*7+it.ph)*dt*1.2;m.rotation.x+=dt*5;m.rotation.z+=dt*3}else{m.rotation.x+=dt*6}
     const g=surf(Math.hypot(m.position.x-c0.x,m.position.z-c0.z-.15));if(m.position.y<=g+it.off){it.land=1;it.r=Math.hypot(m.position.x-c0.x,m.position.z-c0.z-.15);m.rotation.set(sh?-Math.PI/2+rnd(-.5,.5):rnd(-.4,.4),rnd(6),rnd(-.4,.4));if(Math.random()<.3)sfx('paper')}}
    else m.position.y=surf(it.r)+it.off}
   if(flag.visible){const fy=Math.min(H*.9,top-.35),fr=R*sc_*Math.sqrt(Math.max(0,1-Math.pow(fy/H,1/.35)));flag.position.set(c0.x+.25,fy-.05,c0.z+.15+fr*.92);flag.rotation.x=.5;flag.rotation.z=Math.sin(a*14)*.35;fl.rotation.y=Math.sin(a*9)*.4}
   return true});
  const ev=[[0,()=>{toast('서류 산사태 경보!',true);sfx('whoosh');B.expr.mode='scared';faceDirty=true;shout('어? 이게 다 뭐야…',1.2)}]];
  for(let i=0;i<120;i++)ev.push([.15+i*.016,()=>{drop();if(i%6===0)sfx('paper')}]);
  ev.push([.5,()=>{Ht=top*.35}],[.85,()=>{Ht=top*.62;skHit(d*.2,'와르르!',0,1)}],[1.25,()=>{Ht=top*.88;skHit(d*.2,'콰르르!',0,1);shout('살려… 읍읍',1.2)}],
   [1.6,()=>{Ht=top+.18;skHit(d*.2,'파묻힘!!',0,1);sfx('boom');shake=.5;toast('결재 서류에 완전히 파묻혔다…',true)}],
   [2.0,()=>{flag.visible=true;sfx('pop')}],[2.25,()=>{for(let i=0;i<14;i++)drop()}],
   [2.95,()=>{burst_=1;flag.visible=false;S.remove(flag);let k=0;addFx(mound,dt=>{k+=dt;mound.scale.y=Math.max(.001,H*(1-k/.25));if(k<.25)return true;S.remove(mound);return false});
     items.forEach(it=>toDebris(it.m,new V3((it.m.position.x-c0.x)*3+rnd(-1.5,1.5),rnd(3,6),rnd(-1,1.5)),.01,{fl:!!it.m.userData.sheet,lay:'flat',life:2.2}));
     burst(headPt(),'conf',40,4,{l:1.4});skHit(d*.4,'푸하!!',1);shout('서… 서류에 깔려 죽는 줄…',2)}]);
  return [ev,3.8]},
 bolt(d){setDark(.55);return [[[.25,()=>{segBolt();flash(.9);sfx('thunder');skHit(d/3,'콰광!')}],[.65,()=>{segBolt();flash(.9);sfx('thunder');skHit(d/3,'번쩍!')}],[1.05,()=>{segBolt();flash(1);sfx('thunder');skHit(d/3,'천벌!!',1)}],
  [1.3,()=>{faceDecal(B.F,'soot',256,256);torsoDecal('soot',{});faceDirty=true;if(!B.afro){B.afro=new THREE.Group();B.head.add(B.afro);if(B.hairG)B.hairG.visible=false;for(let i=0;i<34;i++){const a=rnd(Math.PI*2),e=rnd(.15,1.3),v=new V3(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e));if(v.z>.35&&v.y<.55)continue;const s=at(part(SP(rnd(.13,.17),10,8),0x222222,{ol:.012}),v.x*.5,v.y*.5+.04,v.z*.5,B.afro);s.raycast=noRay}}
   burst(headPt(),'smoke',16,.8,{g:-1.5,l:1.4,grow:2});toast('통구이 완성! 폭탄 머리 획득')}],[2.1,()=>setDark(0)]],2.5]},
 dark(d){setDark(.96);const ev=[[0,()=>{sfx('zap');toast('정전…?',true)}]];for(let i=0;i<14;i++)ev.push([.35+i*.12,()=>{const r=stage.getBoundingClientRect();pop(pick(['퍽!','빡!','짝!','콩!','깡!','억!','철썩!']),r.width*rnd(.25,.75),r.height*rnd(.2,.7),'pow'+(i%3?' w':' r'));sfx(pick(['slap','knuckle','kick','board','slipper','wrench']));shake=.2;hurt(d/14);hud();zoneDmg(pick(['face','head','body','armL','armR','legL','legR']),d/36);buzz(20)}]);
  ev.push([2.2,()=>{setDark(0);sfx('zap');for(let i=0;i<3;i++)faceDecal(B.F,'bruise',256+rnd(-140,140),200+rnd(-60,120));B.band.visible=true;fv='x';flinch=1;faceDirty=true;toast('불 켜보니 만신창이…');npcs.forEach(n=>n.cheer=2);npcSay(1,'(아무것도 못 봤어요)',1.8)}]);return [ev,2.7]},
 truck(d){const tk=mkTruck();const TS=1.9;tk.scale.setScalar(TS);tk.position.set(9,0,.1);tk.rotation.y=Math.PI;S.add(tk);let a=0,flat=0,fa=0;
  const marks=[];
  addFx(tk,dt=>{a+=dt;tk.position.x=9-a*10.5;const over=Math.abs(tk.position.x)<1.6;tk.position.y=over?Math.abs(Math.sin(a*40))*.12+.06:Math.abs(Math.sin(a*30))*.02;tk.rotation.z=over?Math.sin(a*36)*.05:0;
   if(Math.random()<.5)burst(new V3(tk.position.x+1.6,.2,tk.position.z+rnd(-.8,.8)),'smoke',1,.6,{mat:'dust',g:-.5,l:.6,grow:1.5});
   if(flat===1){fa+=dt;B.g.rotation.x=-Math.PI/2;B.g.position.y=.04;B.g.scale.set(1.18+Math.sin(fa*9)*.02,1.18,.1)}
   if(a<1.9)return true;S.remove(tk);return false});
  return [[[0,()=>{toast('빵빵!! 칼퇴운수 덤프트럭 출발합니다',true);sfx('chair');shake=.3}],[.25,()=>{shout('어? 저거 뭐야?! 오지 마!!',1);B.expr.mode='scared';faceDirty=true}],
   [.72,()=>{flash(1);sfx('boom');sfx('chair');shake=.9;flat=1;skHit(d*.6,'깔렸다!!',1,1);fv='x';
     for(const z of [-.35,.35]){const mk=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.22),basic(0x2a2a2a,{transparent:true,opacity:.55,depthWrite:false}));mk.rotation.x=-Math.PI/2;mk.position.set(0,.06,z);S.add(mk);marks.push(mk)}}],
   [1.25,()=>{const r=stage.getBoundingClientRect();pop('납작☆',r.width*.5,r.height*.5,'pow huge');shout('…납…작…',1.4)}],
   [2.5,()=>{flat=2;let k=0;addFx(null,dt=>{k+=dt;const e=Math.min(1,k/.35);B.g.rotation.x=-Math.PI/2*(1-e);B.g.position.y=Math.sin(e*Math.PI)*.6;const sz=e<1?.1+.9*e:1+Math.sin((k-.35)*22)*.18*Math.max(0,1-(k-.35)*2.5);B.g.scale.set(1+(1-e)*.18,1,sz);if(k<.9)return true;B.g.scale.set(1,1,1);B.g.rotation.x=0;B.g.position.y=0;return false});sfx('pop');skHit(d*.4,'뾰옹!!',1,1);hopV=3;
     marks.forEach(mk=>{let o=.55;addFx(mk,dt=>{o-=dt*.4;mk.material.opacity=Math.max(0,o);if(o>0)return true;S.remove(mk);return false})})}]],3.5]},
 line(d){const ws=[0,1,2,3,4].map(i=>{const w=worker(i);w.scale.setScalar(1.32);const h=hand();h.scale.setScalar(.62);h.rotation.set(0,Math.PI/2,Math.PI);h.position.set(0,-.55,0);w.userData.arm.add(h);return w});const ev=[[0,()=>{toast('자, 한 줄로 서세요~ 한 명씩!',true);npcs.forEach(n=>n.cheer=3)}]];
  const SX=-1.0,SZ=.3;
  ws.forEach((w,i)=>{const x0=-3.4-i*.95;w.position.set(x0,0,SZ);w.rotation.y=Math.PI/2;S.add(w);let a=0;const ta=.35+i*.5,arm=w.userData.arm;addFx(w,dt=>{a+=dt;
   if(a<ta){w.position.x=lerp(x0,SX,Math.min(1,a/ta));w.position.y=Math.abs(Math.sin(a*14))*.05;w.rotation.y=Math.PI/2;arm.rotation.z=Math.sin(a*14)*.2}
   else if(a<ta+.42){const k=(a-ta)/.42;w.position.set(SX,0,SZ);w.rotation.y=lerp(Math.PI/2,-.15,Math.min(1,k*5));
     arm.rotation.z=k<.45?lerp(.2,-.5,k/.45):k<.6?lerp(-.5,2.75,(k-.45)/.15):lerp(2.75,1.2,(k-.6)/.4)}
   else{arm.rotation.z=lerp(arm.rotation.z,0,dt*6);w.rotation.y=Math.PI*.8;w.position.x+=dt*1.6;w.position.z-=dt*3;w.position.y=Math.abs(Math.sin(a*14))*.05}
   if(a<5)return true;S.remove(w);return false});
   ev.push([.35+i*.5+.27,()=>{sfx('slap');slapSide=-slapSide;sp.hvy+=12;skHit(d/5,pick(['짝!','철썩!','짜악!','찰싹!','쫘악!']),i===4,1);faceDecal(B.F,'red',256-90+rnd(-30,30),320);B.expr.blush=Math.min(1,B.expr.blush+.2);burst(B.headG.localToWorld(new V3(-.42,0,.15)),'star',8,1.6);if(i===4){spinT+=Math.PI*6;hopV=3}}])});
  ev.push([.6,()=>shout('어… 왜 줄을 서…?',1.2)],[3.4,()=>shout('다들… 나를 이렇게 생각했어…?',2)]);return [ev,3.9]},
 heli(d){const h=mkHeli();h.position.set(-6,6,-.5);S.add(h);let a=0;const hk=h.userData.hook;
  addFx(h,dt=>{a+=dt;h.userData.rot.rotation.y+=dt*30;if(a<1){h.position.lerpVectors(new V3(-6,6,-.5),new V3(0,4.3,0),ease(a))}else if(a<1.5){h.position.set(0,4.3+Math.sin(a*6)*.05,0)}else if(a<3){h.position.y+=dt*3;h.position.x+=dt*2.5}else if(a<3.6){}else{S.remove(h);return false}
   if(a>=1.2&&a<3.0){B.g.position.copy(hk.getWorldPosition(new V3())).add(new V3(0,-2.7,0));B.g.rotation.z=Math.sin(a*5)*.25;walkPose(B,a*20,.6)}if(Math.floor(a*12)!==Math.floor((a-dt)*12))sfx('tick');return true});
  return [[[0,()=>{toast('인사발령: 지방 지사 근무를 명함',true)}],[1.2,()=>{shout('나, 나는 서울 사람이야!!',1.6);sfx('whoosh')}],[2.2,()=>{const r=stage.getBoundingClientRect();pop('바이바이~',r.width*.5,r.height*.2,'pow w');npcs.forEach(n=>n.cheer=2)}],[3.0,()=>{B.g.rotation.z=0;let b=0;addFx(null,dt=>{b+=dt;B.g.position.set(0,Math.max(0,8-b*b*30),0);if(B.g.position.y>0)return true;return false});toast('…발령 취소됐대요',true)}],[3.55,()=>{B.g.position.set(0,0,0);restPose(B);sp.vfl+=12;skHit(d,'철퍼덕!!',1);ringWave(new V3(0,.05,0),0x2f9e5b,10,.5)}]],3.9]},
 meteor(d){const rock=part(new THREE.DodecahedronGeometry(.65),0x6b4a3a,{ol:.03});const lb=new THREE.Mesh(new THREE.PlaneGeometry(.9,.3),basic(0xffffff,{transparent:true,map:textTex(['월요일'],256,84,null,'#ffd23f','900 64px '+FONT)}));lb.position.z=.7;rock.add(lb);
  const from=new V3(-6,9,-4);rock.position.copy(from);S.add(rock);let a=0;
  addFx(rock,dt=>{a+=dt;const k=Math.min(1,a/1.0);rock.position.lerpVectors(from,headPt(),k*k);rock.rotation.x+=dt*3;lb.lookAt(C.position);if(Math.random()<.9)burst(rock.position,'fire',2,.5,{l:.35,g:-.5});if(k<1)return true;S.remove(rock);return false});
  return [[[0,()=>{toast('월요일이 떨어집니다!',true);sfx('whoosh');shout('안 돼… 월요일은 안 돼!',1)}],[1.0,()=>{flash(1);skHit(d,'쿠콰쾅!!!',1);sp.vpz+=10;hopV=4;twT+=Math.PI*4;burst(headPt(),'fire',30,4,{l:.6});burst(headPt(),'smoke',20,1.2,{g:-1,l:1.4,grow:2});faceDecal(B.F,'soot',256,256);faceDirty=true;
   ringWave(new V3(0,.05,0),0xffd23f,14,.7);for(let i=0;i<8;i++){const m=part(new THREE.DodecahedronGeometry(rnd(.06,.12)),0x6b4a3a,{ol:.008});m.position.copy(headPt());S.add(m);toDebris(m,new V3(rnd(-3,3),rnd(2,4),rnd(-1,2)),.08)}}]],2.5]},
 mom(d){usedMom=true;const m=actor('mom');const from=new V3(-4.5,0,.1),to=new V3(-1.12,0,.32);let sw=-1,st=0,here=false;
  walkIn(m,from,to,.6,()=>{m.g.rotation.y=Math.PI/2;here=true;m.hd[0].scale.setScalar(1.6)});
  addFx(null,dt=>{if(!here)return true;st+=dt;let x,el;
   if(sw<0){x=-2.9+Math.sin(st*8)*.08;el=-.7}else{const k=(st-sw)/.1;if(k<1){x=lerp(-2.9,-1.15,k*k);el=lerp(-.7,-.05,k)}else if(k<1.8){x=-1.15;el=-.05}else{const r=Math.min(1,(k-1.8)/2);x=lerp(-1.15,-2.9,r);el=lerp(-.05,-.7,r)}}
   setArm(m,0,x,.12,el);setArm(m,1,-.35,-.6,-1.7);m.body.rotation.z=sw>=0&&st-sw<.25?-.12:0;
   if(st>2.05){restPose(m);m.hd[0].scale.setScalar(1);m.g.rotation.y=-Math.PI/2;walkIn(m,m.g.position.clone(),new V3(-5,0,.4),.7,()=>S.remove(m.g));return false}return true});
  face(m,{mode:'smug'});
  const swing=()=>{sw=st};
  const hitB=()=>{const p=B.body.localToWorld(new V3(0,.6,-.3));pop('등짝!!',...scr(p),'pow huge');hurt(d/3);skDmg+=d/3;hud();sfx('slap');sfx('boom');flash(.4);shake=.35;sp.bvx+=5;fv='cry';flinch=.6;faceDirty=true;buzz(70);npcs.forEach(n=>n.cheer=2);burst(p,'star',12,2.2)};
  return [[[0,()=>{toast('엄마 등판!!',true);sfx('step')}],[.6,()=>{toast('너 회사에서 그러고 다니니?!',true);twT+=Math.PI/2;shout('어, 엄마…?!',2)}],
   [.85,swing],[.95,hitB],[1.25,swing],[1.35,hitB],[1.65,swing],[1.75,hitB],[2.3,()=>{twT-=Math.PI/2;shout('잘못했어요 어머니…',1.8)}]],3.1]}
};
function skEnd(sk){twT=Math.round(twT/(Math.PI*2))*Math.PI*2;spinT=Math.round(spinT/(Math.PI*2))*Math.PI*2;const r=stage.getBoundingClientRect();pop('도파민 대폭발!!',r.width*.5,r.height*.3,'pow huge');if(!skPrev)pop('총 -'+Math.round(skDmg/HPM*100)+'%',r.width*.5,r.height*.42,'pow dmg');fanfare();sfx('cheer');flash(.6,'#ffe9f5');
 for(let i=0;i<4;i++)setTimeout(()=>burst(new V3(rnd(-1.8,1.8),3.6,rnd(-.5,1)),'conf',40,0,{v:new V3(0,-.4,0),g:1.2,l:2.6,spread:1.6}),i*160)}
function useDop(fid,prev){if(state!=='play'||(!prev&&dop<100)||counter)return;skPrev=!!prev;if(!prev){dop=0;$('#dopB').classList.remove('on')}endCharge(true);
 const r=Math.random(),pool=SK.filter(s=>s.id!==lastSk),rare=pool.filter(s=>s.r==='희귀'),com=pool.filter(s=>s.r==='일반'),leg=pool.filter(s=>s.r==='전설');
 const sk=fid?SK.find(x=>x.id===fid):r<.06&&leg.length?leg[0]:r<.33&&rare.length?pick(rare):pick(com);if(!prev)lastSk=sk.id;
 state='skill';if(!prev)skills++;regen=false;const isNew=!prev&&!dexS.includes(sk.id);if(isNew){dexS.push(sk.id);LS.set('vp-dex',dexS)}
 const c=$('#cut');c.className='on '+(sk.r==='희귀'?'rare':sk.r==='전설'?'legend':'');$('#cutR').textContent=sk.r+(prev?' · 미리보기 (데미지 없음)':isNew?' · NEW 도감 등록':'');$('#cutN').textContent=sk.n;$('#cutI').innerHTML=sk.ic;
 const band=c.querySelector('.band');band.style.animation='none';void band.offsetWidth;band.style.animation='';
 sfx('cut');buzz([40,40,80]);npcs.forEach(n=>n.cheer=3.5);hud();
 skDmg=0;stage.classList.add('skilling');timeline([[1.25,()=>{c.className='';const [ev,dur]=SKF[sk.id](HPM*(sk.r==='전설'?.16:sk.r==='희귀'?.12:.09));timeline(ev,dur,()=>{setDark(0);stage.classList.remove('skilling');skEnd(sk);if(skPrev){skPrev=false;toast(dexS.includes(sk.id)?'미리보기 끝!':'미리보기 끝! 진짜로 터뜨려야 도감에 등록돼요',true)}B.g.visible=true;B.g.position.set(0,0,0);B.g.rotation.z=0;if(state!=='skill')return;if(pendKO||hp<=0){pendKO=false;state='play';ko()}else{state='play';lastHit=t;if(cNext<cMarks.length&&hp/HPM<=cMarks[cNext])queueCounter()}})}]],1.3)}
