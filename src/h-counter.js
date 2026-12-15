
/* ================= counter duel (action only: tap-destroy / mash / swipe-away) ================= */
const CT_UP={barrage:{ttl:'업무 폭탄 투척',it:'paper'},alerts:{ttl:'단톡방 알림 폭주',al:['팀장님: 확인했어요?','팀장님: 지금 통화 가능?','팀장님: 회의 5분 전','팀장님: 이거 급해요','팀장님: (사진)','팀장님: 내일 아침 보고']},push:{ttl:'야근 밀어붙이기',push:'오늘 야근 가능?'},call:{ttl:'주말 출근 전화'},quote:{ttl:'말버릇 폭격'}};
const CT_AD={barrage:{ttl:'수정 요청 폭탄',it:'paper'},alerts:{ttl:'광고주 카톡 폭주',al:AD.AL},push:{ttl:'처음 거로 갈게요',push:'처음 거로'},call:{ttl:'광고주 새벽 전화'},quote:{ttl:'갑질 멘트 폭격'}};
const ctGen=()=>isDn()?DN.CT:isAd()?CT_AD:CT_UP;
let CALLS=['주말에 잠깐 나올 수 있지?','토요일 오전에만 잠깐~','일요일에 자료 하나만 봐줘','이번 주말 워크숍 알지?','쉬는 날 미안한데~ 급한 건이라','지금 통화 가능?'];
function counterPlan(){if(B.plan)return B.plan;const base=['barrage','alerts','push'],nw=['call','quote'],t1=B.tr[0]?B.tr[0].ct:pick(base);
 const a=Math.random()<.55?t1:pick(nw);let pool=[...base,...nw,...nw].filter(x=>x!==a);if(catches().length)pool.push('quote');pool=pool.filter(x=>x!==a);
 B.plan=[a,pick(pool)];return B.plan}
function counterTrait(type){if(isAd())return null;return B.tr.find(x=>x.ct===type)||null}
/* --- thrown item meshes (one per trait theme) --- */
const itTex={paper:textTex(['긴급!!'],160,80,'#ff3b30','#ffffff','900 44px '+FONT),invite:textTex(['회의 초대'],200,80,'#7a3fb0','#ffffff','900 38px '+FONT),folder:textTex(['업무'],160,80,'#d9a21b','#1b1b1b','900 46px '+FONT),red:textTex(['다시!'],160,80,'#ffffff','#e8251a','900 48px '+FONT)};
function mkItem(kind){const g=new THREE.Group();
 if(kind==='invite'){const e=part(BX(.44,.28,.02),0xf3ecff,{ol:.012});g.add(e);const fl=part(new THREE.ConeGeometry(.24,.14,4),0xd8c8f5,{ol:.008});fl.rotation.set(Math.PI/2,Math.PI/4,0);fl.scale.set(1.3,1,.1);at(fl,0,.06,.02,g);at(new THREE.Mesh(new THREE.PlaneGeometry(.3,.12),basic(0xffffff,{map:itTex.invite})),0,-.05,.013,g);at(part(CY(.04,.04,.015,14),0xe8251a,{ol:.006}),0,.02,.03,g).rotation.x=Math.PI/2}
 else if(kind==='cloud'){const cl=[[0,0,.2],[.17,.04,.15],[-.17,.03,.15],[.08,.13,.14],[-.08,.12,.13]];cl.forEach(([x,y,r])=>at(part(SP(r,14,10),0x5d6475,{ol:.012}),x,y,0,g));
  const fc=new THREE.Mesh(new THREE.PlaneGeometry(.3,.15),basic(0xffffff,{transparent:true,map:(()=>{const c=cvs(128,64),x=c.getContext('2d');x.strokeStyle='#fff';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(26,18);x.lineTo(50,28);x.moveTo(102,18);x.lineTo(78,28);x.moveTo(44,52);x.quadraticCurveTo(64,40,84,52);x.stroke();return ctex(c)})()}));fc.position.z=.21;g.add(fc);
  const bt=part(new THREE.ConeGeometry(.05,.22,4),0xffd23f,{ol:.008});bt.rotation.z=.4;at(bt,.05,-.24,0,g)}
 else if(kind==='folder'){at(part(BX(.46,.34,.04),0xf3c33b,{ol:.012}),0,0,0,g);at(part(BX(.18,.06,.04),0xf3c33b,{ol:.008}),-.12,.19,0,g);at(new THREE.Mesh(new THREE.PlaneGeometry(.26,.13),basic(0xffffff,{map:itTex.folder})),0,0,.022,g);for(let i=0;i<3;i++)at(new THREE.Mesh(BX(.42,.3,.01),toon(0xffffff)),.01,.02+i*.012,-.02-i*.008,g)}
 else if(kind==='red'){const p=new THREE.Mesh(BX(.34,.44,.01),toon(0xffffff,ptex));outline(p,.01);g.add(p);at(new THREE.Mesh(new THREE.PlaneGeometry(.26,.13),basic(0xffffff,{map:itTex.red,transparent:true})),0,.12,.008,g);const pen=part(CY(.018,.018,.3,8),0xe8251a,{ol:.006});pen.rotation.z=.8;at(pen,.12,-.12,.03,g)}
 else{for(let i=0;i<4;i++)at(part(BX(.42,.07,.3),0xffffff,{ol:.01}),rnd(-.02,.02),i*.075,0,g).rotation.y=rnd(-.15,.15);at(part(BX(.44,.3,.06),0xe8251a,{ol:.01}),0,.12,.0,g);const tg=new THREE.Mesh(new THREE.PlaneGeometry(.4,.2),basic(0xffffff,{map:itTex.paper}));tg.position.set(0,.12,.035);g.add(tg)}
 g.traverse(o=>{if(o.isMesh)o.raycast=noRay});return g}

function queueCounter(){if(counter||state!=='play')return;endCharge(true);
 const type=counterPlan()[cNext]||'barrage',tr=counterTrait(type),gen=ctGen()[type];
 counter={type,tr,i:cNext,phase:'warn',wind:2.1,throwT:0,T:0,dur:type==='push'?6:type==='quote'?6.5:type==='call'?30:5.5,lives:3,items:[],cards:[],p:0,spawn:0,done:0,cs:B.rk.cs*(1+cNext*.12)};
 cNext++;$('#toast').classList.remove('on');rollWarn(tr?tr.ttl:gen.ttl);$('#warnB').classList.add('on');stage.classList.add('warn');sfx('warn');buzz([80,60,80]);
 shout(cqv(.6)||(tr?tr.q:pick(PH2)),1.6);fv='smug';B.expr.mode='smug';faceDirty=true;npcs.forEach(n=>n.gasp=2);npcSay(pick([0,1,2]),pick(['헉 온다!','막아!!','반격이다!']),1.4);
 setFever(false);if(mTimer){setMus(4)}regen=false}
function counterStart(){const c=counter;c.phase='play';c.T=0;$('#warnB').classList.remove('on');stage.classList.remove('warn');
 const tr=c.tr,gen=ctGen()[c.type];$('#mg').classList.add('on');$('#mgT').textContent=(tr?tr.ttl:gen.ttl);
 $('#mgS').textContent=(tr&&tr.mgs)||{barrage:'날아오는 거 전부 탭해서 부숴! 3번 맞으면 야근',alerts:'알림을 탭해서 지워! 6개 쌓이면 끝',push:tgOf(c.tr).mgs,call:isDn()?'전화 오면 밀어서 거절! 하나라도 놓치면 주말 반납':isAd()?'전화 오면 밀어서 거절! 하나라도 놓치면 새벽 작업':'전화 오면 밀어서 거절! 하나라도 놓치면 주말 출근',quote:'날아오는 말버릇을 탭해서 터뜨려! 3번 맞으면 야근'}[c.type];
 $('#mgLife').innerHTML=c.type==='barrage'||c.type==='quote'?'<i></i><i></i><i></i>':'';if(c.type==='call'){c.need=3;c.spawn=.4;c.ph0=B.phone.visible;B.phone.visible=true;c.loseTxt=isDn()?'주말<br>반납':'주말 출근<br>확정'}
 $('#tug').classList.toggle('on',c.type==='push');if(c.type==='push'){const g=tgOf(tr);$('#tug .tlx').textContent=g.l;$('#tugN').textContent=g.r;c.loseTxt=g.lose;shout(g.say||(tr?tr.push+'! 오늘 야근 가능?':'오늘 야근 가능?'),2.2)}
 if(tr&&tr.lose)c.loseTxt=tr.lose;
 B.expr.mode=null;fv=c.type==='push'?'smug':'tongue';faceDirty=true;
 if(c.type==='push'){c.p=0;$('#mash').textContent='연타!!'}}
function counterTap(x,y){const c=counter;if(!c||c.phase!=='play')return false;const r=stage.getBoundingClientRect(),px=x-r.left,py=y-r.top;
 if(c.type==='barrage'){let best=null,bd=1e9;for(const it of c.items){if(it.dead)continue;const [sx,sy]=scr(it.m.position);const d=Math.hypot(px-sx,py-sy),rad=Math.max(80,95*it.m.scale.x);if(d<rad&&d<bd){bd=d;best=it}}
  if(best){best.dead=true;c.done++;const p=best.m.position.clone();burst(p,'conf',12,2.2,{l:.6});burst(p,'star',6,2);pop(pick(['팍!','반려!','컷!','삭제!','거절!']),px,py,'pow');sfx('tap');buzz(15);S.remove(best.m);shake=Math.min(.2,shake+.05)}
  else{pop('헛손질',px,py,'rw bad')}return true}
 if(c.type==='push'){c.p=Math.min(1.05,c.p+.07/Math.max(.8,c.cs*.9));sfx('mash');buzz(8);const k=$('#mash');k.style.animation='none';void k.offsetWidth;k.style.animation='';
  if(Math.random()<.35)pop(pick(tgOf(c.tr).pw),px+rnd(-30,30),py-20,'pow w');return true}
 return true}
function spawnAlert(){const c=counter,el=document.createElement('div'),tr=c.tr,txts=isAd()?AD.AL:tr&&tr.al?tr.al:ctGen().alerts.al;el.className='al';
 const r=stage.getBoundingClientRect(),w=Math.min(250,r.width*.64);el.style.left=rnd(8,Math.max(10,r.width-w-8))+'px';el.style.top=rnd(150,Math.max(160,r.height-120))+'px';
 const tx=pick(txts),nm=tx.includes(':')?boss():'알림';el.innerHTML=`<small>${esc(nm==='알림'?'메신저':'단톡방 · '+nm)} · 방금</small>${esc(tx.includes(':')?tx.split(':').slice(1).join(':').trim():tx)}`;
 el.style.setProperty('--r',rnd(-5,5)+'deg');el.style.transform=`rotate(${rnd(-4,4)}deg)`;
 const kill=e=>{if(e){e.preventDefault();e.stopPropagation()}if(el.classList.contains('gone'))return;el.classList.add('gone');c.done++;sfx('pop');buzz(10);const rr=el.getBoundingClientRect();pop(pick(isDn()?DN.KILL:['읽씹!','삭제!','알림 끔!','무시!']),rr.left-r.left+rr.width/2,rr.top-r.top+20,'pow');c.cards=c.cards.filter(q=>q!==el);setTimeout(()=>el.remove(),220)};
 el.addEventListener('pointerdown',kill);$('#alerts').appendChild(el);c.cards.push(el);sfx('notif');buzz(20)}
function throwItem(){const c=counter,kind=c.tr&&c.tr.it?c.tr.it:ctGen().barrage.it,m=mkItem(kind);const hand=B.hd[pick([0,1])].getWorldPosition(new V3());
 const to=camPt(rnd(-.5,.5),rnd(-.3,.12),1.7);m.position.copy(hand);S.add(m);c.items.push({m,from:hand,to,k:0,dur:rnd(1.15,1.5)/Math.max(.85,c.cs),spin:new V3(rnd(-4,4),rnd(-4,4),rnd(-4,4)),dead:false});
 c.throwT=.25;sfx('whoosh');if(Math.random()<.3&&tapedT<=0)say(pick(isDn()?DN.THROW:['이것도!','받아!','오늘까지!','하나 더!']),.9)}
function counterUpd(dt){const c=counter;if(!c)return;
 if(c.phase==='warn'){c.wind-=dt;shake=Math.max(shake,.03);if(c.wind<=0)counterStart();return}
 if(c.phase!=='play')return;
 c.T+=dt;c.throwT=Math.max(0,c.throwT-dt);const left=Math.max(0,1-c.T/c.dur);$('#mgBi').style.width=(left*100)+'%';
 if(c.type==='barrage'){c.spawn-=dt;if(c.spawn<=0&&c.T<c.dur-1){c.spawn=rnd(.42,.62)/c.cs;throwItem();if(c.T>2&&Math.random()<.35)throwItem()}
  for(const it of c.items){if(it.dead)continue;it.k+=dt/it.dur;const k=Math.min(1,it.k);it.m.position.lerpVectors(it.from,it.to,k);it.m.position.y+=Math.sin(k*Math.PI)*.5;it.m.rotation.x+=it.spin.x*dt;it.m.rotation.y+=it.spin.y*dt;it.m.rotation.z+=it.spin.z*dt;it.m.scale.setScalar(1+k*.55);
   if(it.k>=1){it.dead=true;S.remove(it.m);c.lives--;sfx('miss');buzz(70);shake=.35;flash(.25,'#ff3b30');coverOne(pick(isDn()?DN.COVER:['야근','수정!','급함','오늘까지','회의','다시']),true);
    $('#mgLife').innerHTML='<i></i>'.repeat(Math.max(0,c.lives))+'<i class="x"></i>'.repeat(3-Math.max(0,c.lives));if(c.lives<=0){endCounter(false);return}}}
  c.items=c.items.filter(i=>!i.dead);if(c.T>=c.dur&&!c.items.length)endCounter(true)}
 else if(c.type==='push'){c.p-=dt*.17*c.cs*(1+c.T*.06);$('#tugK').style.left=(50+clamp(c.p,-1,1)*45)+'%';sp.bvx+=dt*(1.5+c.p);
  if(c.p>=1)endCounter(true);else if(c.p<=-1)endCounter(false);else if(c.T>=c.dur)endCounter(c.p>.3)}
 else if(c.type==='alerts'){c.spawn-=dt;if(c.spawn<=0&&c.T<c.dur-.3){c.spawn=rnd(.34,.5)/c.cs;spawnAlert();if(c.T>2.5&&Math.random()<.3)spawnAlert()}c.throwT=.1;
  $('#mgLife').innerHTML=`<b style="font:400 15px var(--d);color:${c.cards.length>=4?'#ff6a5e':'#fff'}">쌓인 알림 ${c.cards.length} / 6</b>`;
  if(c.cards.length>=6)endCounter(false);else if(c.T>=c.dur)endCounter(true)}
 else if(c.type==='quote'){c.spawn-=dt;if(c.spawn<=0&&c.T<c.dur-1.2){c.spawn=rnd(.55,.8)/c.cs;spawnQuote();if(c.T>2.5&&Math.random()<.3)setTimeout(()=>{if(counter===c&&c.phase==='play')spawnQuote()},180)}
  if(c.T>=c.dur&&!c.cards.length)endCounter(true)}
 else if(c.type==='call'){if(!c.cards.length&&c.done<c.need){c.spawn-=dt;if(c.spawn<=0)spawnCall()}c.throwT=.05;
  $('#mgLife').innerHTML=`<b style="font:400 15px var(--d);color:#fff">거절 ${c.done} / ${c.need}</b>`;$('#mgBi').style.width=((1-c.done/c.need)*100)+'%';
  if(c.done>=c.need&&!c.cards.length)endCounter(true)}}
function rollWarn(fin){const all=isDn()?DN.ROLL:['업무 폭탄 투척','단톡방 알림 폭주','야근 밀어붙이기','주말 출근 전화','말버릇 폭격','회의 초대 폭탄','빨간펜 첨삭'],el=$('#warnT');let k=0;clearInterval(rollWarn.iv);
 rollWarn.iv=setInterval(()=>{k++;if(k>=12){clearInterval(rollWarn.iv);el.textContent=fin;el.classList.remove('roll');sfx('pop');buzz(30);return}el.textContent=all[k%all.length];el.classList.add('roll');sfx('tap')},85);el.textContent=all[0]}
function qLife(){const c=counter;$('#mgLife').innerHTML='<i></i>'.repeat(Math.max(0,c.lives))+'<i class="x"></i>'.repeat(3-Math.max(0,c.lives))}
function spawnQuote(){const c=counter,r=stage.getBoundingClientRect(),el=document.createElement('div');el.className='qb tlb';
 const q=(!isAd()&&c.tr&&c.tr.l&&Math.random()<.7)?pick(c.tr.l):(catches().length&&Math.random()<.8)?pick(catches()):pick(B.pool);el.innerHTML='<i class="qe">💢</i>'+esc(q);
 const [hx,hy]=scr(B.headG.localToWorld(new V3(0,-.1,.4)));el.style.left=hx+'px';el.style.top=hy+'px';const du=Math.max(1.05,1.7/c.cs);el.style.setProperty('--d',du+'s');
 $('#alerts').appendChild(el);c.cards.push(el);c.throwT=.25;sfx('whoosh');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const fx=rnd(r.width*.2,r.width*.8),fy=rnd(r.height*.3,r.height*.72),w=el.offsetWidth,h=el.offsetHeight;tailTo(el,fx-w/2,fy-h/2,w,h,hx,hy,30);el.style.left=fx+'px';el.style.top=fy+'px';el.classList.add('go')}));
 const kill=e=>{if(e){e.preventDefault();e.stopPropagation()}if(el.classList.contains('gone'))return;clearTimeout(el._t);el.classList.add('gone');c.done++;sfx('pop');buzz(12);const rr=el.getBoundingClientRect();pop(pick(['팡!','안 들려요~','음소거!','패스!','삭제!']),rr.left-r.left+rr.width/2,rr.top-r.top,'pow');c.cards=c.cards.filter(x=>x!==el);setTimeout(()=>el.remove(),250)};
 el.addEventListener('pointerdown',kill);
 el._t=setTimeout(()=>{if(counter!==c||c.phase!=='play')return;el.classList.add('hit');c.lives--;sfx('miss');buzz(70);shake=.3;flash(.2,'#ff3b30');qLife();c.cards=c.cards.filter(x=>x!==el);setTimeout(()=>el.remove(),600);if(c.lives<=0)endCounter(false)},du*1000+80)}
function spawnCall(){const c=counter,el=document.createElement('div');el.className='call';const lim=Math.max(1.7,2.6/c.cs);
 el.innerHTML=`<small>휴대전화 · 수신 중</small><b>📞 ${esc(boss())}</b><p>“${esc((Math.random()<.35&&cq(1))||pick(CALLS))}”</p><u style="animation-duration:${lim}s"></u><div class="sl"><i>밀어서 거절 →</i><span class="kn">✕</span></div>`;
 $('#alerts').appendChild(el);c.cards.push(el);sfx('notif');buzz([60,40,60]);c.throwT=.2;if(Math.random()<.5&&tapedT<=0)say(pick(['어 나야~','잠깐이면 돼~','전화 좀 받아봐!']),1);
 const sl=el.querySelector('.sl'),kn=el.querySelector('.kn');let x0=null,dx=0;const max=()=>sl.clientWidth-kn.offsetWidth-8;
 const done=()=>{clearTimeout(el._t);el.classList.add('gone');c.done++;sfx('tap');buzz(20);const r=stage.getBoundingClientRect(),rr=el.getBoundingClientRect();pop(pick(['거절!','주말 사수!','안 받아요~','차단!']),rr.left-r.left+rr.width/2,rr.top-r.top+30,'pow');c.cards=c.cards.filter(x=>x!==el);c.spawn=.45;setTimeout(()=>el.remove(),220)};
 el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();x0=e.clientX;dx=0;try{el.setPointerCapture(e.pointerId)}catch(_){}});
 el.addEventListener('pointermove',e=>{if(x0==null)return;dx=Math.max(0,Math.min(max(),e.clientX-x0));kn.style.transform=`translateX(${dx}px)`;if(dx>=max()*.75){x0=null;done()}});
 const up=e=>{if(x0==null)return;x0=null;if(dx>=max()*.6)done();else{kn.style.transform='';if(dx<8)pop('옆으로 밀어!',stage.clientWidth/2,stage.clientHeight*.62,'rw bad')}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el._t=setTimeout(()=>{if(counter!==c||c.phase!=='play')return;el.classList.add('gone');c.cards=c.cards.filter(x=>x!==el);setTimeout(()=>el.remove(),220);endCounter(false)},lim*1000)}
function stampFx(txt,fail){const d=document.createElement('div');d.className='stampFx'+(fail?' fail':'');d.innerHTML=txt;stage.appendChild(d);setTimeout(()=>d.remove(),1300)}
function coverOne(txt,small,life){const r=stage.getBoundingClientRect(),d=document.createElement('div');d.className='cover';d.textContent=txt;d.style.left=rnd(10,r.width-160)+'px';d.style.top=rnd(110,r.height-170)+'px';d.style.transform=`rotate(${rnd(-14,14)}deg)`;d.style.background=pick(['#ffe066','#ff9fb3','#8fe3c4','#9fd6ff']);stage.appendChild(d);covers.push(d);
 d.style.transition='opacity .3s';setTimeout(()=>{d.style.opacity=0;setTimeout(()=>{d.remove();covers=covers.filter(x=>x!==d)},300)},life||(small?1300:2200))}
function endCounter(win){const c=counter;if(!c)return;c.phase='done';
 c.items.forEach(it=>S.remove(it.m));c.cards.forEach(e=>{clearTimeout(e._t);e.remove()});if(c.type==='call'&&B.phone)B.phone.visible=!!c.ph0;$('#alerts').innerHTML='';$('#mg').classList.remove('on');$('#tug').classList.remove('on');$('#warnB').classList.remove('on');stage.classList.remove('warn');
 counter=null;if(win===null)return;
 const mk=$$('#mks .mk')[c.i];if(mk)mk.classList.add(win?'won':'lost');
 if(state==='play'&&mTimer)setMus(phase);
 if(win){cWon++;stampFx('반려!');sfx('win');buzz([40,30,90]);flash(.5);stunT=3.2;B.expr.mode='stun';fv=null;faceDirty=true;addDop(28);shout(pick(CWIN),2);hud();
  npcs.forEach(n=>n.cheer=2.5);npcSay(pick([0,1,2]),pick(['나이스 반려!','사이다!!','오늘 칼퇴 각!']),1.6);toast('반격 성공! 3초간 무방비 · 데미지 ×2',true);
  if(cWon===3&&!awake){awake=true;stage.classList.add('awake');setTimeout(()=>{if(state==='play'){toast('칼퇴 각성! 이제부터 데미지 1.5배',true);sfx('up');flash(.6,'#6cc8ff')}},1400)}}
 else{cLost++;stampFx(c.loseTxt||'야근<br>확정',true);sfx('lose');buzz(120);healPend=HPM*.15;healT=1.4;B.expr.mode=null;fv='smug';flinch=1.4;faceDirty=true;shout(cqv(.5)||pick((c.type==='push'&&tgOf(c.tr).cl)||CLOSE),2);
  regen=true;sfx('heal');setTimeout(()=>sfx('heal'),400);for(let i=0;i<3;i++)setTimeout(()=>coverOne(pick(isDn()?DN.COVER2:['야근','주말 출근','수정 7차','회의 또','보고서']),false,1100-i*120),700+i*120);pop('빌런 체력 +15% 회복!',stage.clientWidth/2,stage.clientHeight*.42,'pow huge bad');toast('반격 실패… 빌런이 커피 마시고 회복 중',true);hud()}
 lastHit=t}
