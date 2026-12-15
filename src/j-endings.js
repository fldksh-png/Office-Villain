
/* ================= endings ================= */
let endObjs=[],endTL=null,endT=0,forceEnd=null;
const keep=o=>{endObjs.push(o);return o};
function eAdd(o){S.add(o);return keep(o)}
function eActor(kind){const a=actor(kind);keep(a.g);return a}
function chooseEnding(){if(forceEnd)return forceEnd;const d=new Date(),day=d.getDay(),h=d.getHours(),R=Math.random;
 if(isAd()){if(enlDone)return 'adgood';if(cWon>=cMarks.length)return 'adcut';if(R()<.6)return 'adrebel'}
 /* hidden endings: likely when their condition is met, never guaranteed, so the pool stays varied */
 const rec=LS.get('vp-rec',[]),ok=id=>!rec.includes(id);
 if(finisher==='resign'&&ok('boss')&&R()<.45)return 'boss';
 if(cLost>=cMarks.length&&ok('victim')&&R()<.3)return 'victim';
 if(cWon>=cMarks.length&&ok('kaltoe')&&R()<.3)return 'kaltoe';
 if(usedMom&&ok('mom')&&R()<.4)return 'mom';
 if(((day===0&&h>=18)||(day===1&&h<4))&&ok('dream')&&R()<.25)return 'dream';
 const pool=EN.filter(e=>e.r!=='히든'&&e.id!=='mom');const rare=R()<.42;let l=pool.filter(e=>e.r===(rare?'희귀':'일반'));
 {const l2=l.filter(e=>ok(e.id));if(l2.length)l=l2}
 const fresh=l.filter(e=>!dexE.includes(e.id));if(fresh.length&&R()<.7)l=fresh;return pick(l).id}
let lastEnd=LS.get('vp-last','');
function cap(e){const c=$('#cap');$('#capR').textContent=e.r+' 엔딩';$('#capR').className=e.r==='희귀'?'rare':e.r==='히든'?'hidden':'';$('#capN').textContent=e.n;$('#capD').textContent=withName(e.d);c.classList.remove('on');void c.offsetWidth;c.classList.add('on')}
function vStand(){restPose(B);B.expr.ko=false;B.expr.mode='cry';faceDirty=true;B.flag.visible=false;B.g.rotation.set(0,0,0);B.g.position.set(0,0,0);B.g.visible=true}
function vWalk(to,dur,after){const from=B.g.position.clone();const d=to.clone().sub(from);let a=0;B.g.rotation.y=Math.atan2(d.x,d.z);
 addFx(null,dt=>{a+=dt;const k=Math.min(1,a/dur);B.g.position.lerpVectors(from,to,k);walkPose(B,a*10,.5);if(k<1)return true;if(after)after();return false})}
function mkCloud(){const g=new THREE.Group();[[0,0,.3],[.25,.05,.22],[-.25,.04,.22],[.1,.18,.2]].forEach(([x,y,r])=>at(part(SP(r,14,10),0x6d7485,{ol:.012}),x,y,0,g));return g}
function mkPenguin(){const g=new THREE.Group();const b=part(SP(.28,18,14),0x1b1b1b,{ol:.012});b.scale.set(1,1.35,.95);at(b,0,.38,0,g);const bl=part(SP(.2,16,12),0xffffff,{ol:0});bl.scale.set(1,1.3,.6);at(bl,0,.36,.12,g);
 for(const s of [-1,1]){at(new THREE.Mesh(SP(.035,8,6),basic(0xffffff)),s*.08,.6,.22,g);at(new THREE.Mesh(SP(.018,8,6),basic(0x1b1b1b)),s*.08,.6,.25,g);const f=part(SP(.08,10,8),0xffa31a,{ol:.008});f.scale.set(1,.3,1.6);at(f,s*.1,.02,.08,g);const w=part(SP(.09,10,8),0x1b1b1b,{ol:.008});w.scale.set(.4,1.4,.8);at(w,s*.27,.38,0,g)}
 const bk=part(new THREE.ConeGeometry(.05,.12,8),0xffa31a,{ol:.006});bk.rotation.x=Math.PI/2;at(bk,0,.54,.27,g);return g}
function mkUFO(){const g=new THREE.Group();const d=part(SP(1,32,16),0xb9c2cc,{ol:.02});d.scale.set(1.3,.28,1.3);g.add(d);const dm=part(SP(.5,24,16),0x9fe3ff,{ol:.014,mo:{transparent:true,opacity:.8}});at(dm,0,.22,0,g);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;at(new THREE.Mesh(SP(.07,8,6),basic(i%2?0xffd23f:0xff4fa3)),Math.cos(a)*1.05,-.05,Math.sin(a)*1.05,g)}
 const beam=new THREE.Mesh(CY(.5,1.1,4.2,24,1,true),basic(0xfff6a0,{transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));beam.position.y=-2.2;g.add(beam);g.userData.beam=beam;return g}
function mkRobot(){const g=new THREE.Group();at(part(BX(.7,.8,.5),0xb9c2cc,{ol:.016}),0,1.0,0,g);const hd=part(BX(.62,.5,.5),0xdfe5ea,{ol:.016});at(hd,0,1.72,0,g);
 const sc=new THREE.Mesh(new THREE.PlaneGeometry(.5,.34),basic(0xffffff,{map:(()=>{const c=cvs(256,170),x=c.getContext('2d');x.fillStyle='#14202a';x.fillRect(0,0,256,170);x.fillStyle='#4dffa0';x.fillRect(58,50,34,34);x.fillRect(164,50,34,34);x.fillRect(70,116,116,12);return ctex(c)})()}));sc.position.set(0,1.72,.26);g.add(sc);
 at(part(CY(.015,.015,.25,6),0x777777,{ol:0}),0,2.08,0,g);at(new THREE.Mesh(SP(.05,8,6),basic(0xff3b30)),0,2.22,0,g);for(const s of [-1,1]){at(part(capsule(.08,.45),0x9aa3ad,{ol:.012}),s*.45,1.05,0,g);at(part(capsule(.1,.5),0x9aa3ad,{ol:.012}),s*.18,.35,0,g)}
 const tag=new THREE.Mesh(new THREE.PlaneGeometry(.5,.14),basic(0xffffff,{map:textTex(['AI 부장'],200,56,'#2f6fd6','#ffffff','900 34px '+FONT)}));tag.position.set(0,1.15,.26);g.add(tag);return g}
function banner(txt,col,w=2.4){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.PlaneGeometry(w,.5),basic(0xffffff,{map:textTex([txt],520,108,col||'#e8251a','#ffffff','900 64px '+FONT),side:THREE.DoubleSide}));g.add(p);for(const s of [-1,1]){const r=new THREE.Mesh(CY(.008,.008,2,4),toon(0x777777));r.position.set(s*w*.45,1.25,0);g.add(r)}return g}
function coupons(n){for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.26,.14),basic(0xffffff,{map:pick(CPT),side:THREE.DoubleSide}));m.position.set(rnd(-1.8,1.8),rnd(3,4.5),rnd(-.5,1));m.rotation.set(rnd(6),rnd(6),rnd(6));eAdd(m);toDebris(m,new V3(rnd(-.3,.3),-.3,rnd(-.2,.2)),.004,{fl:1,lay:'flat'})}}
const CPT=['아메리카노 1잔','커피 쿠폰','라떼 무료'].map(s=>textTex([s],200,108,'#ffe066','#6b3f2a','800 30px '+FONT));
const EF={
 adrebel(){const bn=banner('환영! 신입 막내','#2f6fd6',2.4);bn.position.set(0,5,-.3);eAdd(bn);let a=0;addFx(bn,dt=>{a+=dt;bn.position.y=Math.max(2.75,5-a*5);return a<1});
  const stack=new THREE.Group();eAdd(stack);stack.position.set(.85,0,.35);B.expr.mode='shock';faceDirty=true;const NS=i=>Math.min(i,npcs.length-1);
  return [[[0,()=>{sfx('bell');toast(withName('빌런이 대행사에 입사했습니다'),true)}],[1.0,()=>{npcs.forEach(n=>n.cheer=3);sfx('cheer');npcSay(NS(0),'막내 왔다~ 환영해요!',1.4)}],
   [2.5,()=>{npcSay(NS(1),'시안 30개 오늘까지요~',1.9);sfx('notif')}],
   [2.7,()=>{let b=0;addFx(stack,dt=>{b+=dt;if(stack.children.length<14&&Math.random()<.5){const p=part(BX(.5,.06,.36),pick([0xffffff,0xfff1b8]),{ol:.006});p.position.y=.04+stack.children.length*.07;p.rotation.y=rnd(-.25,.25);stack.add(p);sfx('paper')}return b<3})}],
   [3.6,()=>{B.expr.mode='cry';faceDirty=true;shout('…바로 가능합니다…',2)}],[4.8,()=>{const r=stage.getBoundingClientRect();pop('을의 반란!',r.width*.5,r.height*.25,'pow')}]],6.2]},
 adcut(){B.expr.mode='smug';faceDirty=true;const NS=i=>Math.min(i,npcs.length-1);
  return [[[.1,()=>{shout('저희… 다시 생각해 볼게요^^',1.9)}],[1.9,()=>{npcSay(NS(1),'네, 저희가 먼저 거절합니다 🙂',2.2);sfx('notif')}],
   [3.1,()=>{const e=document.createElement('div');e.className='skstamp stwin';e.innerHTML='<b>계약 해지</b><b>통보 완료</b>';stage.appendChild(e);setTimeout(()=>e.remove(),1500);sfx('stamp');shake=.35;B.expr.mode='shock';B.expr.pale=true;faceDirty=true}],
   [4.4,()=>{shout('네…? 저희가 갑인데요…?',1.8);npcs.forEach(n=>n.cheer=3);sfx('cheer')}]],6.4]},
 adgood(){B.expr.mode='happy';faceDirty=true;const NS=i=>Math.min(i,npcs.length-1);
  return [[[0,()=>{toast(withName('빌런이 입을 열었다…'),true)}],[.9,()=>{shout('…수고하셨습니다',2);const l=new THREE.SpotLight(0xfff1b8,1.4,8,.45,.5);l.position.set(0,4,1);l.target=B.g;eAdd(l);jingle('hero')}],
   [2.2,()=>{npcs.forEach(n=>n.gasp=3);sfx('boo');npcSay(NS(0),'사람이 됐구나!',1.1)}],[3.3,()=>{npcSay(NS(1),'수고했다는 말을 하다니!',1.1);npcs.forEach(n=>n.cheer=3);sfx('cheer')}],
   [4.4,()=>npcSay(NS(2),'…잘못 들었나?',1.1)],[5.5,()=>npcSay(NS(0),'당신 누구야? 그런 말 처음 들어',1.5)]],7.3]},
 audit(){const a1=eActor('agent'),a2=eActor('agent');B.expr.mode='scared';faceDirty=true;
  walkIn(a1,new V3(-4,0,.3),new V3(-.98,0,0),1.1,()=>{a1.g.rotation.y=Math.PI/2;setArm(a1,1,-1.2,-.3,-.4)});walkIn(a2,new V3(4,0,.3),new V3(.98,0,0),1.1,()=>{a2.g.rotation.y=-Math.PI/2;setArm(a2,0,-1.2,.3,-.4)});
  return [[[.2,()=>sfx('step')],[1.3,()=>{npcSay(0,'감사팀이다…',1.6);shout('저, 저는 아무것도 몰라요!',1.8);setArm(B,0,-.5,-.6,-.2);setArm(B,1,-.5,.6,-.2)}],[1.6,()=>{toast('“감사팀입니다. 같이 가시죠…”',true)}],
   [2.8,()=>{const go=new V3(-5,0,.4);[a1,a2].forEach(a=>{let b=0;const f=a.g.position.clone();addFx(null,dt=>{b+=dt;a.g.rotation.y=-Math.PI/2;a.g.position.copy(f).lerp(go.clone().add(new V3(f.x>0?.98:-.98,0,0)),Math.min(1,b/2.2));walkPose(a,b*9,.45);return b<2.2})});vWalk(new V3(-5,0,.4),2.2)}]],5.4]},
 labor(){const ins=eActor('inspector');const doc=new THREE.Mesh(new THREE.PlaneGeometry(.32,.44),basic(0xffffff,{map:textTex(['출석요구서','근로감독관'],200,280,'#ffffff','#1b1b1b','800 30px '+FONT),side:THREE.DoubleSide}));
  walkIn(ins,new V3(4,0,.6),new V3(.95,0,.25),1.2,()=>{ins.g.rotation.y=-1.2;setArm(ins,0,-1.45,.1,-.15);ins.hd[0].add(doc);doc.position.set(0,-.15,.05);doc.rotation.set(0,Math.PI/2,0)});
  return [[[1.4,()=>{toast('“근로기준법 위반 신고 접수됐습니다.”',true);sfx('leave');B.expr.mode='shock';faceDirty=true}],[2.4,()=>{shout('그… 그건 관행이었는데…',1.8);B.expr.mode='cry';faceDirty=true}],
   [3.4,()=>{restPose(ins);walkIn(ins,ins.g.position.clone(),new V3(5,0,.3),2.2);setTimeout(()=>vWalk(new V3(5,0,.5),2.4),300)}]],5.6]},
 box(){const bx=new THREE.Group();at(part(BX(.6,.36,.4),0xc9965a,{ol:.012}),0,0,0,bx);const pg=new THREE.Group();at(pg,.12,.18,0,bx);at(part(CY(.07,.05,.12,10),0xd9734a,{ol:.008}),0,0,0,pg);for(let k=0;k<4;k++){const l=leaf(0x4f9e5b,.08,.06);l.position.set(Math.sin(k*1.6)*.04,.1+k*.02,Math.cos(k*1.6)*.04);l.rotation.set(1.2,k,0);pg.add(l)}
  at(mug(0xffffff),-.15,.2,.05,bx);at(part(BX(.14,.18,.02),0xf3c33b,{ol:.006}),-.05,.22,-.1,bx).rotation.z=.2;B.body.add(bx);bx.position.set(0,.45,.55);keep(bx);B.ch.hold=true;setArm(B,0,-1.15,.15,-.9);setArm(B,1,-1.15,-.15,-.9);
  const cl=mkCloud();eAdd(cl);skyMode='rain';drawSky();sfx('rain');jingle('sad');let a=0;
  addFx(cl,dt=>{a+=dt;cl.position.copy(B.headG.localToWorld(new V3(0,.95,0)));if(Math.random()<.7)burst(cl.position.clone().add(new V3(rnd(-.3,.3),-.15,rnd(-.2,.2))),'drop',1,0,{mat:'water',v:new V3(0,-3,0),vr:.05,g:4,l:.5});return a<8});
  return [[[1,()=>{shout('…그동안 고마웠다',2)}],[2.2,()=>{vWalk(new V3(-5,0,.4),3.2);npcSay(2,'(안녕히…)',1.6)}]],5.6]},
 promo(){const bn=banner('축 영전','#e8251a');bn.position.set(0,5,-.2);eAdd(bn);const beam=new THREE.Mesh(CY(.6,.9,6,24,1,true),basic(0xfff6a0,{transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));beam.position.y=3;eAdd(beam);B.expr.mode='happy';faceDirty=true;let a=0;
  addFx(bn,dt=>{a+=dt;bn.position.y=lerp(bn.position.y,3.05,dt*5);beam.material.opacity=Math.min(.4,a*.3);if(a>1.6){B.g.position.y+=dt*(a-1.4)*1.6;B.g.rotation.y+=dt*2}return a<6});
  return [[[.4,()=>{sfx('bell');fanfare()}],[1.2,()=>{shout('드디어 위층으로 간다~!',2)}],[2.3,()=>{npcs.forEach(n=>n.cheer=4);sfx('cheer');npcSay(1,'다행이다…',2)}],[3.6,()=>{npcSay(0,'(위층 사람들 화이팅)',1.8)}]],5.6]},
 sorry(){let a=0;B.expr.mode='cry';faceDirty=true;addFx(null,dt=>{a+=dt;const k=Math.min(1,a/.6);B.hips.position.y=lerp(.8,.42,k);B.legG.forEach(g=>g.rotation.x=lerp(0,-1.5,k));B.body.rotation.x=lerp(0,.4+Math.max(0,Math.sin(a*4))*.25,k);setArm(B,0,-.5,.4,-.6);setArm(B,1,-.5,-.4,-.6);return a<6});
  return [[[.5,()=>{shout('죄송합니다!! 제가 다 잘못했습니다!!',2.2);sfx('boom')}],[1.4,()=>{coupons(30);sfx('paper');toast('커피 쿠폰이 하늘에서…',true)}],[2.6,()=>{coupons(20);npcs.forEach(n=>n.cheer=3);npcSay(2,'쿠폰 득템!',1.6)}],[3.6,()=>{shout('아메리카노 한 잔씩 드세요…',2)}]],5.4]},
 mom(){const m=eActor('mom');face(m,{mode:'smug'});B.expr.mode='cry';faceDirty=true;let ph=0,a=0,mx0=0;
  B.g.rotation.y=-.35;walkIn(m,new V3(-4.6,0,.45),new V3(-1.5,0,.05),1.05,()=>{m.g.rotation.y=Math.PI/2;ph=1;a=0;sfx('slap')});
  addFx(null,dt=>{a+=dt;if(ph===1){const w=Math.sin(a*18)*.06;setArm(m,0,-2.15+w,0,-.15);setArm(m,1,-.2,.15,-.5);m.body.rotation.z=-.05;
     B.headG.rotation.z=.22+w*1.5;B.body.rotation.z=.08;B.g.rotation.z=Math.min(.16,a*.6);B.hips.position.y=.84+Math.abs(Math.sin(a*9))*.03;B.g.rotation.y=-.35;return true}
    if(ph===2){const k=a;m.g.position.x=mx0-k*1.7;m.g.rotation.y=-Math.PI/2;walkPose(m,k*11,.5);setArm(m,1,1.1,.35,-.05);m.body.rotation.z=0;
     B.g.position.set(m.g.position.x+1.4,0,m.g.position.z+.1);B.g.rotation.set(0,-.55,.16);walkPose(B,k*13,.32);B.headG.rotation.set(0,.25,.38+Math.sin(k*13)*.05);B.body.rotation.set(.12,0,.14);
     B.hips.position.y=.84+Math.abs(Math.sin(k*13))*.05;if(Math.floor(k*6)!==Math.floor((k-dt)*6))sfx('step');return k<3.4}return true});
  return [[[1.15,()=>{toast('“너 회사에서 이러고 다니니?!”',true);shout('아야야… 엄마 아파 아파!',1.8)}],[2.1,()=>npcSay(0,'(귀 잡혔다…)',1.4)],[2.6,()=>{ph=2;a=0;mx0=m.g.position.x;toast('“집에 가서 얘기해!”',true)}],[3.5,()=>{shout('엄마 나 회의 있는데…!',1.6)}],[3.9,()=>{npcs.forEach(n=>n.cheer=3);npcSay(1,'어머님 최고…',1.8)}]],5.6]},
 penguin(){skyMode='snow';drawSky();tint('#9fd6ff',.35);B.expr.mode='scared';B.expr.frozen=.7;faceDirty=true;const ps=[];
  for(let i=0;i<5;i++){const p=mkPenguin();p.scale.setScalar(1.35);eAdd(p);p.position.set(4+i*.7,0,.4+(i%2)*.4);ps.push(p)}const bn=banner('환영! 남극 펭귄지사','#2f6fd6',2.6);bn.scale.setScalar(.6);eAdd(bn);
  let a=0;addFx(null,dt=>{a+=dt;ps.forEach((p,i)=>{const tx=.9+i*.55;if(a<2.2)p.position.x=lerp(4+i*.7,tx,Math.min(1,a/2));else if(a>3.2){p.position.x-=dt*1.2;p.rotation.y=-Math.PI/2}p.rotation.z=Math.sin(a*10+i)*.15;if(a<=3.2)p.rotation.y=-.55});
   bn.position.set(ps[2].position.x,1.55,ps[2].position.z);if(Math.random()<.6)burst(new V3(rnd(-3,3),3.5,rnd(-1,1.5)),'flake',1,0,{mat:'flake',v:new V3(rnd(-.2,.2),-.8,0),vr:.1,g:.2,l:4});return a<7});
  return [[[.6,()=>{sfx('quack')}],[1.8,()=>{sfx('quack');toast('“남극 지사 발령을 축하합니다”',true)}],[2.6,()=>shout('나… 나 추위 많이 타는데…',2)],[3.3,()=>{vWalk(new V3(-4,0,.6),3.4);B.g.rotation.y=-Math.PI/2}]],6]},
 ufo(){skyMode='night';drawSky();setDark(.35);const u=mkUFO();eAdd(u);u.position.set(5,6,-1);let a=0;B.expr.mode='shock';faceDirty=true;
  addFx(u,dt=>{a+=dt;u.rotation.y+=dt*2;if(a<1.2)u.position.lerpVectors(new V3(5,6,-1),new V3(0,4.2,0),ease(a/1.2));const bm=u.userData.beam;bm.material.opacity=a>1.3&&a<4?Math.min(.45,(a-1.3)):Math.max(0,bm.material.opacity-dt);
   if(a>1.8&&a<3.6){B.g.position.y+=dt*1.2;B.g.rotation.y+=dt*6}if(a>=3.6&&a<3.7)B.g.visible=false;if(a>4){u.position.x-=dt*12;u.position.y+=dt*4}return a<6});
  return [[[1.2,()=>sfx('ufo')],[1.9,()=>shout('회의 아직 안 끝났어!!',2)],[3.6,()=>{flash(.6);sfx('zap')}],[4.2,()=>{sfx('whoosh');npcs.forEach(n=>n.cheer=3);npcSay(0,'…방금 뭐였지?',1.8)}]],5.6]},
 museum(){const cs=new THREE.Group();const gl=new THREE.Mesh(BX(1.4,2.6,1.2),new THREE.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:.22,depthWrite:false}));gl.position.y=1.3;cs.add(gl);
  const ed=new THREE.LineSegments(new THREE.EdgesGeometry(BX(1.4,2.6,1.2)),new THREE.LineBasicMaterial({color:0x1b1b1b}));ed.position.y=1.3;cs.add(ed);at(part(BX(1.6,.2,1.4),0x3a2a22,{ol:.012}),0,.1,0,cs);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.36),basic(0xffffff,{map:textTex(['멸종위기종 · 꼰대','(서식지: 회의실)'],360,108,'#f6f0e0','#1b1b1b','800 30px '+FONT)}));pl.position.set(0,.4,.62);cs.add(pl);
  eAdd(cs);cs.position.y=6;let a=0;B.expr.mode='shock';faceDirty=true;addFx(cs,dt=>{a+=dt;cs.position.y=Math.max(0,6-a*a*14);return a<1});
  const ev=[[.7,()=>{sfx('stamp');shake=.3}],[1.2,()=>shout('여, 여기서 꺼내줘!',1.8)]];for(let i=0;i<7;i++)ev.push([1.8+i*.42,()=>{flash(.7);sfx('camera');npcs[i%3]&&(npcs[i%3].cheer=1)}]);ev.push([3.2,()=>npcSay(1,'실물 처음 봐…',1.8)]);return [ev,5.4]},
 isekai(){B.expr.mode='happy';faceDirty=true;let ro=null,up=0;const y0=B.g.position.y;
  /* light pillar from the ceiling: the villain floats up and is "reborn" */
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.75,.95,7,24,1,true),basic(0xfff6c8,{transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));beam.position.set(0,3.5,0);beam.material.blending=THREE.AdditiveBlending;eAdd(beam);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1,32),basic(0xfff1a8,{transparent:true,opacity:0,depthWrite:false}));disc.rotation.x=-Math.PI/2;disc.position.y=.015;eAdd(disc);
  let a=0;addFx(beam,dt=>{a+=dt;const o=Math.min(.45,a*.7)*(a>2.4?Math.max(0,1-(a-2.4)*1.5):1);beam.material.opacity=o;disc.material.opacity=o*1.2;beam.rotation.y+=dt;
   if(up===1){B.g.position.y=Math.min(1.3,B.g.position.y+dt*.9);B.g.rotation.y+=dt*4;if(Math.random()<.5)burst(B.g.position.clone().add(new V3(rnd(-.5,.5),rnd(.5,2),0)),'star',1,.8)}
   return a<3.4});
  const sw=()=>{const el=document.createElement('div');el.className='stwin';
   el.innerHTML=`<small>[ 시스템 ]</small><b>신입사원 환생 완료</b><p>직급 : ${esc(B.rk.n)} → <em>신입사원</em></p><p>레벨 : 1 · 연봉 : 초기화</p><p>특성 : 겸손 +100</p>`;stage.appendChild(el);setTimeout(()=>el.classList.add('out'),2100);setTimeout(()=>el.remove(),2600)};
  return [[[.2,()=>{shout('어…? 몸이 가벼워…',1.4);sfx('bell')}],[.6,()=>{up=1;npcs.forEach(n=>n.gasp=2);npcSay(1,`${B.rk.n}님 떠오른다…?!`,1.4)}],
   [1.5,()=>{for(let i=0;i<3;i++)ringWave(new V3(0,.4+i*.6,0),0xffffff,8,.8);sfx('bell');shout('빛이… 보여…',1)}],
   [2.2,()=>{flash(1);sfx('boom');B.g.visible=false;B.g.position.y=y0;up=0;ro=eActor('rookie');S.add(ro.g);face(ro,{mode:'happy'});jingle('dream');
    const sp=new THREE.Group();at(part(CY(.012,.016,.16,6),0x2f9e5b,{ol:.004}),0,.08,0,sp);for(const sd of [-1,1]){const l=leaf(0x46c46a,.1,.06);l.position.set(sd*.06,.17,0);l.rotation.z=sd*.6;sp.add(l)}
    sp.position.set(0,(ro.R0||.42)*1.5,0);sp.scale.setScalar(2.4);ro.headG.add(sp);
    for(let i=0;i<14;i++)burst(new V3(rnd(-.6,.6),rnd(.5,2.2),.2),'star',1,1.4)}],
   [2.6,()=>{sw();sfx('pop')}],
   [4.8,()=>{shout('안녕하십니까!! 신입사원입니다!!',2);let b=0;addFx(null,dt=>{b+=dt;const k=b<.35?b/.35:b<1.3?1:Math.max(0,1-(b-1.3)/.35);ro.body.rotation.x=k*.85;return b<1.7})}],
   [5.6,()=>{npcSay(0,'누구…?',1.2);npcSay(2,'신입이래ㅋㅋ',1.4)}],
   [6.2,()=>{toast('이번 생엔… 좋은 상사가 되자',true)}]],7.6]},
 robot(){const r=mkRobot();eAdd(r);r.position.set(0,-2.6,0);const trap=new THREE.Mesh(new THREE.CircleGeometry(.8,32),basic(0x0d0d0d));trap.rotation.x=-Math.PI/2;trap.position.y=.012;trap.scale.setScalar(.01);eAdd(trap);let a=0;
  addFx(r,dt=>{a+=dt;if(a<.5)trap.scale.setScalar(Math.max(.01,a*2));if(a>.5&&a<1.3)B.g.position.y=-(a-.5)*4;if(a>1.3)B.g.visible=false;if(a>1.6&&a<2.6)r.position.y=lerp(-2.6,0,(a-1.6));if(a>2.6)r.position.y=0;if(a>2.8)trap.scale.setScalar(Math.max(.01,1-(a-2.8)*2));r.rotation.y=a>3?Math.sin(a*2)*.2:0;return a<6});
  return [[[.6,()=>{shout('잠깐 내 자리…!',1.4);sfx('whoosh')}],[1.8,()=>sfx('robot')],[2.8,()=>{toast('AI 부장: “모두 칼퇴하세요.”',true);sfx('robot')}],[3.4,()=>{npcs.forEach(n=>n.cheer=5);sfx('cheer');fanfare();npcSay(2,'AI 만세!!',1.8)}]],5.6]},
 slip(){skyMode='sepia';drawSky();tint('#c08a3a',.7);clockOverride=[9,0];let a=0;const bs=eActor('boss98');face(bs,{mode:'smug'});B.expr.mode='polite';faceDirty=true;
  addFx(null,dt=>{a+=dt;if(a<1.6){clockOverride=[9-Math.floor(a*30)%12,(60-Math.floor(a*600)%60)%60];drawClock()}return a<6});
  walkIn(bs,new V3(4,0,.5),new V3(1,0,.15),1.4,()=>{bs.g.rotation.y=-1.1;setArm(bs,1,-1.5,.3,-.2)});
  return [[[0,()=>{sfx('whoosh');toast('1998년으로 타임슬립!',true)}],[1.8,()=>{toast('“자네, 라떼 한 잔 타 와!”',true);let b=0;addFx(null,dt=>{b+=dt;setArm(bs,1,-1.5+Math.sin(b*14)*.25,.3,-.2);return b<3})}],[2.8,()=>{shout('네, 넵! 바로 타 오겠습니다!',2);B.expr.mode='cry';faceDirty=true}],[3.8,()=>npcSay(0,'(삐삐 울리는 소리)',1.6)]],5.6]},
 kaltoe(){clockOverride=[18,0];drawClock();let a=0;const stack=new THREE.Group();eAdd(stack);stack.position.set(.85,0,.35);
  return [[[0,()=>{sfx('alarm');toast('18:00 땡! 퇴근입니다',true)}],[.8,()=>{skyMode='night';drawSky();hemi.intensity=.22;sun.intensity=.2;npcs.forEach(n=>n.cheer=3);sfx('cheer');npcSay(2,'수고하셨습니다~!',1.6)}],
   [1.2,()=>{addFx(stack,dt=>{a+=dt;if(stack.children.length<16&&Math.random()<.4){const b=part(BX(.5,.09,.36),pick([0xffffff,0xf3c33b,0xe8251a,0x2f6fd6]),{ol:.008});b.position.y=.05+stack.children.length*.1;b.rotation.y=rnd(-.2,.2);stack.add(b);sfx('paper')}return a<4})}],
   [1.6,()=>{B.expr.mode='cry';faceDirty=true;shout('나만… 남은 거야…?',2)}],[3,()=>{const l=new THREE.SpotLight(0xfff1b8,1.4,8,.45,.5);l.position.set(0,4,1);l.target=B.g;eAdd(l);jingle('hero')}],[3.6,()=>{const r=stage.getBoundingClientRect();pop('나는 칼퇴!',r.width*.5,r.height*.25,'pow')}]],5.8]},
 boss(){const ceo=eActor('ceo');face(ceo,{mode:'smug'});const big=MK.resign();big.scale.setScalar(4);big.position.set(0,5,.5);eAdd(big);let a=0;B.expr.pale=true;B.expr.mode='shock';faceDirty=true;
  addFx(big,dt=>{a+=dt;big.position.y=Math.max(1.6,5-a*4);big.rotation.z=Math.sin(a*3)*.2;if(a>1.2){big.position.x-=dt*.5}return a<1.6});
  walkIn(ceo,new V3(4,0,.6),new V3(1.05,0,.2),1.6,()=>{ceo.g.rotation.y=-1.1;setArm(ceo,1,-1.5,.2,-.1)});
  return [[[0,()=>{sfx('resign');toast('사직서가 사장실까지 날아갔다',true)}],[1.8,()=>{sfx('stamp');toast('사장님: “둘 다 내 방으로 와.”',true);shake=.3}],[2.6,()=>{shout('사, 사장님 그게 아니라…',2)}],[3.6,()=>{npcs.forEach(n=>n.gasp=3);npcSay(1,'(사장님 처음 봐…)',1.8)}]],5.6]},
 victim(){const ex=eActor('exec');face(ex,{mode:'smug'});const rc=MK.recorder();rc.position.set(-.8,1.3,.9);eAdd(rc);B.expr.mode='cry';faceDirty=true;let a=0;addFx(rc,dt=>{a+=dt;rc.userData.led.visible=Math.floor(a*2)%2===0;rc.rotation.y=Math.sin(a)*.4;return a<6});
  walkIn(ex,new V3(4,0,.5),new V3(1.05,0,.2),1.3,()=>{ex.g.rotation.y=-1.1;let b=0;addFx(null,dt=>{b+=dt;setArm(ex,1,-1.4+Math.sin(b*16)*.25,.3,-.15);return b<4})});
  return [[[0,()=>{sfx('notif');toast('▶ 직원들이 모은 녹음 파일 재생 중…',true)}],[1.6,()=>{toast('임원: “자네 이게 무슨 소리야!!”',true);sfx('stamp')}],[2.4,()=>{shout('흑… 저도 위에서 시켜서…',2.2);B.expr.mode='cry';faceDirty=true}],[3.8,()=>npcSay(2,'빌런도 사람이었구나…',1.8)]],5.6]},
 dream(){const d=$('#dream');return [[[.2,()=>{d.innerHTML='따르르릉!!';d.classList.add('on');sfx('alarm');setTimeout(()=>sfx('alarm'),600)}],[1.6,()=>{d.innerHTML='…꿈이었다.'}],[3,()=>{d.innerHTML='<span>내일… 월요일이네.<br><small style="font:600 15px var(--f);opacity:.75">(일요일 밤의 꿈은 원래 이렇다)</small></span>';jingle('dream')}]],5]}
};
function startEnding(){state='end';const id=chooseEnding(),e=EN.concat(EN_AD).find(x=>x.id===id);endPick=e;lastEnd=id;LS.set('vp-last',id);LS.set('vp-rec',[id,...LS.get('vp-rec',[]).filter(x=>x!==id)].slice(0,3));const isNew=!dexE.includes(id);if(isNew){dexE.push(id);LS.set('vp-end',dexE)}e.isNew=isNew;
 vStand();stage.classList.add('ending');$('#letter').classList.add('on');$('#skipB').classList.add('on');$('#bub').classList.remove('on');
 const [ev,dur]=EF[id]();ev.push([.25,()=>cap(e)]);endT=0;endTL=timeline(ev,dur,()=>{endTL=null;finishEnding()})}
function finishEnding(){if(state!=='end')return;state='done';$('#skipB').classList.remove('on');afterGame(showRes)}
$('#skipB').onclick=e=>{e.stopPropagation();if(endTL){const i=fx.indexOf(endTL);if(i>=0)fx.splice(i,1);endTL=null}finishEnding()};
function cleanEnding(){document.querySelectorAll('.stwin').forEach(e=>e.remove());stage.classList.remove('ending');endObjs.forEach(o=>{if(o.parent)o.parent.remove(o)});endObjs=[];skyMode='';clockOverride=null;tint();setDark(0);$('#dream').classList.remove('on');$('#letter').classList.remove('on');$('#cap').classList.remove('on');$('#skipB').classList.remove('on');endTL=null}
