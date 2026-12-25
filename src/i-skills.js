
/* ================= dopamine skills ================= */
function headPt(){return B.headG.localToWorld(new V3(0,.45,.2))}
let skDmg=0,skPrev=false;const bgS=(x,y,z)=>B.g.scale.set(x*1.12,y*1.12,z*1.12);
function impact(big){if(opt.low||reduce)return;const e=$('#impact');e.classList.remove('on','big');void e.offsetWidth;e.classList.add('on');if(big)e.classList.add('big')}
function skHit(d,label,big,calm){if(big)snapCand(4,160);const p=headPt();const h0=hp;hurt(d);hud();const dd=skPrev?d:h0-hp;skDmg+=dd;const [x,y]=scr(p);pop(label,x+rnd(-40,40),y+rnd(-20,30),'pow'+(big?' huge':' r'));pop('-'+Math.round(dd/HPM*100)+'%',x+rnd(-90,90),y+rnd(40,90),'pow dmg');shake=Math.min(.9,shake+(big?.55:.32));sfx('boom');buzz(big?[80,30,120]:60);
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
/* ---- helpers for the three crowd skills ---- */
let skPose=null,skCam=null;
function skDom(html,cls,life){const e=document.createElement('div');e.className='skdom '+cls;e.innerHTML=html;stage.appendChild(e);if(life)setTimeout(()=>{e.classList.add('out');setTimeout(()=>e.remove(),450)},life);return e}
function skPlace(el){if(C.aspect>=1)return;const r=stage.getBoundingClientRect(),[,hy]=scr(B.headG.localToWorld(new V3(0,B.R0*1.6,0))),hb=$('#hud').getBoundingClientRect().bottom-r.top,h=el.offsetHeight;
 if(hy-h-10>=hb+4)el.style.top=(hy-h-10)+'px';else{el.style.top=(hb+8)+'px';if(r.width>=560){el.style.margin='0';el.style.left='3%';el.style.right='auto'}else{el.classList.add('sm');el.style.margin='0';el.style.left='auto';el.style.right='3%'}}}
function torsoBox(){const bx=new THREE.Box3(),skip=new Set([...B.sh,B.headG]);B.g.updateMatrixWorld(true);
 const walk=o=>{if(skip.has(o))return;if(o.isMesh&&o.visible){o.geometry.computeBoundingBox();bx.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}o.children.forEach(walk)};walk(B.body);return bx}
function mob(i,s=1.3,lefty){const w=worker(i);if(lefty){w.userData.arm.position.x*=-1;w.children[w.children.length-1].position.x*=-1}const pv=new THREE.Group();pv.add(w);w.scale.setScalar(s);pv.userData={w,arm:w.userData.arm};return pv}
function headband(pv,col,txt){const w=pv.userData.w;const b=part(new THREE.TorusGeometry(.215,.04,8,26),col,{ol:.008});b.rotation.x=Math.PI/2;b.position.set(0,1.42,0);b.scale.set(1,1.06,.9);w.add(b);
 const k=part(BX(.07,.12,.05),col,{ol:.006});k.position.set(0,1.4,-.22);w.add(k);for(const s of [-1,1]){const t=part(BX(.05,.16,.02),col,{ol:.004});t.position.set(s*.05,1.3,-.24);t.rotation.z=s*.5;w.add(t)}
 if(txt){const p=new THREE.Mesh(new THREE.PlaneGeometry(.2,.07),basic(0xffffff,{transparent:true,map:textTex([txt],128,44,null,'#ffffff','900 34px '+FONT)}));p.position.set(0,1.42,.24);w.add(p)}}
function mkTamb(s=1,lite,ring){const g=new THREE.Group();const rim=part(new THREE.TorusGeometry(.22,.05,10,30),0xd9903f,{ol:.012});rim.scale.z=.7;g.add(rim);
 if(!ring){g.add(new THREE.Mesh(new THREE.CircleGeometry(.2,30),basic(0xfff1d6,{side:THREE.DoubleSide})));
 const st=new THREE.Mesh(new THREE.RingGeometry(.12,.15,30),basic(0xe8251a,{side:THREE.DoubleSide}));st.position.z=.002;g.add(st)}
 const nj=lite?3:6;for(let i=0;i<nj;i++){const a=i/nj*Math.PI*2+.26;const j=part(CY(.05,.05,.022,14),0xffd23f,{ol:lite?0:.006});j.rotation.x=Math.PI/2;j.position.set(Math.cos(a)*.24,Math.sin(a)*.24,.035);g.add(j)}
 g.scale.setScalar(s);return g}
let _mbt;function mballTex(){if(_mbt)return _mbt;const c=cvs(256,128),x=c.getContext('2d');for(let i=0;i<32;i++)for(let j=0;j<16;j++){const v=150+Math.random()*105|0;x.fillStyle=Math.random()<.12?pick(['#ff8fd0','#8fd8ff','#fff38f']):`rgb(${v},${v},${v+10})`;x.fillRect(i*8,j*8,7,7)}
 _mbt=new THREE.CanvasTexture(c);return _mbt}
let _trT;function trainTex(){if(_trT)return _trT;const W=1024,H=640,c=cvs(W,H),x=c.getContext('2d');
 x.fillStyle='#dfe5ea';x.fillRect(0,0,W,H);x.fillStyle='#c7cfd6';x.fillRect(0,0,W,70);
 for(let i=0;i<3;i++){x.fillStyle='#fdfdf2';x.fillRect(60+i*330,22,260,22)}
 x.fillStyle='#2b3f63';[[40,120],[560,120]].forEach(([wx,wy])=>{x.fillRect(wx,wy,420,170)});x.fillStyle='rgba(255,255,255,.18)';[[60,135],[580,135]].forEach(([wx,wy])=>{x.beginPath();x.moveTo(wx,wy+140);x.lineTo(wx+90,wy);x.lineTo(wx+140,wy);x.lineTo(wx+50,wy+140);x.fill()});
 x.fillStyle='#ffd23f';x.fillRect(440,96,140,46);x.fillStyle='#1b1b1b';x.font='900 26px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText('출근 노선',510,120);
 x.strokeStyle='#9aa3ab';x.lineWidth=8;x.beginPath();x.moveTo(0,92);x.lineTo(W,92);x.stroke();
 for(let i=0;i<12;i++){const hx=40+i*85;x.strokeStyle='#9aa3ab';x.lineWidth=4;x.beginPath();x.moveTo(hx,92);x.lineTo(hx,140);x.stroke();x.strokeStyle='#f4f4f4';x.lineWidth=7;x.beginPath();x.arc(hx,152,13,0,Math.PI*2);x.stroke()}
 x.fillStyle='#3d7a5a';x.fillRect(0,400,W,90);x.fillStyle='#2f6148';x.fillRect(0,480,W,30);x.fillStyle='#b9c0c7';x.fillRect(0,510,W,130);
 const cols=['#2f6fd6','#ff8fb1','#2f9e5b','#ffb000','#7a3fb0','#555','#e8251a'];
 for(let i=0;i<14;i++){const px=20+i*74+(i%2)*14,py=250+(i%3)*12,cl=cols[i%7];x.fillStyle=cl;x.beginPath();x.ellipse(px,py+150,36,110,0,0,Math.PI*2);x.fill();x.fillStyle='#e9c2a0';x.beginPath();x.arc(px,py+20,26,0,Math.PI*2);x.fill();x.fillStyle='#2a1a10';x.beginPath();x.arc(px,py+12,27,Math.PI,0);x.fill();
  x.fillStyle='rgba(0,0,0,.25)';x.fillRect(px-36,py+150,72,200)}
 x.fillStyle='rgba(20,30,40,.18)';x.fillRect(0,0,W,H);
 _trT=new THREE.CanvasTexture(c);return _trT}
function mkSubway(){const g=new THREE.Group(),SIL=0xb9c2cc,DK=0x3a4256;
 const bd=new THREE.Mesh(new THREE.PlaneGeometry(5.2,3.2),basic(0xffffff,{map:trainTex()}));bd.position.set(0,1.6,-.85);g.add(bd);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(5.2,.9),basic(0x8d959c));fl.rotation.x=-Math.PI/2;fl.position.set(0,.02,-.42);g.add(fl);
 const hdr=part(BX(5.6,.5,.26),DK,{ol:.014});hdr.position.set(0,2.95,0);g.add(hdr);
 const led=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.3),basic(0xffffff,{map:textTex(['회사역 · 출근 방면'],512,60,'#111111','#ffa31a','900 40px '+FONT)}));led.position.set(0,2.95,.135);g.add(led);
 for(const s of [-1,1]){const col=part(BX(.14,2.7,.24),SIL,{ol:.012});col.position.set(s*1.12,1.35,0);g.add(col);
  const fx_=new THREE.Group();at(fx_,s*1.95,0,.02,g);at(part(BX(1.6,.08,.08),SIL,{ol:.01}),0,2.62,0,fx_);at(part(BX(1.6,.3,.08),DK,{ol:.01}),0,.15,0,fx_);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.3),basic(0xbfe6ff,{transparent:true,opacity:.32,depthWrite:false}));gl.position.set(0,1.45,0);fx_.add(gl);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(.9,.22),basic(0xffffff,{transparent:true,map:textTex(['기대지 마세요'],256,64,'#e8251a','#ffffff','900 34px '+FONT)}));sg.position.set(0,1.25,.045);fx_.add(sg)}
 const leaves=[-1,1].map(s=>{const l=new THREE.Group();const fr=new THREE.Group();l.add(fr);
  at(part(BX(1.08,.1,.07),SIL,{ol:.01}),s*.54,2.55,0,fr);at(part(BX(1.08,.1,.07),SIL,{ol:.01}),s*.54,.12,0,fr);at(part(BX(.08,2.5,.07),SIL,{ol:.01}),s*1.04,1.33,0,fr);at(part(BX(.07,2.5,.08),0x22262c,{ol:.008}),s*.035,1.33,0,fr);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(.98,2.35),basic(0xbfe6ff,{transparent:true,opacity:.26,depthWrite:false}));gl.position.set(s*.54,1.33,0);l.add(gl);
  const st=new THREE.Mesh(new THREE.PlaneGeometry(.62,.2),basic(0xffffff,{transparent:true,map:textTex(['출입문'],192,64,'#2f6fd6','#ffffff','900 36px '+FONT)}));st.position.set(s*.54,1.0,.04);l.add(st);
  const ar=new THREE.Mesh(new THREE.PlaneGeometry(.3,.2),basic(0xffffff,{transparent:true,map:textTex([s<0?'◀':'▶'],96,64,null,'#ffd23f','900 52px '+FONT)}));ar.position.set(s*.54,1.25,.04);l.add(ar);
  l.position.z=.1;g.add(l);return l});
 const yl=new THREE.Mesh(new THREE.PlaneGeometry(5.4,.16),basic(0xffd23f));yl.rotation.x=-Math.PI/2;yl.position.set(0,.015,.62);g.add(yl);
 for(let i=0;i<14;i++){const d=new THREE.Mesh(new THREE.CircleGeometry(.025,8),basic(0xc9a400));d.rotation.x=-Math.PI/2;d.position.set(-2.6+i*.4,.017,.62);g.add(d)}
 g.userData.leaves=leaves;g.traverse(o=>{if(o.isMesh)o.raycast=noRay});return g}
function mkMic(){const g=new THREE.Group();at(part(CY(.03,.022,.24,12),0x222222,{ol:.008}),0,0,0,g);at(part(SP(.06,14,10),0xc9cdd2,{ol:.008}),0,.15,0,g);at(part(CY(.032,.032,.03,12),0xe8251a,{ol:0}),0,.09,0,g);return g}
/* ---- shared aftermath props ---- */
function afro(){if(B.afro)return;B.afro=new THREE.Group();B.head.add(B.afro);if(B.hairG)B.hairG.visible=false;for(let i=0;i<34;i++){const a=rnd(Math.PI*2),e=rnd(.15,1.3),v=new V3(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e));if(v.z>.35&&v.y<.55)continue;const s=at(part(SP(rnd(.13,.17),10,8),0x222222,{ol:.012}),v.x*.5,v.y*.5+.04,v.z*.5,B.afro);s.raycast=noRay}}
let _soulT;function soulTex(){if(_soulT)return _soulT;const c=cvs(256,320),x=c.getContext('2d');x.fillStyle='rgba(255,255,255,.95)';x.strokeStyle='#9fb4c8';x.lineWidth=6;
 x.beginPath();x.moveTo(40,170);x.bezierCurveTo(40,40,216,40,216,170);x.lineTo(216,250);for(let i=0;i<4;i++){const x0=216-i*44;x.quadraticCurveTo(x0-11,290,x0-22,250);x.quadraticCurveTo(x0-33,215,x0-44,250)}x.closePath();x.fill();x.stroke();
 x.fillStyle='#1b1b1b';x.lineWidth=7;x.strokeStyle='#1b1b1b';[[95,150],[160,150]].forEach(([ex,ey])=>{x.beginPath();x.moveTo(ex-14,ey-8);x.lineTo(ex+14,ey+8);x.moveTo(ex+14,ey-8);x.lineTo(ex-14,ey+8);x.stroke()});
 x.beginPath();x.ellipse(128,200,16,20,0,0,Math.PI*2);x.fill();x.fillStyle='#ffb3c7';x.beginPath();x.ellipse(72,185,14,8,0,0,Math.PI*2);x.ellipse(184,185,14,8,0,0,Math.PI*2);x.fill();
 _soulT=new THREE.CanvasTexture(c);return _soulT}
function soulOut(from,dur=1.3){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.38),basic(0xffffff,{map:soulTex(),transparent:true,opacity:0,depthWrite:false}));m.position.copy(from);S.add(m);let a=0;
 addFx(m,dt=>{a+=dt;const k=a/dur;m.position.y=from.y+k*1.5;m.position.x=from.x+Math.sin(a*5)*.12;m.material.opacity=k<.15?k/.15*.92:k>.8?(1-k)/.2*.92:.92;m.lookAt(C.position);m.rotation.z=Math.sin(a*4)*.15;if(a<dur)return true;S.remove(m);return false});return m}
const L_=(u,dn)=>isDn()?dn:u;
function rainCloud(dur){const g=new THREE.Group();for(let i=0;i<6;i++)at(part(SP(rnd(.16,.24),12,10),0x6b7480,{ol:.01}),(i-2.5)*.17,rnd(-.04,.06),rnd(-.06,.06),g);
 const drops=[];for(let i=0;i<9;i++){const d=new THREE.Mesh(CY(.012,.012,.12,5),basic(0x6fb6ff));d.position.set(rnd(-.4,.4),-rnd(0,.5),rnd(-.05,.05));g.add(d);drops.push(d)}
 S.add(g);let a=0;addFx(g,dt=>{a+=dt;const hp=B.headG.localToWorld(new V3(0,B.R0*1.9,0));g.position.copy(hp);g.scale.setScalar(Math.min(1,a*4));drops.forEach(d=>{d.position.y-=dt*2.4;if(d.position.y<-.75)d.position.y=-.05});if(a<dur)return true;S.remove(g);return false});return g}
function eyesInDark(n,life){const r=stage.getBoundingClientRect();const out=[];for(let i=0;i<n;i++){const e=skDom('<i></i><i></i>','skeyes',life);e.style.left=(rnd(.06,.82)*r.width)+'px';e.style.top=(rnd(.28,.62)*r.height)+'px';e.style.animationDelay=rnd(0,.5)+'s';out.push(e)}return out}
/* ---- hell trip helpers ---- */
let _hellT;function hellTex(){if(_hellT)return _hellT;const c=cvs(512,512),x=c.getContext('2d');const g=x.createRadialGradient(256,256,10,256,256,256);
 g.addColorStop(0,'#fff0a0');g.addColorStop(.25,'#ffb03a');g.addColorStop(.55,'#ff3a1a');g.addColorStop(.8,'#7a0b10');g.addColorStop(.96,'#1a0206');g.addColorStop(1,'rgba(10,0,4,0)');x.fillStyle=g;x.fillRect(0,0,512,512);
 x.strokeStyle='#2a0308';x.lineWidth=9;x.lineCap='round';for(let i=0;i<9;i++){const a=i/9*Math.PI*2+rnd(-.2,.2);let r=rnd(90,140);x.beginPath();x.moveTo(256+Math.cos(a)*r,256+Math.sin(a)*r);for(let k=0;k<4;k++){r+=rnd(25,40);const b=a+rnd(-.18,.18);x.lineTo(256+Math.cos(b)*r,256+Math.sin(b)*r)}x.stroke()}
 _hellT=new THREE.CanvasTexture(c);return _hellT}
function mkHellHand(){const g=new THREE.Group(),SK=0x8a2238,TIP=0xffd23f;
 at(part(capsule(.075,.95),SK,{ol:.014}),0,-.5,0,g);const h=part(SP(.12,14,10),SK,{ol:.012});h.scale.set(1,1.1,.75);at(h,0,.04,0,g);
 for(let i=0;i<4;i++){const f=new THREE.Group();at(f,(i-1.5)*.06,.12,0,g);f.rotation.z=(i-1.5)*-.28;at(part(capsule(.026,.13),SK,{ol:.008}),0,.08,0,f);at(part(CY(0,.026,.06,6),TIP,{ol:.006}),0,.19,0,f);g.userData['f'+i]=f}
 const th=new THREE.Group();at(th,.1,.02,.03,g);th.rotation.z=-1;at(part(capsule(.028,.1),SK,{ol:.008}),0,.07,0,th);g.userData.th=th;return g}
function mkDevil(){const g=new THREE.Group();const hd=part(SP(.3,22,16),0xd8262e,{ol:.016});g.add(hd);
 for(const s of [-1,1]){const hn=part(CY(0,.07,.24,10),0xfff1d6,{ol:.01});hn.position.set(s*.17,.3,0);hn.rotation.z=-s*.35;g.add(hn);
  const e=part(SP(.075,12,10),0xffffff,{ol:.008});e.position.set(s*.11,.05,.26);g.add(e);const pu=part(SP(.035,8,6),0x1b1b1b);pu.position.set(s*.11,.03,.33);g.add(pu);
  const br=part(BX(.12,.025,.02),0x1b1b1b);br.position.set(s*.11,.16,.28);br.rotation.z=-s*.4;g.add(br)}
 const m=part(SP(.07,10,8),0x3a0a10);m.scale.set(1.5,.75,.4);m.position.set(0,-.12,.27);g.add(m);
 const tears=[];for(const s of [-1,1]){const t=part(SP(.045,8,6),0x6fb6ff);t.scale.set(1,1.4,1);t.position.set(s*.13,-.02,.28);g.add(t);tears.push(t)}g.userData.tears=tears;return g}
function skAt(el,p,dy=0){const r=stage.getBoundingClientRect(),[x,y]=scr(p),w=el.offsetWidth;el.style.left=clamp(x-w/2,6,r.width-w-6)+'px';el.style.top=Math.max(8,y+dy-el.offsetHeight)+'px'}
/* ---- elevator ---- */
function mkElev(){const g=new THREE.Group(),SIL=0xc3cbd3,DK=0x59626e,WALL=0x9aa3ab;
 for(const s of [-1,1]){at(part(BX(1.0,2.95,.12),WALL,{ol:.012}),s*1.5,1.47,.02,g);at(part(BX(.2,2.6,.2),SIL,{ol:.012}),s*.92,1.3,.06,g)}
 at(part(BX(2.05,.42,.22),DK,{ol:.014}),0,2.78,.06,g);
 const c=cvs(512,96),cx=c.getContext('2d'),tx=new THREE.CanvasTexture(c);
 const setDisp=(txt,col)=>{cx.fillStyle='#0d0f14';cx.fillRect(0,0,512,96);cx.fillStyle=col||'#ffb43a';cx.font='900 56px '+FONT;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(txt,256,52);tx.needsUpdate=true};setDisp('▼ 칼퇴 전용');
 const dp=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.28),basic(0xffffff,{map:tx}));dp.position.set(0,2.78,.175);g.add(dp);
 const cab=new THREE.Group();at(cab,0,0,-.7,g);at(new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.6),basic(0xf2e3c2)),0,1.3,-.1,cab);
 for(const s of [-1,1]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(.75,2.6),basic(0xe3d2ae));sw.position.set(s*.82,1.3,.27);sw.rotation.y=-s*Math.PI/2;cab.add(sw)}
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.8),basic(0x8a7a66));fl.rotation.x=-Math.PI/2;fl.position.set(0,.01,.28);cab.add(fl);at(new THREE.Mesh(new THREE.PlaneGeometry(1.2,.08),basic(0xffffff)),0,2.5,-.09,cab);
 at(new THREE.Mesh(new THREE.PlaneGeometry(1.5,.05),basic(0xc9a86a)),0,.95,-.09,cab);
 const L=[-1,1].map(s=>{const l=new THREE.Group();at(l,s*.41,0,0,g);at(part(BX(.82,2.5,.05),SIL,{ol:.012}),0,1.25,0,l);at(new THREE.Mesh(new THREE.PlaneGeometry(.5,1.7),basic(0xd9e0e6)),0,1.3,.027,l);l.userData.s=s;return l});
 const pn=new THREE.Group();at(pn,1.22,1.25,.1,g);at(part(BX(.16,.34,.04),DK,{ol:.008}),0,0,0,pn);const btn=[];for(const y of [.07,-.07]){const b=new THREE.Mesh(SP(.04,10,8),basic(0xffe9a8));b.position.set(0,y,.03);b.scale.z=.4;pn.add(b);btn.push(b)}
 g.userData={L,setDisp,cab,btn};return g}
/* ---- advertiser-only skill helpers ---- */
let usedEnl=false,enlDone=false;
function skSay(html,p,life,cls,tg){const e=skDom(html,'skhell '+(cls||'say')+(tg?' tlb':''),life);skAt(e,p,-6);if(tg)tailAt(e,tg);return e}
function flyDom(el,a,b,dur,arc,done){let k=0;const P=v=>typeof v==='function'?v():v;addFx(null,dt=>{k+=dt/dur;const q=Math.min(1,k),[ax,ay]=P(a),[bx,by]=P(b),x=lerp(ax,bx,q),y=lerp(ay,by,q)-Math.sin(q*Math.PI)*arc;el.style.transform=`translate(${(x-el.offsetWidth/2).toFixed(1)}px,${(y-el.offsetHeight/2).toFixed(1)}px)`;if(q<1)return true;if(done)done();return false})}
let _logoT;function logoTex(){if(_logoT)return _logoT;const c=cvs(256,256),x=c.getContext('2d');x.fillStyle='#ffd23f';x.beginPath();x.arc(128,128,122,0,7);x.fill();x.lineWidth=10;x.strokeStyle='#1b1b1b';x.stroke();x.fillStyle='#e8251a';x.font='900 74px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText('LOGO',128,122);x.fillStyle='#1b1b1b';x.font='800 24px '+FONT;x.fillText('더 크게',128,184);_logoT=ctex(c);return _logoT}
function mkMirror(){const g=new THREE.Group(),c=cvs(256,384),x=c.getContext('2d'),gr=x.createLinearGradient(0,0,256,384);gr.addColorStop(0,'#f2faff');gr.addColorStop(.5,'#a8d6f2');gr.addColorStop(1,'#d8eefc');x.fillStyle=gr;x.fillRect(0,0,256,384);
 x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.moveTo(60,0);x.lineTo(120,0);x.lineTo(0,170);x.lineTo(0,85);x.fill();x.beginPath();x.moveTo(160,0);x.lineTo(182,0);x.lineTo(0,260);x.lineTo(0,228);x.fill();
 const gl=new THREE.Mesh(new THREE.CircleGeometry(.5,40),basic(0xffffff,{map:ctex(c)}));gl.scale.set(1,1.45,1);g.add(gl);
 const fr=part(new THREE.TorusGeometry(.5,.065,8,48),0xd4a017,{ol:.012});fr.scale.set(1.02,1.47,1);g.add(fr);
 const top=part(SP(.09,12,10),0xffd23f,{ol:.008});top.position.y=.8;g.add(top);
 const glow=new THREE.Mesh(new THREE.CircleGeometry(.62,40),basic(0xffffff,{transparent:true,opacity:0,depthWrite:false}));glow.scale.set(1,1.4,1);glow.position.z=.01;g.add(glow);g.userData.glow=glow;return g}
function mkRobe(R0,ny,col,rTop,rBot,ol){const pts=[];for(let k=0;k<=10;k++){const f=k/10;pts.push(new V2(rTop+(rBot-rTop)*Math.pow(f,1.6),ny-ny*f+.01))}pts.reverse();return part(new THREE.LatheGeometry(pts,32),col,{ol:ol||.014})}
function mkSage(){const r=buildChar({g:'m',body:'m',gl:'none',hair:'bald',hc:'#f4f4f4',o:{out:'shirt',top:'#f7f3e8',pa:'#f7f3e8'}});const g=new THREE.Group();g.add(r.g);r.g.scale.setScalar(.82);face(r,{mode:'happy'});
 r.g.updateMatrixWorld(true);const R0=r.R0,hp=r.g.worldToLocal(r.headG.getWorldPosition(new V3())),ny=hp.y-R0*.85,W=0xf7f3e8;
 const robe=mkRobe(R0,ny,W,R0*.75,R0*1.3);robe.scale.z=.8;r.g.add(robe);
 const belt=part(new THREE.TorusGeometry(R0*1.0,R0*.07,6,28),0x8a5a3a,{ol:.006});belt.rotation.x=Math.PI/2;belt.position.y=ny*.62;belt.scale.set(.92,.75,1);r.g.add(belt);
 r.armM.forEach(m=>m.material.color.setHex(W));(r.cuff||[]).forEach(c=>c.visible=false);setArm(r,0,-.12,-.22,-.35,0);setArm(r,1,-.55,.32,-.75,0);r.g.updateMatrixWorld(true);const hpR=r.g.worldToLocal(r.hd[1].getWorldPosition(new V3()));
 const hd=r.head;
 const back=part(new THREE.SphereGeometry(R0*1.06,20,14,Math.PI,Math.PI),0xf4f4f4,{ol:.01});back.position.set(0,R0*.02,-R0*.06);hd.add(back);
 const fall=part(CY(R0*.82,R0*.62,R0*1.7,16),0xf4f4f4,{ol:.01});fall.position.set(0,-R0*.95,-R0*.5);hd.add(fall);
 const bun=part(SP(R0*.3,12,10),0xf4f4f4,{ol:.008});bun.position.set(0,R0*1.02,-R0*.1);hd.add(bun);
 const bd=part(CY(R0*.55,R0*.04,R0*1.7,14),0xffffff,{ol:.01});bd.position.set(0,-R0*1.35,R0*.62);bd.rotation.x=-.12;hd.add(bd);
 for(const sd of [-1,1]){const mu=part(capsule(R0*.07,R0*.42),0xffffff,{ol:.006});mu.position.set(sd*R0*.22,-R0*.34,R0*.92);mu.rotation.z=sd*1.2;hd.add(mu);
  const br=part(capsule(R0*.07,R0*.34),0xffffff,{ol:.006});br.position.set(sd*R0*.34,R0*.34,R0*.86);br.rotation.z=sd*1.9;hd.add(br)}
 const st=new THREE.Group();st.position.set(hpR.x,0,hpR.z);r.g.add(st);at(part(CY(R0*.07,R0*.09,ny+R0*1.8,8),0x7a4a26,{ol:.008}),0,(ny+R0*1.8)/2,0,st);
 const knot=part(new THREE.TorusGeometry(R0*.2,R0*.08,8,14),0x7a4a26,{ol:.008});knot.position.y=ny+R0*1.85;st.add(knot);
 const gd=new THREE.Group();gd.position.set(R0*.18,ny+R0*1.3,0);st.add(gd);at(part(SP(R0*.2,12,10),0xd98b3a,{ol:.006}),0,0,0,gd);at(part(SP(R0*.13,12,10),0xd98b3a,{ol:.006}),0,R0*.27,0,gd);
 for(let i=0;i<7;i++){const c=part(SP(rnd(.2,.3),12,10),0xffffff,{ol:.012});c.position.set((i-3)*.2,-.05+rnd(-.05,.05),rnd(-.15,.15));c.scale.y=.6;g.add(c)}
 const halo=new THREE.Group();g.updateMatrixWorld(true);const hw=r.headG.getWorldPosition(new V3());halo.position.set(hw.x,hw.y,hw.z-.34);g.add(halo);
 const glow=new THREE.Mesh(new THREE.CircleGeometry(.48,32),basic(0xfff3b0,{transparent:true,opacity:.55,depthWrite:false}));halo.add(glow);at(part(new THREE.TorusGeometry(.48,.018,8,40),0xffd23f,{ol:0}),0,0,.01,halo);
 g.userData.halo=halo;g.userData.rig=r;return g}
let _mtT;function mtTex(){if(_mtT)return _mtT;const c=cvs(1024,512),x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#f4f1e6');gr.addColorStop(1,'#d9e3d6');x.fillStyle=gr;x.fillRect(0,0,1024,512);
 x.fillStyle='rgba(255,236,190,.8)';x.beginPath();x.arc(780,110,46,0,7);x.fill();
 const layer=(base,amp,col,seed)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,512);let y=base;for(let px=0;px<=1024;px+=16){y=base-Math.abs(Math.sin(px*.006+seed)*amp)-Math.abs(Math.sin(px*.017+seed*2))*amp*.45;x.lineTo(px,y)}x.lineTo(1024,512);x.fill()};
 layer(300,170,'#b7c4b8',1);x.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<5;i++){x.beginPath();x.ellipse(rnd(0,1024),rnd(250,320),rnd(160,260),18,0,0,7);x.fill()}
 layer(380,150,'#8fa293',3.2);x.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<5;i++){x.beginPath();x.ellipse(rnd(0,1024),rnd(340,400),rnd(160,260),16,0,0,7);x.fill()}
 x.fillStyle='rgba(255,255,255,.85)';x.fillRect(210,250,10,150);
 layer(470,110,'#5d7564',5.1);
 for(let i=0;i<12;i++){const tx=rnd(0,1024),ty=rnd(430,500),h=rnd(40,80);x.fillStyle='#3b5244';for(let k=0;k<3;k++){x.beginPath();x.moveTo(tx,ty-h+k*h*.28);x.lineTo(tx-h*.32,ty-h*.45+k*h*.28);x.lineTo(tx+h*.32,ty-h*.45+k*h*.28);x.fill()}}
 _mtT=ctex(c);return _mtT}
function mkMountBg(){const g=new THREE.Group();const bg=new THREE.Mesh(new THREE.PlaneGeometry(11,5.5),basic(0xffffff,{map:mtTex(),transparent:true,opacity:0,depthWrite:false}));bg.position.set(0,2.4,-1.15);g.add(bg);
 const gd=new THREE.Mesh(new THREE.CircleGeometry(4.2,40),basic(0x8a9a7a,{transparent:true,opacity:0}));gd.rotation.x=-Math.PI/2;gd.position.set(0,.013,.4);g.add(gd);
 const rock=part(SP(.75,16,10),0x8d918a,{ol:.012});rock.scale.set(1,.22,.8);rock.position.set(0,0,.05);rock.visible=false;g.add(rock);g.userData={bg,gd,rock};return g}

function hairFly(){const c=new THREE.Color(B.ch.hc||'#2a2018').getHex(),p0=B.headG.localToWorld(new V3(0,B.R0*.8,0));for(let i=0;i<14;i++){const m=new THREE.Mesh(capsule(B.R0*.06,B.R0*.22),toon(c));m.position.copy(p0).add(new V3(rnd(-.15,.15),rnd(-.05,.08),rnd(-.1,.1)));m.rotation.set(rnd(0,6),rnd(0,6),rnd(0,6));S.add(m);const v=new V3(rnd(-1.6,1.6),rnd(2.2,3.6),rnd(-.3,.9)),w=rnd(-12,12);let a=0;addFx(m,dt=>{a+=dt;v.y-=dt*6;m.position.addScaledVector(v,dt);m.rotation.z+=w*dt;m.rotation.x+=w*.6*dt;if(a<1.3)return true;S.remove(m);return false})}burst(p0,'smoke',10,1,{g:-1,l:.9,grow:2})}
function mkBeads(R0){const g=new THREE.Group();for(let i=0;i<18;i++){const an=i/18*Math.PI*2;const b=part(SP(R0*.07,8,6),i===0?0xd4a017:0x6b3a1c,{ol:0});b.position.set(Math.cos(an)*R0*.62,-R0*1.02,Math.sin(an)*R0*.62*B.zs);g.add(b)}return g}
function sunGlasses(){const r=buildChar(Object.assign({},B.ch,{gl:'sun'}));const gg=r.glasses;if(!gg)return null;B.head.add(gg);return gg}
const SKF={
 stamp(d){const g=MK.stamp();g.scale.setScalar(1.25);g.position.set(0,9,.1);S.add(g);let a=0;const top=()=>B.headG.localToWorld(new V3(0,.6,0)).y;
  addFx(g,dt=>{a+=dt;if(a<.5)g.position.y=9-(9-top())*(a/.5)**2;else if(a<1.3)g.position.y=top()-.02;else g.position.y+=dt*9;if(a<2)return true;S.remove(g);return false});
  return [[[0,()=>{sfx('whoosh');toast('결재 요청이 하늘에서 내려옵니다',true)}],[.5,()=>{sp.vfl+=12;skHit(d,'반려!!!',1);faceDecal(B.F,'stamp',256,250);torsoDecal('stamp',{});burst(headPt(),'star',20,3);ringWave(new V3(0,.05,0),0xffd23f,12,.6);sfx('stamp');toast('초대형 반려 도장 쾅!')}]],2.1]},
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
  [1.3,()=>{faceDecal(B.F,'soot',256,256);torsoDecal('soot',{});faceDirty=true;afro();
   burst(headPt(),'smoke',16,.8,{g:-1.5,l:1.4,grow:2});toast('통구이 완성! 폭탄 머리 획득')}],[2.1,()=>setDark(0)]],2.5]},
 dark(d){setDark(.96);let fall=0,fa=0;const ev=[[0,()=>{sfx('zap');toast('정전…?',true)}],[.25,()=>{eyesInDark(5,1900);shout(L_('뭐, 뭐야?! 불 켜!!','뭐, 뭐예요?! 불 켜주세요!!'),1.2)}]];
  for(let i=0;i<12;i++)ev.push([.45+i*.13,()=>{const r=stage.getBoundingClientRect();pop(pick(['꽥!','으악!','뽀잉!','삐용!','어이쿠!','아야야!','끼약!','어머!']),r.width*rnd(.2,.8),r.height*rnd(.2,.68),'pow'+(i%3?' w':' r'));sfx(pick(['slap','knuckle','kick','board','slipper','wrench']));shake=.22;{const h0=hp,x=d*.55/12;hurt(x);skDmg+=skPrev?x:h0-hp}hud();zoneDmg(pick(['face','head','body','armL','armR','legL','legR']),d/36);buzz(20)}]);
  addFx(null,dt=>{if(!fall)return state==='skill';fa+=dt;const k=Math.min(1,fa/.35);B.g.rotation.x=-1.42*(k*k);if(fa>.35&&fa<.5)B.g.position.y=Math.sin((fa-.35)/.15*Math.PI)*.12;if(fall===2){B.g.rotation.x=lerp(B.g.rotation.x,0,Math.min(1,dt*10));return false}return state==='skill'});
  skPose=()=>{if(fall===1){for(let i=0;i<2;i++)setArm(B,i,-.2,(i?1:-1)*1.2,-.1);B.legG.forEach((g,i)=>{g.rotation.x=Math.sin(t*25+i)*.12})}};
  ev.push([2.05,()=>{sfx('zap');flash(.9);setDark(0);for(let i=0;i<4;i++)faceDecal(B.F,'bruise',256+rnd(-140,140),200+rnd(-60,120));B.band.visible=true;fv='x';flinch=3;faceDirty=true;
    burst(headPt(),'smoke',14,1,{g:-1.2,l:1.2,grow:2});burst(headPt(),'star',16,2.4);const r=stage.getBoundingClientRect();pop('짠!',r.width*.5,r.height*.3,'pow huge')}],
   [2.35,()=>{toast('불 켜보니… 만신창이',true);spinT+=Math.PI*4;shout(L_('어… 어질어질…','어… 어질어질해요…'),1)}],
   [2.9,()=>{fall=1;sfx('stamp');shake=.6;skHit(d*.45,'털썩!!',1,1);ringWave(new V3(0,.05,-.6),0xffd23f,10,.5);burst(new V3(0,.2,-.8),'smoke',16,1.2,{g:-.6,l:1,grow:2})}],
   [3.3,()=>{soulOut(B.headG.getWorldPosition(new V3()).add(new V3(0,.3,.3)),1.5);sfx('whoosh');npcSay(1,'(아무것도 못 봤어요)',1.8)}],
   [3.6,()=>{const r=stage.getBoundingClientRect();pop('영혼 가출…',r.width*.5,r.height*.25,'pow w')}],
   [4.6,()=>{fall=2;sfx('pop');hopV=2.5}],[4.75,()=>{skPose=null}]);
  return [ev,5.0]},
 truck(d){const tk=mkTruck();const TS=1.9;tk.scale.setScalar(TS);tk.position.set(9,0,.1);tk.rotation.y=Math.PI;S.add(tk);let a=0,flat=0,fa=0;
  const marks=[];
  addFx(tk,dt=>{a+=dt;tk.position.x=9-a*10.5;const over=Math.abs(tk.position.x)<1.6;tk.position.y=over?Math.abs(Math.sin(a*40))*.12+.06:Math.abs(Math.sin(a*30))*.02;tk.rotation.z=over?Math.sin(a*36)*.05:0;
   if(Math.random()<.5)burst(new V3(tk.position.x+1.6,.2,tk.position.z+rnd(-.8,.8)),'smoke',1,.6,{mat:'dust',g:-.5,l:.6,grow:1.5});
   if(flat===1){fa+=dt;B.g.rotation.x=-Math.PI/2;B.g.position.y=.04;bgS(1.18+Math.sin(fa*9)*.02,1.18,.1)}
   if(a<1.9)return true;S.remove(tk);return false});
  return [[[0,()=>{toast('빵빵!! 칼퇴운수 덤프트럭 출발합니다',true);sfx('chair');shake=.3}],[.25,()=>{shout('어? 저거 뭐야?! 오지 마!!',1);B.expr.mode='scared';faceDirty=true}],
   [.72,()=>{flash(1);sfx('boom');sfx('chair');shake=.9;flat=1;skHit(d*.6,'깔렸다!!',1,1);fv='x';
     for(const z of [-.35,.35]){const mk=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.22),basic(0x2a2a2a,{transparent:true,opacity:.55,depthWrite:false}));mk.rotation.x=-Math.PI/2;mk.position.set(0,.06,z);S.add(mk);marks.push(mk)}}],
   [1.25,()=>{const r=stage.getBoundingClientRect();pop('납작☆',r.width*.5,r.height*.5,'pow huge');shout('…납…작…',1.4)}],
   [2.5,()=>{flat=2;let k=0;addFx(null,dt=>{k+=dt;const e=Math.min(1,k/.35);B.g.rotation.x=-Math.PI/2*(1-e);B.g.position.y=Math.sin(e*Math.PI)*.6;const sz=e<1?.1+.9*e:1+Math.sin((k-.35)*22)*.18*Math.max(0,1-(k-.35)*2.5);bgS(1+(1-e)*.18,1,sz);if(k<.9)return true;bgS(1,1,1);B.g.rotation.x=0;B.g.position.y=0;return false});sfx('pop');skHit(d*.4,'뾰옹!!',1,1);hopV=3;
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
 heli(d){skCam=()=>{const k=clamp((1.3-C.aspect)/.8,0,1);return {p:new V3(0,.7*k,1.8*k),l:new V3(0,.9*k,0)}};const h=mkHeli();h.position.set(-6,6,-.5);S.add(h);let a=0;const hk=h.userData.hook;
  addFx(h,dt=>{a+=dt;h.userData.rot.rotation.y+=dt*30;if(a<1){h.position.lerpVectors(new V3(-6,6,-.5),new V3(0,4.3,0),ease(a))}else if(a<1.5){h.position.set(0,4.3+Math.sin(a*6)*.05,0)}else if(a<3){h.position.y+=dt*3;h.position.x+=dt*2.5}else if(a<3.6){}else{S.remove(h);return false}
   if(a>=1.2&&a<3.0){B.g.position.copy(hk.getWorldPosition(new V3())).add(new V3(0,-2.7,0));B.g.rotation.z=Math.sin(a*5)*.25;walkPose(B,a*20,.6)}if(Math.floor(a*12)!==Math.floor((a-dt)*12))sfx('tick');return true});
  return [[[0,()=>{toast('인사발령: 지방 지사 근무를 명함',true)}],[1.2,()=>{shout('나, 나는 서울 사람이야!!',1.6);sfx('whoosh')}],[2.2,()=>{const r=stage.getBoundingClientRect();pop('바이바이~',r.width*.5,r.height*.2,'pow w');npcs.forEach(n=>n.cheer=2)}],[3.0,()=>{B.g.rotation.z=0;let b=0;addFx(null,dt=>{b+=dt;B.g.position.set(0,Math.max(0,8-b*b*30),0);if(B.g.position.y>0)return true;return false});toast('…발령 취소됐대요',true)}],[3.55,()=>{B.g.position.set(0,0,0);restPose(B);sp.vfl+=12;skHit(d,'철퍼덕!!',1);ringWave(new V3(0,.05,0),0x2f9e5b,10,.5)}]],3.9]},
 meteor(d){setDark(.25);const rock=new THREE.Group();const core=part(new THREE.DodecahedronGeometry(.85),0x6b4a3a,{ol:.035});rock.add(core);
  for(let i=0;i<6;i++){const c=part(new THREE.DodecahedronGeometry(rnd(.18,.3)),0x5a3c2e,{ol:.012});c.position.setFromSphericalCoords(.72,rnd(.3,2.8),rnd(6));rock.add(c)}
  const glow=new THREE.Mesh(SP(1.25,18,14),basic(0xff7a1a,{transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));rock.add(glow);
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.4),basic(0xffffff,{transparent:true,map:textTex(['월요일'],256,84,null,'#ffd23f','900 64px '+FONT)}));lb.position.z=.95;rock.add(lb);
  const from=new V3(-3.4,5.6,-1.4);rock.position.copy(from);rock.scale.setScalar(.75);S.add(rock);let a=0;
  const tgt=new THREE.Mesh(new THREE.RingGeometry(.9,1.05,40),basic(0xff2a2a,{transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));tgt.rotation.x=-Math.PI/2;tgt.position.y=.03;S.add(tgt);
  const crater=new THREE.Group();const cd=new THREE.Mesh(new THREE.CircleGeometry(1.25,40),basic(0x1a1210,{transparent:true,opacity:.9,depthWrite:false}));cd.rotation.x=-Math.PI/2;crater.add(cd);
  const rim=new THREE.Mesh(new THREE.RingGeometry(1.0,1.45,40),basic(0xff6a1a,{transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));rim.rotation.x=-Math.PI/2;rim.position.y=.005;crater.add(rim);crater.position.y=.025;crater.visible=false;S.add(crater);
  let ca=0,smokeT=0,smk=0;
  addFx(tgt,dt=>{a+=dt;tgt.material.opacity=a<1.1?.5+Math.sin(a*18)*.4:0;const s=1+Math.sin(a*9)*.06;tgt.scale.set(s,s,s);
   if(crater.visible){ca+=dt;rim.material.opacity=Math.max(0,.8-ca*.25);cd.material.opacity=Math.max(0,.9-Math.max(0,ca-2.2)*1.5)}
   if(smk){smokeT-=dt;if(smokeT<=0){smokeT=.16;burst(B.headG.localToWorld(new V3(rnd(-.25,.25),B.R0*1.7,0)),'smoke',1,.3,{g:-1.6,l:.7,grow:1.2})}}
   if(a<4.4)return true;S.remove(crater);S.remove(tgt);return false});
  addFx(rock,dt=>{const k=Math.min(1,a/1.05);rock.position.lerpVectors(from,headPt().add(new V3(0,.4,0)),k*(.6+.4*k));rock.rotation.x+=dt*4;rock.rotation.y+=dt*2;lb.lookAt(C.position);glow.scale.setScalar(1+Math.sin(a*30)*.08);
   burst(rock.position.clone().add(new V3(rnd(-.4,.4),rnd(-.2,.4),0)),'fire',3,.6,{l:.45,g:-.5});if(Math.random()<.5)burst(rock.position,'smoke',1,.4,{g:-.5,l:.9,grow:2});if(k<1)return true;S.remove(rock);return false});
  const boom=()=>{const c=B.g.position.clone().setY(.6);for(const [col,sz,dl] of [[0xffffff,2.2,0],[0xffd23f,3.2,.05],[0xff6a1a,4,.1],[0xb3261e,4.6,.16]]){const m=new THREE.Mesh(SP(.5,20,14),basic(col,{transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.copy(c);m.scale.setScalar(.1);S.add(m);let b=-dl;
    addFx(m,dt=>{b+=dt;if(b<0)return true;const k=Math.min(1,b/.5);m.scale.setScalar(.1+sz*Math.sqrt(k));m.material.opacity=.95*(1-k);if(k<1)return true;S.remove(m);return false})}
   ringWave(new V3(0,.05,0),0xffd23f,22,.8);setTimeout(()=>ringWave(new V3(0,.05,0),0xff6a1a,16,.7),120);
   for(let i=0;i<18;i++){const m=part(new THREE.DodecahedronGeometry(rnd(.07,.16)),pick([0x6b4a3a,0x5a3c2e,0x3a2a22]),{ol:.008});m.position.copy(c);S.add(m);toDebris(m,new V3(rnd(-5,5),rnd(3,7),rnd(-1,3)),.08,{life:2})}
   burst(c,'fire',46,5,{l:.7});burst(c,'smoke',18,2.4,{g:-1.2,l:1.1,grow:2.5});burst(c.clone().setY(2.6),'smoke',10,1.2,{g:-2.2,l:1.2,grow:2.5})};
  let up=0;
  addFx(null,dt=>{if(!up)return state==='skill';up+=dt;if(up<1.05){B.g.position.y=Math.sin(up/1.05*Math.PI)*2.6;B.g.rotation.z=up*14}else if(up<1.4){B.g.rotation.z=0;B.g.position.y=0;const k=(up-1.05)/.35;bgS(1+.3*(1-k),1-.4*(1-k),1+.3*(1-k))}else{bgS(1,1,1);return false}return true});
  return [[[0,()=>{toast('월요일이 떨어집니다!',true);sfx('whoosh');shout(L_('안 돼… 월요일은 안 돼!','안 돼요… 월요일은 안 돼요!'),1);B.expr.mode='scared';faceDirty=true}],[.55,()=>{sfx('alarm')}],
   [1.05,()=>{flash(1,'#fff3c4');setTimeout(()=>flash(.7,'#ff8a3d'),90);sfx('thunder');sfx('boom');boom();crater.visible=true;skHit(d*.65,'콰콰쾅!!!',1,1);shake=.95;faceDecal(B.F,'soot',256,256);torsoDecal('soot',{});afro();faceDirty=true;up=1e-4;fv='x';flinch=3}],
   [1.45,()=>{const r=stage.getBoundingClientRect();pop('대폭발!!',r.width*.5,r.height*.22,'pow huge')}],
   [2.15,()=>{sfx('stamp');shake=.6;skHit(d*.35,'쿠웅!!',1,1);burst(new V3(0,.15,.3),'smoke',14,1.8,{g:-.4,l:.9,grow:2});ringWave(new V3(0,.05,0),0x6b4a3a,10,.5);smk=1}],
   [2.55,()=>{shout(L_('콜록… 월요일… 너무 무거워…','콜록… 월요일… 너무 무거워요…'),1.8);npcSay(0,'(소화기 어디 있지…?)',1.6)}],
   [3.5,()=>{smk=0;setDark(0)}]],3.9]},
 tamb(d){setDark(.42);const BP=C.aspect>1?[-1.35,0]:[.7,0];const grp=new THREE.Group();S.add(grp);const top=B.headG.localToWorld(new V3(0,B.R0*1.05,0)).y;BP[1]=C.aspect>1?top-.05:top+.55;
  const ball=new THREE.Group();const bs=new THREE.Mesh(SP(.3,18,12),basic(0xffffff,{map:mballTex()}));ball.add(bs);at(part(CY(.012,.012,2,6),0x555555,{ol:0}),0,1.1,0,ball);ball.position.set(BP[0],6,-.9);grp.add(ball);
  const COL=[0xff3fa4,0x3fb8ff,0xffe23f,0x9a5bff];
  const spots=COL.map((c,i)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.45,24),basic(c,{transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.02;grp.add(m);
   const bm=new THREE.Mesh(CY(.03,.42,1,14,1,true),basic(c,{transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));grp.add(bm);return {m,bm,ph:i/4*Math.PI*2}});
  const mic=mkMic();mic.visible=false;B.hd[1].add(mic);mic.position.set(0,.02,.05);
  let a=0,on=0,sing=0,slump=0,noteT=0,cloud=null;
  addFx(grp,dt=>{a+=dt;const BY=BP[1],by=a<.6?6-(6-BY)*ease(Math.min(1,a/.6)):BY;ball.position.y=by;bs.rotation.y+=dt*1.6;on=Math.min(1,Math.max(0,on+dt*(a<4.2?2:-4)));
   spots.forEach(s=>{const ang=s.ph+a*1.7,r=1.0+Math.sin(a*1.3+s.ph)*.35;const fx_=Math.cos(ang)*r,fz=Math.sin(ang)*r*.55-.2;s.m.position.set(fx_,.02,fz);s.m.material.opacity=.55*on;
    const from=new V3(BP[0],by-.05,-.9),to=new V3(fx_,0,fz),len=from.distanceTo(to);s.bm.scale.set(1,len,1);s.bm.position.copy(from).add(to).multiplyScalar(.5);s.bm.quaternion.setFromUnitVectors(new V3(0,-1,0),to.clone().sub(from).normalize());s.bm.material.opacity=.13*on});
   if(sing){noteT-=dt;if(noteT<=0){noteT=.28;const [x,y]=scr(B.headG.localToWorld(new V3(rnd(-.3,.3),B.R0*.2,.4)));pop(pick(['♪','♬','♩','♫']),x+rnd(-70,70),y+rnd(-40,10),'pow note');sfx('offkey')}}
   if(a<5.6)return true;S.remove(grp);mic.parent&&mic.parent.remove(mic);return false});
  skPose=()=>{if(slump){B.body.rotation.x=.28+Math.sin(t*3)*.02;B.headG.rotation.x=.08;B.headG.rotation.z=Math.sin(t*2)*.06;for(let i=0;i<2;i++)setArm(B,i,.25,(i?1:-1)*.08,-.05);return}
   if(!sing)return;setArm(B,1,-1.55,.55,-1.9);setArm(B,0,-2.4+Math.sin(t*6)*.25,-.5,-.6);mic.visible=true;mic.rotation.set(-.2+Math.PI*.5,0,0);B.headG.rotation.x=-.25;B.body.rotation.z=Math.sin(t*5)*.06};
  const pile=[],head=[],NP=opt.low?18:33;let np=0,nh=0,neck=null;
  const slot=k=>{const L=Math.floor(k/7),q=k%7,ang=-Math.PI*.95+q/6*Math.PI*.9+(L%2)*.2,r=.55-L*.05;return {p:new V3(Math.cos(ang)*r*1.05,.1+L*.17,-Math.sin(ang)*r*.75+.06),rx:-.35+rnd(-.35,.35),rz:rnd(-.8,.8)}};
  const rain=n=>{for(let i=0;i<n;i++){const toHead=nh<3&&i%4===0,k=toHead?-1:np++;if(!toHead&&k>=NP){continue}if(toHead)nh++;
   const m=mkTamb(toHead?.9:rnd(.85,1),!toHead);const sl=toHead?null:slot(k);const x0=toHead?rnd(-.08,.08):sl.p.x,z0=toHead?.02:sl.p.z;m.position.set(x0,top+2.6+i*.28,z0);m.rotation.set(rnd(-.4,.4),rnd(-.6,.6),rnd(6));S.add(m);let v=0,done=0;
   addFx(m,dt=>{if(done)return false;v-=14*dt;m.position.y+=v*dt;m.rotation.z+=dt*9;
    if(toHead&&m.position.y<=top+.02+head.length*.05){done=1;sfx('tamb');burst(m.position,'star',3,1.2);B.headG.attach(m);m.position.set(rnd(-.03,.03),B.R0*.98+head.length*.055,rnd(-.03,.03));m.rotation.set(-Math.PI/2+rnd(-.25,.25),0,rnd(6));head.push(m);return false}
    if(!toHead&&m.position.y<=sl.p.y){done=1;m.position.copy(sl.p);m.rotation.set(sl.rx,rnd(-.5,.5),sl.rz);pile.push(m);if(Math.random()<.4)sfx('tamb');return false}return true})}};
  const clearT=()=>{B.expr.mode=null;faceDirty=true;pile.concat(head).forEach(m=>toDebris(m,new V3(rnd(-3,3),rnd(2.5,4.5),rnd(.5,2)),.03,{life:1.4}));if(neck){toDebris(neck,new V3(0,3,1),.03,{life:1.2});neck=null}};
  return [[[0,()=>{toast('🎤 가기 싫은 회식 2차… 노래방 도착',true);sfx('tamb')}],
   [.35,()=>{sing=1;B.expr.mode='happy';faceDirty=true;shout(L_('♪ 내가~ 왕년엔~ 가수였어~','♪ 제가~ 한 곡~ 뽑겠습니다~'),1.4)}],
   [.95,()=>{npcSay(0,'으… 음정이 하나도 안 맞아…',1.5)}],
   [1.2,()=>{toast('탬버린이 쏟아진다!!',true);rain(10)}],[1.6,()=>{skHit(d*.18,'찰랑!',0,1);B.expr.mode='scared';faceDirty=true}],
   [1.75,()=>{shout(L_('♪ 한 곡 더~!! 안 멈춰~!!','♪ 한 곡 더~!! 안 멈춰요~!!'),1.3)}],[1.95,()=>{rain(11);npcSay(2,'제발… 마이크 내려놔요…',1.6)}],
   [2.45,()=>{skHit(d*.18,'와르르!',0,1)}],[2.65,()=>rain(13)],
   [3.0,()=>{neck=mkTamb(1.45,1,1);B.body.attach(neck);neck.position.set(0,.86,.03);neck.rotation.set(-Math.PI/2+.25,0,0);sfx('tamb');burst(headPt(),'star',6,1.2);skHit(d*.14,'파묻힘!',0,1)}],
   [3.25,()=>{sing=0;sfx('drum');skPlace(skDom('<small>노래 점수</small><b class="sc">00</b>','skscore',2000));let n=0;const el=document.querySelector('.skscore .sc');const iv=setInterval(()=>{n++;if(el)el.textContent=String(Math.floor(rnd(10,99)));if(n>8){clearInterval(iv);if(el){el.textContent='0';el.parentNode.classList.add('fail');el.parentNode.querySelector('small').textContent='음치 판정'}}},60)}],
   [3.85,()=>{sfx('boo');skHit(d*.3,'0점…',1,1);fv='cry';flinch=3;B.expr.mode='scared';faceDirty=true;const mp=mic.getWorldPosition(new V3());mic.visible=false;const m2=mkMic();m2.position.copy(mp);S.add(m2);toDebris(m2,new V3(.8,1.5,1.2),.03,{life:1.5});sfx('board')}],
   [4.15,()=>{slump=1;cloud=rainCloud(1.4);skHit(d*.2,'시무룩…',0,1);shout(L_('내 18번이… 0점이라니…','제 18번이… 0점이라니요…'),1.8);npcSay(1,'(드디어 끝났다…)',1.6)}],
   [5.25,clearT],[5.35,()=>{slump=0;skPose=null;setDark(0)}]],5.6]},
 subway(d){const u=mkSubway();const Z=-.72;u.position.set(0,-3.3,Z);S.add(u);const L=u.userData.leaves;let a=0,doorK=0,doorT=0,dep=-1,sit=0,sitK=0;
  bgS(1,1,1);const tb=torsoBox(),hw=Math.max(.24,(tb.max.x-tb.min.x)/2);let sq=1,sqT=1,vz=0,vzT=0,flail=0;
  const gap=k=>L.forEach((l,i)=>{const s=i?1:-1;l.position.x=s*k});
  const pushers=[[-1,.86,-.18],[-1,1.28,-.02],[1,.88,-.12],[1,1.3,.02]].map(([s,x,z],i)=>{const pv=mob(i,1.15);pv.position.set(s*3.2,0,z);pv.rotation.y=-s*Math.PI/2;S.add(pv);pv.userData.s=s;pv.userData.tx=s*x;pv.userData.z0=z;return pv});
  let pst=0,pa=0;
  const stk=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(rnd(1.2,2.4),.035),basic(0xffffff,{transparent:true,opacity:0,depthWrite:false}));m.position.set(rnd(-4,4),rnd(.3,2.6),rnd(-.3,.15));S.add(m);stk.push(m)}
  addFx(u,dt=>{a+=dt;u.position.y=a<.55?-3.3*(1-ease(Math.min(1,a/.55))):0;
   if(dep>=0){dep+=dt;const dx=dep*dep*3.2;u.position.x=dx;pushers.forEach(p=>{p.position.x=p.userData.px0+dx});stk.forEach((m,i)=>{m.position.x-=dt*(16+i);if(m.position.x<-5)m.position.x+=10;m.material.opacity=Math.max(0,Math.min(.8,dep*2)*(1-Math.max(0,dep-1.3)))})}
   sitK=lerp(sitK,sit,Math.min(1,dt*(sit?14:6)));B.g.position.y=-.4*sitK;
   doorK=lerp(doorK,doorT,Math.min(1,dt*(doorT<doorK?16:7)));gap(doorK);
   sq=lerp(sq,sqT,Math.min(1,dt*14));vz=lerp(vz,vzT,Math.min(1,dt*8));B.g.position.z=vz;bgS(sq,1,1+(1-sq)*.35);
   pa+=dt;pushers.forEach((pv,i)=>{const s=pv.userData.s,arm=pv.userData.arm,w=pv.userData.w;
    if(pst===1){pv.position.x=lerp(pv.position.x,pv.userData.tx,Math.min(1,dt*5));pv.position.z=pv.userData.z0;pv.rotation.y=-s*Math.PI/2;w.position.y=Math.abs(Math.sin(pa*14+i))*.05}
    else if(pst===2){pv.position.x=lerp(pv.position.x,pv.userData.tx,Math.min(1,dt*5));pv.position.z=lerp(pv.position.z,pv.userData.z0-.4,Math.min(1,dt*4));pv.rotation.y=lerp(pv.rotation.y,s<0?Math.PI:-Math.PI,Math.min(1,dt*8));arm.rotation.x=-1.35;arm.rotation.z=.15;w.rotation.x=.18}
    else if(pst===3){w.rotation.x=0;arm.rotation.x=0;pv.rotation.y=-s*Math.PI/2*-1;pv.position.x+=s*dt*3.2;w.position.y=Math.abs(Math.sin(pa*14+i))*.05}
    else if(pst===4){pv.rotation.y=0;w.position.y=0;arm.rotation.x=-2.6+Math.sin(pa*12+i)*.4;arm.rotation.z=.2}});
   if(a<6.5)return true;S.remove(u);pushers.forEach(p=>S.remove(p));stk.forEach(m=>S.remove(m));bgS(1,1,1);B.g.position.z=0;B.g.position.y=0;return false});
  skPose=()=>{if(flail){for(let i=0;i<2;i++){const s=i?1:-1;setArm(B,i,-2.7+Math.sin(t*16+i*2)*.35,s*.15,-.4+Math.sin(t*13+i)*.3)}B.g.rotation.y=0}
   if(sitK>.05){const k=sitK;B.legG.forEach((g,i)=>{g.rotation.x=-1.45*k;g.rotation.z=(i?1:-1)*.22*k});for(let i=0;i<2;i++)setArm(B,i,.55*k,(i?1:-1)*.55*k,-.15);B.body.rotation.x=-.12*k;B.g.rotation.y=0}};
  return [[[0,()=>{sfx('ding');toast('띵동~ 이번 역은 회사역입니다',true)}],[.5,()=>{sfx('door')}],[.7,()=>{doorT=1.05;sfx('door')}],
   [.95,()=>{pst=1;shout('어? 여기 왜 지하철이…?',1.2);B.expr.mode='scared';faceDirty=true}],[1.3,()=>{npcSay(1,'밀지 마세요~!',1.4)}],
   [1.6,()=>{pst=2;vzT=Z-.06;sqT=.78;skHit(d*.25,'꾸욱!',0,1);shout((isDn()?'저… 저 여기서 안 타요!!':'나… 나 여기서 안 타!!'),1.3)}],
   [2.15,()=>{toast('출입문 닫습니다~',true);sfx('ding')}],
   [2.45,()=>{doorT=hw*.6+.02;sqT=.6;flail=1;pst=3;sfx('door');shake=.4;fv='cry';faceDirty=true;skHit(d*.25,'끼었다!!',0,1);shout((isDn()?'살려주세요!! 저 내려야 돼요!!':'살려줘!! 나 내려야 돼!!'),1.6)}],
   [2.95,()=>{doorT=hw+.25;sqT=.85}],[3.25,()=>{doorT=hw*.6+.02;sqT=.6;sfx('door');shake=.6;skHit(d*.2,'또 끼임!!',1,1)}],
   [3.75,()=>{doorT=1.05;sqT=1;flail=0;vzT=.3;hopV=3.2;sfx('pop');skHit(d*.15,'퉁! 튕겨나옴',0,1);npcSay(0,'다음 열차 이용해주세요~',1.4)}],
   [4.05,()=>{doorT=0;sfx('door');sfx('whistle');toast('출입문 닫습니다~ 열차 출발!',true);pst=4;pushers.forEach(p=>p.userData.px0=p.position.x)}],
   [4.35,()=>{dep=0;sfx('whoosh');shake=.3;npcSay(1,'먼저 출근합니다~ 👋',1.6)}],
   [4.75,()=>{sfx('whoosh');shake=.5;spinT+=Math.PI*2;fv='cry';flinch=2;faceDirty=true;skHit(d*.15,'휘잉~!!',1,1);burst(new V3(-.8,.9,.2),'smoke',12,1.2,{v:new V3(-3,.3,0),g:0,l:.8})}],
   [5.1,()=>{sit=1;fv='cry';flinch=3;B.expr.mode='scared';faceDirty=true;sfx('board');shake=.35;pop('털썩!',...scr(B.body.localToWorld(new V3(0,0,.3))),'pow');burst(new V3(0,.15,.3),'smoke',10,1,{g:-.4,l:.9,grow:1.6})}],
   [5.35,()=>{shout(L_('…저게 마지막 출근 열차였어…?','…저게 마지막 출근 열차였어요…?'),1.7);toast('출근 열차 놓침… 지각 확정 ⏰',true);rainCloud(1.1);sfx('boo');fv='cry';flinch=2;faceDirty=true}],
   [6.15,()=>{sit=0;B.expr.mode=null;faceDirty=true;sfx('pop')}]],6.6]},
 tug(d){const N=7,X0=1.15,SPC=.36;let up2=0,a=0,pull=0,pullT=0,lean=0,leanT=0,fall=0,cheer=0,fly=-1,vx=0;
  skCam=()=>{const asp=C.aspect,k=clamp((1.3-asp)/.8,0,1),dz=.9+2.3*k,hw=Math.tan(20*Math.PI/180)*(camBase.z+dz)*asp,cx=clamp(hw-1.4,0,1.3);return {p:new V3(cx,.2*k,dz),l:new V3(cx,-.1*k,0)}};
  const team=Array.from({length:N},(_,i)=>{const pv=mob(i,1.22);headband(pv,0x2f6fd6,i===0?'청팀':null);pv.position.set(X0+i*SPC+4,0,.08+(i%2)*.06);pv.rotation.y=-Math.PI/2;S.add(pv);return pv});
  const tbx=torsoBox();const rx=(tbx.max.x-tbx.min.x)/2+.03,rz=(tbx.max.z-tbx.min.z)/2+.03;const wy=B.body.worldToLocal(new V3(0,tbx.min.y+(tbx.max.y-tbx.min.y)*.3,0)).y;
  const loop=part(new THREE.TorusGeometry(1,.035,8,30),0xd8b46a,{ol:.008});loop.rotation.x=Math.PI/2;loop.scale.set(rx,rz,1);loop.position.y=wy;loop.visible=false;B.body.add(loop);
  const knot=part(SP(.07,10,8),0xd8b46a,{ol:.008});knot.position.set(rx,wy,0);knot.visible=false;B.body.add(knot);
  const rope=part(CY(.035,.035,1,8),0xd8b46a,{ol:.008});rope.visible=false;S.add(rope);
  const ban=skDom('<b>🏆 제1회 사내 체육대회 🏆</b><i></i>','skban',4700);if(C.aspect<1){const r=stage.getBoundingClientRect();ban.style.top=($('#hud').getBoundingClientRect().bottom-r.top+8)+'px'}
  const tmp=new V3();
  addFx(rope,dt=>{a+=dt;pull=lerp(pull,pullT,Math.min(1,dt*9));lean=lerp(lean,leanT,Math.min(1,dt*9));
   if(fly<0)B.g.position.x=pull;
   team.forEach((pv,i)=>{const w=pv.userData.w,arm=pv.userData.arm;const tx=X0+i*SPC+pull;
    if(a<1.0)pv.position.x=lerp(pv.position.x,tx,Math.min(1,dt*5));else pv.position.x=tx;
    if(fall){w.rotation.x=lerp(w.rotation.x,cheer?0:-1.0,Math.min(1,dt*(cheer?6:12)));w.position.y=cheer?Math.abs(Math.sin(a*10+i))*.12:0;w.position.z=cheer?0:lerp(w.position.z,.25,dt*10);arm.rotation.x=cheer?0:-1.5;arm.rotation.z=cheer?2.8+Math.sin(a*14+i)*.2:.1;pv.rotation.y=cheer?lerp(pv.rotation.y,0,dt*5):-Math.PI/2}
    else{w.rotation.x=-lean*(.32+.04*(i%2));arm.rotation.x=-1.45+lean*.3;arm.rotation.z=.1;w.position.y=a<1?Math.abs(Math.sin(a*14+i))*.05:0}});
   if(rope.visible){knot.getWorldPosition(tmp);const end=new V3(X0+(N-1)*SPC+pull+.5,tmp.y-.05,.1);const len=tmp.distanceTo(end);rope.scale.set(1,len,1);rope.position.copy(tmp).add(end).multiplyScalar(.5);rope.quaternion.setFromUnitVectors(new V3(0,1,0),end.clone().sub(tmp).normalize())}
   if(fly>=0){fly+=dt;if(fly<.9){B.g.position.set(lerp(pull,X0+N*SPC+2.2,fly/.9),Math.sin(fly/.9*Math.PI)*2.4+fly*2.4,-.3);B.g.rotation.z=-fly*9}else if(fly<1.25){B.g.visible=false}else{B.g.visible=true;B.g.rotation.z=0;const k=Math.min(1,(fly-1.25)/.3);B.g.position.set(0,k<1?6*(1-k*k):Math.max(0,Math.sin(Math.min(1,(fly-1.55)/.25)*Math.PI)*.25),0);if(k>=1){const f=up2?Math.max(0,1-(a-up2)/.25):1;B.g.rotation.x=-1.45*Math.min(1,(fly-1.55)/.18)*f}}}
   if(a<6.4)return true;S.remove(rope);B.body.remove(loop);B.body.remove(knot);team.forEach(p=>S.remove(p));skCam=null;return false});
  skPose=()=>{if(fly>=1.55&&!up2){for(let i=0;i<2;i++)setArm(B,i,-.3,(i?1:-1)*1.25,-.15);B.legG.forEach((g,i)=>{g.rotation.x=-.2+Math.sin(t*22+i*2)*.15;g.rotation.z=(i?1:-1)*.25});return}if(fly>=0&&fly<1.25){for(let i=0;i<2;i++)setArm(B,i,-2.6+Math.sin(t*20+i*3)*.4,(i?1:-1)*.5,-.3);return}if(fly>=1.25)return;
   if(a>1.1){B.body.rotation.z=.28+Math.sin(t*20)*.03;for(let i=0;i<2;i++){B.legG[i].rotation.z=(i?1:-1)*.12;B.legG[i].rotation.x=Math.sin(t*16+i*Math.PI)*.35}setArm(B,0,-.6,-.9,-.5);setArm(B,1,-.9,.25,-1.2);B.g.rotation.y=0}};
  const yo=(n,big)=>{pullT+=n;leanT=1;sfx('whistle2');setTimeout(()=>{leanT=.55},180);const [x,y]=scr(new V3(X0+2*SPC+pull,2.3,.1));pop(big?'영차!!':'영차!',x,y,'pow w')};
  return [[[0,()=>{sfx('whistle');toast('삑—! 사내 체육대회 줄다리기 시작!',true)}],
   [.55,()=>{loop.visible=knot.visible=rope.visible=true;sfx('tape');shout((isDn()?'이… 이게 뭐예요?! 풀어주세요!':'이… 이게 뭐야?! 풀어!'),1.4);B.expr.mode='scared';faceDirty=true}],
   [1.0,()=>{leanT=.55;npcSay(2,'하나 둘! 하나 둘!',1.3)}],
   [1.35,()=>{yo(.22);skHit(d*.18,'질질~',0,1)}],[1.8,()=>{shout((isDn()?'안 끌려가요!! 버틸 거예요!!':'안 끌려가!! 버틴다!!'),1.4)}],
   [2.3,()=>{yo(.18)}],[2.6,()=>{yo(.18);skHit(d*.2,'질질질~',0,1)}],[2.9,()=>{yo(.2,1);skHit(d*.2,'끌려간다!',0,1)}],
   [3.15,()=>{leanT=.35;toast('하나, 둘, 셋에 다 같이!',true)}],
   [3.7,()=>{leanT=1.6;fall=1;rope.visible=false;loop.visible=knot.visible=false;fly=0;sfx('whoosh');skHit(d*.2,'날아간다~!!',1,1);shake=.7;flash(.5)}],
   [4.45,()=>{cheer=1;toast('청팀 승리!! 🏆',true);fanfare();npcs.forEach(n=>n.cheer=3);burst(new V3(X0+1,2.4,.2),'conf',40,3,{l:1.6})}],
   [4.95,()=>{sfx('stamp');sfx('boom');shake=.8;flash(.4);skHit(d*.22,'철퍼덕!!',1,1);ringWave(new V3(0,.05,-.6),0x2f6fd6,12,.5);burst(new V3(0,.3,-.7),'smoke',18,1.4,{g:-.6,l:1.1,grow:2});fv='x';flinch=3;faceDirty=true}],
   [5.25,()=>{shout((isDn()?'아이고 허리야… 다들 왜 이렇게 진심이세요…':'아이고 허리야… 다들 왜 이렇게 진심이야…'),1.8);burst(headPt(),'star',10,1.6)}],[5.5,()=>{npcSay(0,'내년에도 꼭 같이 해요~!',1.5)}],[6.0,()=>{up2=a;sfx('pop')}]],6.4]},
 mom(d){usedMom=true;const m=actor('mom');skCam=()=>{const k=clamp((1.3-C.aspect)/.8,0,1);return {p:new V3(-.55*k,.15*k,1.3*k),l:new V3(-.55*k,.1*k,0)}};const from=new V3(-4.5,0,.1),to=new V3(-1.32,0,.32);let sw=-1,st=0,here=false;
  walkIn(m,from,to,.6,()=>{m.g.rotation.y=Math.PI/2;here=true;m.hd[0].scale.setScalar(1.6)});
  addFx(null,dt=>{if(!here)return true;st+=dt;let x,el;
   let z=-.45;if(sw<0){x=-2.55+Math.sin(st*8)*.08;el=-.3}else{const k=(st-sw)/.1;if(k<1){x=lerp(-2.55,-1.25,k*k);el=lerp(-.3,-.05,k);z=lerp(-.45,-.1,k)}else if(k<1.8){x=-1.25;el=-.05;z=-.1}else{const r=Math.min(1,(k-1.8)/2);x=lerp(-1.25,-2.55,r);el=lerp(-.05,-.3,r);z=lerp(-.1,-.45,r)}}
   setArm(m,0,x,z,el);setArm(m,1,-.35,-.6,-1.7);m.body.rotation.z=sw>=0&&st-sw<.25?-.12:0;
   if(st>2.05){restPose(m);m.hd[0].scale.setScalar(1);m.g.rotation.y=-Math.PI/2;walkIn(m,m.g.position.clone(),new V3(-5,0,.4),.7,()=>S.remove(m.g));return false}return true});
  face(m,{mode:'smug'});
  const swing=()=>{sw=st};
  const hitB=()=>{const p=B.body.localToWorld(new V3(0,.6,-.3));pop('등짝!!',...scr(p),'pow huge');hurt(d/3);skDmg+=d/3;hud();sfx('slap');sfx('boom');flash(.4);shake=.35;sp.bvx+=5;fv='cry';flinch=.6;faceDirty=true;buzz(70);npcs.forEach(n=>n.cheer=2);burst(p,'star',12,2.2)};
  return [[[0,()=>{toast('엄마 등판!!',true);sfx('step')}],[.6,()=>{toast('너 회사에서 그러고 다니니?!',true);twT+=Math.PI/2;shout('어, 엄마…?!',2)}],
   [.85,swing],[.95,hitB],[1.25,swing],[1.35,hitB],[1.65,swing],[1.75,hitB],[2.3,()=>{twT-=Math.PI/2;fv='cry';flinch=2;faceDirty=true;shout('잘못했어요 어머니…',1.8);burst(headPt(),'sweat',8,1.2)}]],3.1]},
 hell(d){const R0=B.R0;let a=0,sinkY=0,sinkV=0,up=-1,flail=0,cl=-1;tint('#5a2a48',.82);
  const disk=new THREE.Mesh(new THREE.CircleGeometry(1.05,48),basic(0xffffff,{map:hellTex(),transparent:true,depthWrite:false}));disk.rotation.x=-Math.PI/2;disk.position.set(0,.014,.05);disk.scale.setScalar(.01);S.add(disk);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.02,.05,8,48),basic(0xff5a1a,{transparent:true,opacity:.9}));ring.rotation.x=Math.PI/2;ring.position.set(0,.03,.05);ring.scale.setScalar(.01);S.add(ring);
  const HP=[[-.55,.25,.22,1.15],[.55,.22,-.25,1.1],[-.3,.45,.1,.6],[.32,.42,-.1,.55],[-.8,-.05,.35,1.35],[.78,-.1,-.35,1.3],[0,.55,0,.35]];
  const hands=HP.map(([x,z,tz,hy],i)=>{const h=mkHellHand();h.scale.setScalar(1.2);h.position.set(x,-1.5,z);h.rotation.z=tz;S.add(h);h.userData.hy=hy;h.userData.ph=i*1.3;h.userData.t0=.55+i*.09;return h});
  const devil=mkDevil();devil.position.set(-.68,-.9,.6);devil.scale.setScalar(1.45);devil.visible=false;S.add(devil);let dv=-1;
  let horns=null;const addHorns=()=>{horns=new THREE.Group();for(const s of [-1,1]){const hn=part(CY(0,R0*.17,R0*.55,10),0xe8251a,{ol:.012});hn.position.set(s*R0*.48,R0*1.12,R0*.05);hn.rotation.z=-s*.45;horns.add(hn)}B.head.add(horns)};
  addFx(disk,dt=>{a+=dt;const s=cl<0?Math.min(1,a*2.2):Math.max(.01,1-(a-cl)*3);disk.scale.setScalar(s);ring.scale.setScalar(s*(1+Math.sin(a*9)*.03));disk.rotation.z+=dt*.6;
   if(cl<0&&Math.random()<dt*14)burst(new V3(rnd(-.8,.8),.05,rnd(-.4,.6)),'fire',1,.5,{g:-1.6,l:.9});
   if(up<0){sinkY=lerp(sinkY,sinkV,Math.min(1,dt*5));B.g.position.y=sinkY+(flail&&sinkV>-1?Math.abs(Math.sin(a*14))*.05:0)}
   else{const k=a-up;B.g.position.y=k<.35?-3.4+k/.35*5.6:k<.8?2.2-((k-.35)/.45)**2*2.2:0}
   hands.forEach((h,i)=>{const u=h.userData;if(a<u.t0)return;const k=Math.min(1,(a-u.t0)/.35);const yy=cl>=0?Math.max(-1.6,h.position.y-dt*6):(-1.5+(u.hy+1.5)*(1-(1-k)**3))+(up<0?Math.min(0,sinkY)*.9:-1.6);h.position.y=yy;
    const w=Math.sin(a*7+u.ph);h.rotation.x=w*.12;for(let f=0;f<4;f++)u['f'+f].rotation.x=.35+Math.sin(a*12+f+u.ph)*.35});
   if(dv>=0){const k=a-dv;devil.visible=true;devil.position.y=k<.3?-.9+k/.3*1.5:k<2.5?.6+Math.sin(k*5)*.03:.6-(k-2.5)*3.5;devil.rotation.z=Math.sin(k*8)*.08;devil.lookAt(C.position.x,devil.position.y,C.position.z);devil.userData.tears.forEach((t,i)=>{t.position.y=-.02-((k*1.6+i*.5)%1)*.3});if(k>2.9)devil.visible=false}
   if(a<8.3)return true;[disk,ring,devil,...hands].forEach(m=>S.remove(m));if(horns){B.head.remove(horns);horns=null}B.g.position.y=0;tint(0,0);return false});
  skCam=()=>{const f=(dv>=0&&cl<0)?1:0,k=clamp((1.3-C.aspect)/.8,0,1)*.5+.5;return {p:new V3(-.45*f*k,-.2*f*k,-.9*f*k),l:new V3(-.45*f*k,-.35*f*k,0)}};
  skPose=()=>{if(flail){for(let i=0;i<2;i++){const s=i?1:-1;setArm(B,i,-2.6+Math.sin(t*15+i*2.2)*.45,s*(.35+Math.sin(t*11+i)*.2),-.5+Math.sin(t*13+i)*.35)}B.legG.forEach((g,i)=>{g.rotation.x=Math.sin(t*18+i*Math.PI)*.5});B.g.rotation.y=Math.sin(t*9)*.25}};
  const say=(txt,p,life,cls,tg)=>{const e=skDom(txt,'skhell'+(cls?' '+cls:'')+(tg?' tlb':''),life);skAt(e,p,-6);if(tg)tailAt(e,tg);return e};
  return [[[0,()=>{sfx('thunder');shake=.5;toast('지옥 출장 명령이 떨어졌습니다',true)}],[.35,()=>{sfx('rumble');shake=.4;eyesInDark(4,2600).forEach((e,i)=>{e.classList.add('red');const r=stage.getBoundingClientRect();e.style.left=((i%2?rnd(.74,.86):rnd(.04,.16))*r.width)+'px';e.style.top=(rnd(.45,.7)*r.height)+'px'})}],
   [.75,()=>{fv='scared';B.expr.mode='scared';faceDirty=true;shout(L_('뭐, 뭐야 이 손들은?!','이, 이 손들은 뭐예요?!'),1.1);sfx('hell')}],
   [1.05,()=>{flail=1;sinkV=-.25;skHit(d*.15,'덥석!',0,1);say('그렇게 살면 벌받아~',new V3(-.75,1.3,.4),1300,'',new V3(-.75,.55,.4))}],
   [1.75,()=>{sinkV=-.6;skHit(d*.15,'질질~',0,1);say('반성 안 하지? 같이 가자…',new V3(.75,1.15,.4),1300,'',new V3(.75,.45,.4))}],
   [2.35,()=>{const c=cq();shout(c?c+'!!':L_('놔!! 나 결재 남았어!!','놔주세요!! 저 6시에 퇴근해야 돼요!!'),1)}],
   [2.75,()=>{sinkV=-3.6;skHit(d*.2,'쭈욱~!!',1,1);sfx('whoosh')}],
   [3.15,()=>{sfx('boom');shake=.7;flash(.5,'#ff3b30');burst(new V3(0,.1,.1),'fire',24,2.6,{g:-.8,l:1.1});const r=stage.getBoundingClientRect();pop('꿀꺽…',r.width*.5,r.height*.55,'pow w')}],
   [3.6,()=>{shake=.35;sfx('rumble');say(L_('(지옥 안에서 회의 소집 중…)','(지옥 안에서 읽씹 중…)'),new V3(0,.7,.3),1100,'sm')}],
   [4.15,()=>{up=a;addHorns();sfx('whoosh');sfx('pop');flash(.5,'#ffb03a')}],
   [4.45,()=>{faceDecal(B.F,'soot',256,256);torsoDecal('soot',{});fv='x';flinch=2;faceDirty=true;burst(headPt(),'smoke',14,1,{g:-1.2,l:1.2,grow:2})}],
   [4.6,()=>{flail=0;skHit(d*.2,'쓩~ 쿵!!',1,1);ringWave(new V3(0,.05,0),0xff3b30,12,.5)}],
   [4.85,()=>{dv=a;sfx('boo')}],[5.2,()=>{say('<b class="who">😈 지옥 악마</b>'+L_('제발 도로 데려가세요…<br>지옥에 <em>주간보고</em>를 도입했어요…','제발 도로 데려가세요…<br>일 시키니까 <em>“제가요?”</em> 해요…'),new V3(-.62,1.25,.6),2600,'devil',devil.getWorldPosition(new V3()).add(new V3(0,.25,0)));shake=.15}],[6.4,()=>{npcSay(1,'(악마가 울어…)',1.4)}],
   [7.35,()=>{cl=a;sfx('stamp');tint(0,0);skHit(d*.3,'지옥에서도 반려!!',1,1);toast('지옥에서도 반려됐습니다 😈',true)}],
   [7.75,()=>{fv='smug';flinch=1.6;B.expr.mode=null;faceDirty=true;shout(L_('…거기 분위기 좋던데?','…거기 칼퇴는 되던데요?'),1.4)}]],8.5]},
 elev(d){const u=mkElev();const Z=-1.05,EX=-.3;u.position.set(EX,-3.4,Z);S.add(u);const L=u.userData.L;let a=0,doorK=0,doorT=0,vz=0,vzT=0,vx=0,vxT=0,sinkA=-1,slump=0,cloud=null;
  const slots=[[-.5,-.45],[.5,-.5],[-.15,-.55]];skCam=()=>{const k=clamp((1.3-C.aspect)/.8,0,1);return {p:new V3(.3*k,.25*k,1.5*k),l:new V3(.3*k,.1*k,0)}};
  const ppl=[0,3,1].map((ci,i)=>{const pv=mob(ci,1.0,i%2);const s=i%2?1:-1;pv.position.set(EX+s*2.6,0,-.25);pv.rotation.y=-s*Math.PI/2;S.add(pv);pv.userData.go=-1;pv.userData.s=s;pv.userData.slot=slots[i];return pv});
  const walk=(pv,at0)=>{pv.userData.go=at0};
  addFx(u,dt=>{a+=dt;if(sinkA<0)u.position.y=a<.5?-3.4*(1-ease(Math.min(1,a/.5))):0;else{sinkA+=dt;u.position.y=-3.4*ease(Math.min(1,sinkA/.5))}
   doorK=lerp(doorK,doorT,Math.min(1,dt*7));L.forEach(l=>{l.position.x=l.userData.s*(.41+doorK*.8)});
   vz=lerp(vz,vzT,Math.min(1,dt*9));B.g.position.z=vz;vx=lerp(vx,vxT,Math.min(1,dt*8));B.g.position.x=vx;
   ppl.forEach((pv,i)=>{const g=pv.userData.go;if(g<0)return;const k=a-g,w=pv.userData.w,[sx,sz]=pv.userData.slot,s=pv.userData.s;
    if(k<.45){const q=k/.45;pv.position.x=EX+lerp(s*2.6,s*.55,q);pv.position.z=-.25;pv.rotation.y=-s*Math.PI/2;w.position.y=Math.abs(Math.sin(k*18))*.05}
    else if(k<.8){const q=(k-.45)/.35;pv.position.x=EX+lerp(s*.55,sx,q);pv.position.z=lerp(-.25,Z+sz,q);pv.rotation.y=Math.PI;w.position.y=Math.abs(Math.sin(k*18))*.05}
    else{pv.position.set(EX+sx,0,Z+sz);pv.rotation.y=0;w.position.y=0;if(i===ppl.length-1||1){pv.userData.arm.rotation.x=Math.sin(a*6+i)*.15}}
    pv.position.y=u.position.y});
   if(slump)B.body.rotation.x=lerp(B.body.rotation.x,.3,Math.min(1,dt*6));
   if(a<6.5)return true;S.remove(u);ppl.forEach(p=>S.remove(p));B.g.position.z=0;B.g.position.x=0;tint(0,0);return false});
  skPose=()=>{if(slump){B.body.rotation.x=.3;B.headG.rotation.x=.25;for(let i=0;i<2;i++)setArm(B,i,.1,(i?1:-1)*.08,-.1)}};
  const tryIn=()=>{vzT=-.62;vxT=EX;hopV=2.2;sfx('step')};
  const bounce=(lab,dm,big)=>{sfx('beep');vzT=0;vxT=.75;hopV=2.6;spinT+=Math.PI*2;skHit(d*dm,lab,big,1);u.userData.btn.forEach(b=>b.material.color.setHex(0xff3b30));setTimeout(()=>u.userData.btn.forEach(b=>b.material.color.setHex(0xffe9a8)),500);const r=stage.getBoundingClientRect();pop('정원 초과',r.width*.5,r.height*.3,'pow r')};
  return [[[0,()=>{sfx('ding');toast('띵~ 칼퇴 엘리베이터 도착',true)}],[.15,()=>{vxT=.75;hopV=1.6}],[.5,()=>{doorT=1;sfx('door')}],
   [.6,()=>walk(ppl[0],a)],[.9,tryIn],[1.2,()=>{bounce('삐-!',.2);shout(L_('어? 왜 나만?','어? 왜 저만요?'),1)}],
   [1.45,()=>walk(ppl[1],a)],[1.95,tryIn],[2.25,()=>{bounce('삐삐-!!',.2);fv='cry';faceDirty=true}],
   [2.4,()=>walk(ppl[2],a)],[2.55,()=>{const [hx]=scr(B.headG.getWorldPosition(new V3())),pp=ppl.slice().sort((a,b)=>Math.abs(scr(b.getWorldPosition(new V3()))[0]-hx)-Math.abs(scr(a.getWorldPosition(new V3()))[0]-hx))[0];const m=new THREE.Object3D();m.position.y=1.45;pp.add(m);npcSay({h:m},'여긴 칼퇴 전용이라서요~',1.05)}],
   [3.25,()=>{doorT=0;sfx('door');u.userData.setDisp('▼ 1층 · 퇴근 완료')}],
   [3.6,()=>{bub2T=0;tint('#24306a',.72);ppl.forEach(p=>p.visible=false);toast('…밤 11시',true);sfx('tick')}],
   [4.1,()=>{sfx('ding');doorT=1;u.userData.setDisp('▲ 텅 빈 엘리베이터');shout(L_('이번엔 텅 비었다!','이번엔 텅 비었어요!'),.9)}],
   [4.45,tryIn],[4.8,()=>{u.userData.setDisp('야근자 탑승 불가','#ff3b30');bounce('삐-!!!',.3,1);fv='x';faceDirty=true}],
   [5.1,()=>{doorT=0;sfx('door')}],
   [5.35,()=>{slump=1;cloud=rainCloud(1.1);fv='cry';flinch=2;B.expr.mode='scared';faceDirty=true;skHit(d*.3,'야근 확정',1,1);sfx('boo');shout(L_('…계단으로 가야겠다…','…계단으로 갈게요…'),1.2)}],
   [6.0,()=>{sinkA=0;slump=0;vxT=0;B.expr.mode=null;faceDirty=true}]],6.6]},
 fback(d){const mir=mkMirror();mir.position.set(1.0,1.3,.45);mir.rotation.y=-.6;mir.scale.setScalar(.01);S.add(mir);let a=0,mk=0,mOut=-1,flashA=-1,logo=null,lgA=-1,rw=-1,vx=0;
  skCam=()=>{const k=clamp((1.3-C.aspect)/.8,0,1);return {p:new V3(.3*k,.12*k,1.65*k),l:new V3(.3*k,.05*k,0)}};
  addFx(mir,dt=>{a+=dt;vx=lerp(vx,mOut>=0&&a-mOut>.3?0:-.38,Math.min(1,dt*5));B.g.position.x=vx;
   const tg=mOut>=0?Math.max(0,1-(a-mOut)*4):a<.5?0:Math.min(1,(a-.5)*4);mk=lerp(mk,tg,Math.min(1,dt*14));mir.scale.setScalar(Math.max(.01,mk*(1+(flashA>=0&&a-flashA<.2?.12*(1-(a-flashA)/.2):0))));mir.position.y=1.3+Math.sin(a*2.4)*.04;
   mir.userData.glow.material.opacity=flashA>=0?Math.max(0,.85-(a-flashA)*3):0;
   if(logo){const k=a-lgA;logo.scale.setScalar(k<.18?k/.18*1.15:k<1.4?1.15-Math.min(.15,(k-.18)):Math.max(.01,1-(k-1.4)*5));if(k>1.6){B.headG.remove(logo);logo=null}}
   if(rw>=0){const k=a-rw;if(k<.8){B.g.position.z=-Math.sin(k/.8*Math.PI)*.5;twT-=dt*Math.PI*4/.8}else{rw=-1;B.g.position.z=0;twT=Math.round(twT/(Math.PI*2))*Math.PI*2}}
   if(a<12.2)return true;S.remove(mir);if(logo)B.headG.remove(logo);B.g.position.z=0;B.g.position.x=0;return false});
  const hd=()=>scr(B.headG.localToWorld(new V3(0,B.R0*.2,0))),mp=()=>scr(mir.getWorldPosition(new V3()));
  const ask=txt=>{B.expr.mode='smug';faceDirty=true;shout(txt,1.2)};
  const throwFb=(txt,fx)=>{const e=skDom('<small>📩 수정 요청</small>'+esc(txt),'skfb');sfx('whoosh');flyDom(e,hd,mp,.5,40,()=>{flashA=a;sfx('glass');sfx('ding');const [x,y]=mp();pop('반사!',x,y-40,'pow huge');buzz(40);
    e.classList.add('back');e.innerHTML='<small>↩ 그대로 돌려드림</small>'+esc(txt);flyDom(e,mp,hd,.35,-20,()=>{e.remove();fx()})})};
  const E=[
   ()=>{logo=new THREE.Mesh(new THREE.CircleGeometry(B.R0*1.05,40),basic(0xffffff,{map:logoTex(),transparent:true,depthTest:false}));logo.renderOrder=5;logo.position.set(0,0,B.R0*1.12);logo.scale.setScalar(.01);B.headG.add(logo);lgA=a;skHit(d*.18,'로고 크게 해드림',0,1);sfx('stamp')},
   ()=>{const e=skDom('<i></i><b>화려하게</b><b>심플하게</b>','skglit'),e2=skDom('','skbw');setTimeout(()=>{e.remove();e2.remove()},1250);skHit(d*.18,'해드림!',0,1);sfx('zap');fv='x';faceDirty=true},
   ()=>{const [x,y]=hd();for(let i=0;i<7;i++)setTimeout(()=>{const an=i/7*Math.PI*2;pop('?',x+Math.cos(an)*75,y-20+Math.sin(an)*55,'pow q')},i*70);skHit(d*.18,'느낌 모름',0,1);B.expr.mode='scared';fv='o';faceDirty=true;sfx('boo')},
   ()=>{const e=skDom('<b>◀◀ REW</b><span>처음으로 돌아갑니다</span>','skrew');setTimeout(()=>e.remove(),1300);rw=a;skHit(d*.2,'처음 거로~',1,1);sfx('wheee')}];
  const R=(t0,txt,i)=>[[t0,()=>ask(txt)],[t0+.75,()=>throwFb(txt,E[i])]];
  return [[[0,()=>{sfx('notif');toast(withName('빌런 피드백 폭탄 투하!'),true)}],
   [.6,()=>{sfx('pop');sfx('heal');toast('받은 피드백, 거울로 그대로 반사!',true)}],
   ...R(1.6,'로고 더 크게요^^',0),...R(3.75,'화려하면서 심플하게요',1),...R(5.9,'느낌 아시죠?',2),...R(8.05,'처음 거로 갈게요~',3),
   [10.6,()=>{mOut=a;B.expr.mode=null;const e=skDom('<b>수정 요청이</b><b>반려되었습니다</b>','skstamp');setTimeout(()=>e.remove(),1500);sfx('stamp');skHit(d*.26,'반려!!',1,1);flash(.4)}],
   [11.4,()=>{fv='cry';flinch=1.6;faceDirty=true;shout('…반사는 계약서에 없잖아요…',1.2)}]],12.3]},
 adexec(d){const u=mkElev();const EX=.85,Z=-1.75,VX=-.52;u.scale.setScalar(.8);u.position.set(EX,-3.4,Z);u.userData.setDisp('▲ 임원 전용');S.add(u);const L=u.userData.L;let a=0,doorK=0,doorT=0,bow=0,look=0,sink=-1,bowS=0,lookS=0,vx=0;
  skCam=()=>{const k=clamp((1.3-C.aspect)/.8,0,1);return {p:new V3(.1*k,.3*k,1.9*k),l:new V3(.1*k,.15*k,0)}};
  const ex=actor('exec');ex.g.scale.setScalar(.95);ex.g.visible=false;S.add(ex.g);face(ex,{mode:'smug'});
  const st=mob(1,1.0,1);st.position.set(1.3,0,-.25);st.rotation.y=-.9;S.add(st);
  addFx(u,dt=>{a+=dt;u.position.y=sink>=0?-3.4*ease(Math.min(1,(a-sink)/.5)):a<.5?-3.4*(1-ease(Math.min(1,a/.5))):0;doorK=lerp(doorK,doorT,Math.min(1,dt*7));L.forEach(l=>{l.position.x=l.userData.s*(.41+doorK*.8)});
   bowS=lerp(bowS,bow,Math.min(1,dt*8));lookS=lerp(lookS,look,Math.min(1,dt*7));vx=lerp(vx,a<10.6?VX:0,Math.min(1,dt*5));B.g.position.x=vx;
   st.userData.arm.rotation.x=a>3.4&&a<4.6?-2.2+Math.sin(a*14)*.3:0;
   if(a<11)return true;S.remove(u);S.remove(ex.g);S.remove(st);B.g.position.x=0;return false});
  skPose=()=>{B.body.rotation.x+=bowS;B.g.rotation.y=twC+lookS;if(bowS>.15){for(let i=0;i<2;i++)setArm(B,i,-.4,(i?1:-1)*.15,-1.4)}};
  const exSay=(html,life)=>{const p=ex.g.getWorldPosition(new V3());return skSay('<b class="who">👔 상무님</b>'+html,p.clone().add(new V3(0,2.05,0)),life,'say exec',p.clone().add(new V3(0,1.75,0)))};
  const card=()=>{const nm=htmlEsc(displayName());const e=skDom('<small>명함</small><b>'+nm+' 님</b><p><s>갑</s><u>인턴</u></p>','skcard');setTimeout(()=>e.remove(),2300);setTimeout(()=>{sfx('stamp');shake=.4;buzz(80)},700)};
  return [[[0,()=>{sfx('ding');toast('띵~ 임원 엘리베이터 도착',true)}],[.55,()=>{doorT=1;sfx('door')}],
   [.75,()=>{ex.g.visible=true;walkIn(ex,new V3(EX,0,Z),new V3(.6,0,.05),.75,()=>{ex.g.rotation.y=-.6})}],
   [1.3,()=>{look=.35;bow=.32;B.expr.mode='happy';faceDirty=true;shout('상무님~! 여긴 어쩐 일로…',1.5);sfx('pop')}],
   [2.6,()=>{bow=0;walkIn(ex,ex.g.position.clone(),new V3(.62,0,.5),.45,()=>{ex.g.rotation.y=1.5})}],[2.75,()=>{look=.6}],
   [3.55,()=>{exSay('삼촌 왔다~ 밥은 먹었니?',1700);sfx('heal')}],
   [4.6,()=>{look=0;B.expr.mode='scared';fv='o';faceDirty=true;burst(headPt(),'drop',10,1.4);shout('…조카분이세요…?',1.3);skHit(d*.2,'뜨끔!',0,1)}],
   [5.9,()=>{ex.g.rotation.y=-.7;exSay('다 들었어. 시안 30개?',1500);sfx('board')}],
   [7.1,()=>{fv='cry';flinch=1.2;faceDirty=true;shout('전 그냥 일한 건데요ㅠ',1.3)}],
   [8.2,()=>{exSay('정신 차려.<br>그건 일이 아니라 <em>갑질</em>이야.',1900);skHit(d*.3,'팩폭!!',1,1)}],
   [9.3,()=>{card()}],[10.0,()=>{skHit(d*.3,'인턴 강등!',1,1)}],
   [10.4,()=>{doorT=0;sink=a;fv='x';faceDirty=true;shout('…인턴…이요…?',1.2)}]],11.1]},
 enlight(d){if(!skPrev){usedEnl=true;enlDone=true}let a=0,slump=0,sage=null,sgA=-1,sgOut=-1,beads=null,shine=null,sun=null,vx=0,mt=null,mtA=-1,robe=null,pray=0,mok=-1;const hg=B.hairG;
  skCam=()=>{const k=clamp((1.3-C.aspect)/.8,0,1);return {p:new V3(-.3*k,.2*k,1.6*k),l:new V3(-.3*k,.1*k,0)}};
  const notif=(ic,tx,i)=>{const e=skDom('<i>'+ic+'</i><span>'+tx+'</span>','skal');const r=stage.getBoundingClientRect(),hb=$('#hud').getBoundingClientRect().bottom-r.top;e.style.top=(hb+8+i*50)+'px';sfx('notif');buzz(40);slump=Math.min(1,slump+.2);skHit(d*.05,pick(['헉','아놔','왜!','하…','으악']),0,1);return e};
  const caps=[];const cap=(s,life,cls)=>{const e=skDom(s,'skcap'+(cls?' '+cls:''));caps.push(e);setTimeout(()=>e.remove(),life);return e};
  let slS=0,armCol=null,tSave=null,palms=null,hipHide=[],armX=[];const _pa=new V3(),_pb=new V3();skPose=()=>{B.body.rotation.x+=slS*.32;if(pray){for(let i=0;i<2;i++){const s_=i?1:-1;setArm(B,i,-1.3,s_*.35,-1.7,s_*-1.1)}if(palms){B.g.updateMatrixWorld(true);B.hd[0].getWorldPosition(_pa);B.hd[1].getWorldPosition(_pb);_pa.add(_pb).multiplyScalar(.5);palms.position.copy(B.g.worldToLocal(_pa));palms.position.y-=palms.userData.dy;palms.position.z+=palms.userData.dy*.6}}};
  const mkPalms=()=>{const hr=B.handM[0].geometry.parameters.radius,g=new THREE.Group();for(const s of [-1,1]){const p=part(capsule(hr*.55,hr*1.3),SKIN,{ol:.012});p.scale.set(.62,1,1);p.position.set(s*hr*.33,hr*.55,0);p.rotation.z=-s*.1;g.add(p);for(let k=0;k<3;k++){const f=part(capsule(hr*.12,hr*.5),SKIN,{ol:0});f.position.set(s*hr*.5,hr*(.95-k*.34),hr*.38);f.rotation.z=-s*.14;g.add(f)}}g.userData.dy=hr*.55;return g};
  addFx(null,dt=>{a+=dt;slS=lerp(slS,slump,Math.min(1,dt*6));
   if(sage){const k=a-sgA;if(sgOut>=0){const q=a-sgOut;sage.position.y+=dt*(2+q*4);sage.position.x-=dt*.6;if(q>1.2){S.remove(sage);sage=null}}else{sage.position.x=k<1.1?lerp(-3.6,-.78,ease(Math.min(1,k/1.1))):sage.position.x;sage.position.y=.55+Math.sin(a*2)*.06+(k<1.1?(1-k/1.1)*1.6:0)}}
   vx=lerp(vx,sage&&sgOut<0?.38:0,Math.min(1,dt*4));B.g.position.x=vx;
   if(mt){const k=Math.min(1,(a-mtA)/.6),u=mt.userData;u.bg.material.opacity=k;u.gd.material.opacity=k*.95}
   if(mok>=0&&a<15.2&&Math.floor((a-mok)*2.2)!==Math.floor((a-mok-dt)*2.2)){sfx('tick');const [x,y]=scr(B.headG.localToWorld(new V3(B.R0*1.4,-B.R0*.6,0)));pop('똑',x,y,'pow mok')}
   if(a>9.9&&a<11.8&&Math.floor(a*7)!==Math.floor((a-dt)*7))for(const sx of [-1,1])burst(B.headG.localToWorld(new V3(sx*B.R0*.35,B.R0*.05,B.R0*.9)),'drop',2,.9,{g:3});if(a>9.9&&a<11.8){fv='cry';flinch=Math.max(flinch,.5)}
   if(a<22.1)return true;cleanup();return false});
  const monkOff=()=>{if(beads){beads.parent&&beads.parent.remove(beads);beads=null}if(shine){B.head.remove(shine);shine=null}if(robe){B.g.remove(robe);robe=null}if(mt){S.remove(mt);mt=null}if(room)room.visible=true;pray=0;if(armCol){B.armM.forEach((m,i)=>m.material.color.setHex(armCol[i]));armCol=null}(B.cuff||[]).forEach(c=>c.visible=true);B.noCuff=false;B.hd.forEach(h=>h.visible=true);hipHide.forEach(c=>c.visible=true);hipHide=[];armX.forEach(([m,c])=>{if(c==null)m.visible=true;else m.material.color.setHex(c)});armX=[];if(palms){B.g.remove(palms);palms=null}if(B.tag&&tSave)B.tag.visible=true;if(tSave){const tm=B.torso.material;tm.map=tSave.map;tm.color.setHex(tSave.col);tm.needsUpdate=true;B.legM.forEach((m,i)=>m.material.color.setHex(tSave.leg[i]));B.tie.visible=tSave.tie;if(B.card)B.card.visible=tSave.card;tSave=null}mok=-1};
  const cleanup=()=>{monkOff();hg.visible=true;if(sage)S.remove(sage);if(sun)B.head.remove(sun);if(B.glasses)B.glasses.visible=true;if(B.phone&&B.phone.userData.enl){B.phone.visible=B.phone.userData.enl0;delete B.phone.userData.enl}B.g.position.x=0;slump=0;caps.forEach(e=>e.remove())};
  const sgSay=(html,life)=>{const p=sage.getWorldPosition(new V3());return skSay('<b class="who">⛰️ 산신령</b>'+html,p.clone().add(new V3(0,1.95,0)),life,'say sage',p.clone().add(new V3(0,1.65,0)))};
  const toMonk=()=>{flash(.7,'#ffffff');mt=mkMountBg();S.add(mt);mtA=a;mt.userData.rock.visible=true;sgOut=a;tint(0,0);
   B.g.updateMatrixWorld(true);const hp=B.g.worldToLocal(B.headG.getWorldPosition(new V3())),R0=B.R0,ny=hp.y-R0*.85;
   const bx=torsoBox(),sc=B.g.scale.x,hw=(bx.max.x-bx.min.x)/2/sc,zr=clamp((bx.max.z-bx.min.z)/(bx.max.x-bx.min.x),.6,1),zc=((bx.max.z+bx.min.z)/2-B.g.position.z)/sc,top=(bx.max.y-B.g.position.y)/sc;
   robe=new THREE.Group();const sk0=top*.46;let rx=0,rz=0,zm=0,zn=0;{const ps=B.torso.geometry.attributes.position,v=new V3();B.torso.updateMatrixWorld(true);for(let i=0;i<ps.count;i++){v.fromBufferAttribute(ps,i);B.torso.localToWorld(v);B.g.worldToLocal(v);if(Math.abs(v.y-sk0)<.05){rx=Math.max(rx,Math.abs(v.x));zm=Math.max(zm,v.z);zn=Math.min(zn,v.z)}}}if(rx<.05)rx=hw*.9;const rzr=clamp((zm-zn)/2/rx,.6,1.05),zc2=(zm+zn)/2,fl=Math.max(rx*1.2,hw*1.08);const pts=[[.001,sk0+.06],[rx*.97,sk0+.06],[rx*1.04,sk0],[rx*1.1,sk0*.6],[fl*.96,sk0*.25],[fl,.01]].map(([x,y])=>new V2(x,y)).reverse();const rb=part(new THREE.LatheGeometry(pts,40),0x7d838a,{ol:.014});rb.scale.z=rzr;rb.position.z=zc2;robe.add(rb);const sash=part(new THREE.TorusGeometry(rx*1.04,.028,8,40),0x5b6168,{ol:.006});sash.rotation.x=Math.PI/2;sash.scale.y=rzr;sash.position.set(0,sk0+.005,zc2);robe.add(sash);armX=[];B.sh.forEach(g=>g.traverse(m=>{if(!m.isMesh||!m.visible)return;if(m.geometry.type==='TorusGeometry'){m.visible=false;armX.push([m,null])}else if(m.geometry.type==='SphereGeometry'&&m.parent===g){armX.push([m,m.material.color.getHex()]);m.material.color.setHex(0x7d838a)}}));hipHide=[];B.hips.children.forEach(c=>{if(c.isMesh&&c.visible&&(c===B.pelvis||c.geometry.type==='TorusGeometry'||c.geometry.type==='BoxGeometry')){c.visible=false;hipHide.push(c)}});
   armCol=B.armM.map(m=>m.material.color.getHex());B.armM.forEach(m=>m.material.color.setHex(0x7d838a));(B.cuff||[]).forEach(c=>c.visible=false);B.noCuff=true;
   {const tm=B.torso.material;tSave={map:tm.map,col:tm.color.getHex(),leg:B.legM.map(m=>m.material.color.getHex()),tie:B.tie.visible,card:B.card?B.card.visible:false};tm.map=null;tm.color.setHex(0x7d838a);tm.needsUpdate=true;B.tie.visible=false;if(B.card)B.card.visible=false;if(B.tag)B.tag.visible=false;B.hd.forEach(h=>h.visible=false);palms=mkPalms();B.g.add(palms);B.legM.forEach(m=>m.material.color.setHex(0x6d7379))}
   B.g.add(robe);if(room)room.visible=false;pray=1;B.expr.mode='happy';fv=null;faceDirty=true;slump=0;mok=a;sfx('bell')};
  return [[[0,()=>{sfx('notif');toast(withName('빌런에게 시련이 찾아왔다…'),true);tint('#5d6b80',.5)}],
   [.4,()=>notif('🏠','관리실: 윗집 누수로 집에 물이 새요',0)],[1.0,()=>{notif('🐶','강아지가 배탈이 났어요',1);rainCloud(4.2);fv='o';faceDirty=true}],
   [1.6,()=>notif('🚗','차가 견인되었습니다',2)],[2.2,()=>notif('📉','보유 주식 -40%',3)],[2.8,()=>{notif('📶','와이파이 연결이 끊겼습니다',4);B.expr.mode='scared';fv='cry';faceDirty=true}],
   [3.6,()=>{$$('.skal').forEach(e=>{e.classList.add('out');setTimeout(()=>e.remove(),450)});shout('나한테… 왜 이런 일이…',1.8);sfx('boo')}],
   [5.0,()=>{tint('#fff1b8',.55);sage=mkSage();sage.position.set(-3.6,.55,-.2);S.add(sage);sgA=a;sfx('bell');sfx('heal');const r=stage.getBoundingClientRect();pop('산신령 등장',r.width*.5,r.height*.28,'pow')}],
   [6.3,()=>{sgSay('일하면서 상처 준 사람이<br>없느냐?',1700)}],
   [7.7,()=>{shout('전 그냥 일한 건데요…',1.3)}],
   [8.8,()=>{sgSay('남에게 상처 주면서<br><em>행복하길</em> 바라느냐?',1900);skHit(d*.2,'깨달음…',1,1)}],
   [10.0,()=>{hg.visible=false;hairFly();sfx('pop');sfx('whoosh');shine=new THREE.Mesh(new THREE.CircleGeometry(B.R0*.16,20),basic(0xffffff,{transparent:true,opacity:.7,depthWrite:false}));shine.position.set(-B.R0*.25,B.R0*.78,B.R0*.55).normalize().multiplyScalar(B.R0*1.02);shine.quaternion.setFromUnitVectors(new V3(0,0,1),shine.position.clone().normalize());shine.scale.set(1.5,.6,1);B.head.add(shine);
     beads=mkBeads(B.R0);B.headG.add(beads);fv='cry';flinch=2.4;B.expr.mode=null;faceDirty=true;burst(headPt(),'star',18,2.4);skHit(d*.25,'득도!!',1,1);slump=.3}],
   [10.15,()=>{cap('네가 한 짓에 <br><em>몇 배로</em> 돌려받는다',2000,'karma')}],
   [10.6,()=>{shout('제가… 잘못했습니다',1.05)}],
   [11.9,()=>{toMonk();cap('깊은 산속에서 도를 닦았다…',1800,'top')}],
   [13.8,()=>{cap(withName('그렇게 빌런은 새사람이 되었다…',htmlEsc(displayName())),1500,'top')}],
   [15.4,()=>{setDark(1);cap('📅 3일 후, 다시 회사…',2000);sfx('tick')}],
   [15.8,()=>{monkOff();hg.visible=true;sun=sunGlasses();if(B.glasses)B.glasses.visible=false;if(B.phone){B.phone.userData.enl=1;B.phone.userData.enl0=B.phone.visible;B.phone.visible=true}B.expr.mode='smug';fv=null;faceDirty=true}],
   [17.4,()=>{setDark(0);sfx('notif');shout('여보세요~ 시안 30개 되죠?^^',1.9)}],
   [19.0,()=>{cap('…역시 제 버릇 개 못 준다',1300,'top');skHit(d*.35,'역시나…',1,1)}],
   [20.4,()=>{tint('#2a2340',.35);sfx('boo');shake=.3;cap('큰 화로 돌아올 테니 <br><em>긴장해라</em>',1600,'karma')}],[21.9,()=>tint()]],22.2]}
};
function skEnd(sk){twT=Math.round(twT/(Math.PI*2))*Math.PI*2;spinT=Math.round(spinT/(Math.PI*2))*Math.PI*2;const r=stage.getBoundingClientRect();pop('도파민 대폭발!!',r.width*.5,r.height*.3,'pow huge');pop('총 -'+Math.round(skDmg/HPM*100)+'%',r.width*.5,r.height*.42,'pow dmg');fanfare();sfx('cheer');flash(.6,'#ffe9f5');
 for(let i=0;i<4;i++)setTimeout(()=>burst(new V3(rnd(-1.8,1.8),3.6,rnd(-.5,1)),'conf',40,0,{v:new V3(0,-.4,0),g:1.2,l:2.6,spread:1.6}),i*160)}
function useDop(fid,prev){if(state!=='play'||(!prev&&dop<100)||counter)return;skPrev=!!prev;if(!prev){dop=0;$('#dopB').classList.remove('on')}endCharge(true);
 const r=Math.random(),adP=isAd()?SK_AD.filter(s=>s.id!==lastSk&&(s.id!=='enlight'||!usedEnl)):[],pool=SK.filter(s=>s.id!==lastSk),rare=pool.filter(s=>s.r==='희귀'),com=pool.filter(s=>s.r==='일반'),leg=pool.filter(s=>s.r==='전설');
 const pk=arr=>{const un=arr.filter(x=>!dexS.includes(x.id));return pick(un.length?un:arr)};const r2=Math.random(),adL=adP.filter(s=>s.r==='전설'),adR=adP.filter(s=>s.r!=='전설');const sk=fid?SK.concat(SK_AD).find(x=>x.id===fid):adP.length&&r2<.5?(adL.length&&(r2<.14||!adR.length)?adL[0]:pk(adR)):r<.06&&leg.length?pk(leg):r<.33&&rare.length?pk(rare):pk(com);if(!prev)lastSk=sk.id;
 state='skill';if(!prev)skills++;regen=false;const isNew=!prev&&!dexS.includes(sk.id);if(isNew){dexS.push(sk.id);LS.set('vp-dex',dexS)}
 const c=$('#cut');c.className='on '+(sk.r==='희귀'?'rare':sk.r==='전설'?'legend':'');$('#cutR').textContent=sk.r+(prev?' · 미리보기 (체력은 안 깎여요)':isNew?' · NEW 도감 등록':'');$('#cutN').textContent=sk.n;$('#cutI').innerHTML=sk.ic;
 const band=c.querySelector('.band');band.style.animation='none';void band.offsetWidth;band.style.animation='';
 sfx('cut');buzz([40,40,80]);npcs.forEach(n=>n.cheer=3.5);hud();
 skDmg=0;stage.classList.add('skilling');timeline([[1.25,()=>{c.className='';const [ev,dur]=SKF[sk.id](HPM*(sk.r==='전설'?.16:sk.r==='희귀'?.12:.09));timeline(ev,dur,()=>{setDark(0);skPose=null;skCam=null;bgS(1,1,1);B.g.rotation.x=0;B.g.position.y=0;stunT=Math.max(stunT,2);fv=fv||'cry';flinch=Math.max(flinch,1.6);faceDirty=true;stage.classList.remove('skilling');skEnd(sk);if(skPrev){skPrev=false;toast(dexS.includes(sk.id)?'미리보기라 체력은 그대로예요':'미리보기 끝! 진짜로 터뜨려야 도감에 등록돼요',true)}B.g.visible=true;B.g.position.set(0,0,0);B.g.rotation.z=0;if(state!=='skill')return;if(pendKO||hp<=0){pendKO=false;state='play';ko()}else{state='play';lastHit=t;updPhase();if(cNext<cMarks.length&&hp/HPM<=cMarks[cNext])queueCounter()}})}]],1.3)}
