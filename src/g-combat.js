
/* ================= villain ================= */
const ZN={head:'머리',face:'얼굴',body:'몸통',armL:'팔',armR:'팔',legL:'다리',legR:'다리',legs:'다리',butt:'엉덩이'};
const ZT={face:['','볼 빨개짐','판다 눈 등극!','볼에 반창고 철썩!'],head:['','머리 얼얼','혹 2층 증축!','머리 붕대 칭칭'],body:['','셔츠 구겨짐','단추 튕겨나감!','복대 착용'],
 armL:['','팔 저림','팔이 퉁퉁','깁스 확정!'],armR:['','팔 저림','팔이 퉁퉁','깁스 확정!'],legL:['','다리 후들','절뚝절뚝','다리 깁스!'],legR:['','다리 후들','절뚝절뚝','다리 깁스!'],butt:['','엉덩이 얼얼','엉덩이 불남!','엉덩이 불꽃!']};
const ZTH=[0,45,120,230];
const HAIRC={m:['#2a2a2a','#3b2a20','#5c5c5c'],f:['#3a2418','#5a3320','#2a1a14']};
function rankOf(){return RANKS.find(r=>r.id===cfg.rank)||RANKS.find(r=>r.id==='b')}
const isAd=()=>cfg.rank==='ad'&&cfg.rel!=='dn',isDn=()=>cfg.rel==='dn',trList=()=>isDn()?TRAITS_DN:TRAITS;
function resTr(x){if(!x.qs)return x;const q=x.qs[tierOf(cfg.rank)];return {...x,q,l:[q,...x.l]}}
function traitsOf(){const T=trList(),l=cfg.traits.map(id=>T.find(x=>x.id===id)).filter(Boolean);return (l.length?l:[T[0]]).map(resTr)}
function displayName(share){if(share)return '그분';return (cfg.name||'').slice(0,4)||rankOf().n}
/* put a name in place of '빌런' with the right particle: 데비가 / 김부장이 / 데비를 / 김부장을 … */
function hasBat(w){const c=w.charCodeAt(w.length-1);if(c<0xac00||c>0xd7a3)return /[13678lmnr]$/i.test(w);return (c-0xac00)%28}
function josaP(w,p){const b=hasBat(w),rieul=(()=>{const c=w.charCodeAt(w.length-1);return c>=0xac00&&c<=0xd7a3&&(c-0xac00)%28===8})();
 const T={'이':['이','가'],'가':['이','가'],'은':['은','는'],'는':['은','는'],'을':['을','를'],'를':['을','를'],'과':['과','와'],'와':['과','와'],'이랑':['이랑','랑'],'랑':['이랑','랑'],'으로':['으로','로'],'로':['으로','로'],'이야':['이야','야'],'야':['이야','야'],'이에요':['이에요','예요'],'예요':['이에요','예요']};
 const pr=T[p];if(!pr)return w+p;if(pr[0]==='으로')return w+(b&&!rieul?'으로':'로');return w+(b?pr[0]:pr[1])}
function htmlEsc(s){return String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')}
function withName(txt,name){name=name||displayName();return txt.replace(/빌런(이에요|예요|이랑|으로|이야|이|가|은|는|을|를|과|와|랑|로|야)?/g,(m,p)=>p?josaP(name,p):name)}
function buildVillain(){if(B&&B.g.parent)B.g.parent.remove(B.g);const rk=rankOf(),o=Object.assign({},cfg.g==='f'?rk.f:rk.m);
 const hc=cfg.hair==='perm'&&cfg.g==='m'?'#3b2a20':['e','b','ceo','bj','sj'].includes(rk.id)&&cfg.g==='m'?'#5c5c5c':HAIRC[cfg.g][0];
 const nm=(cfg.name||'').slice(0,4);B=buildChar({g:cfg.g,body:cfg.body,gl:cfg.gl,hair:cfg.hair,o,card:rk.card&&!nm,label:rk.n,hc,mu:(rk.id==='e'||rk.id==='ceo')&&cfg.g==='m',tag:nm||rk.n,tagRank:nm?rk.n:''});
 B.rk=rk;B.tr=traitsOf();B.ch.hc=hc;S.add(B.g);B.gl0=B.glasses;
 B.pool=isAd()?rk.l.slice():[...(isDn()?DN_RL[tierOf(rk.id)]:rk.l),...B.tr.flatMap(x=>x.l)];
 HPM=Math.round(2400*rk.hp);hp=HPM}
const catches=()=>[cfg.catch,cfg.catch2].map(x=>(x||'').trim()).filter(Boolean);
const cq=(p=1)=>{const c=catches();return c.length&&Math.random()<p?pick(c):null};
let catchN=0,quoteT=-99;const q10=s=>[...s].length>11?[...s].slice(0,10).join('')+'…':s;
function morphQ(q,lv){const r=hp/HPM;if(lv==null)lv=state!=='play'?0:r>.66?0:r>.33?1:2;
 if(lv===1){const c=[...q][0];return pick([`${c}, ${c}… ${q}…?`,`${q}… 아, 아니 그게…`,`(식은땀) ${q}…?`])}
 if(lv===2)return pick([`“${q}”… 그 말 취소할게요…`,`“${q}”… 제가 그런 말을 했나요…?`,`“${q}”… 다신 안 할게요…`,`“${q}”라니… 반성합니다…`]);return q}
function cqv(p=1,lv){const q=cq(p);if(!q)return null;catchN++;
 if(state==='play'&&catchN>=2&&t-quoteT>9&&Math.random()<.45){quoteT=t;const n=catchN;setTimeout(()=>{if(state==='play')npcSay(pick([0,1,2]),pick([`또 ‘${q10(q)}’ 시작이다…`,`오늘만 ${n}번째ㅋㅋ`,`‘${q10(q)}’ 나왔다ㅋㅋ`,(isDn()?`저 말 또 나왔어…`:`저 말 또 하셨어…`)]),1.8)},1200)}
 return morphQ(q,lv)}
const boss=()=>displayName()+(isDn()?'':'님');
function koLine(){const lo=isAd()?[]:B.tr.flatMap(x=>x.lo||[]);return lo.length&&Math.random()<.6?pick(lo):pick(LOW)}
const vLine=()=>recOn?pick(['(존댓말) 네네 알겠습니다~','하하 제가 언제 그랬나요?','저는 늘 직원분들 편이에요^^','오해가 있으셨나 봐요~']):(cqv(.4)||pick(B.pool));
const isWeak=w=>B.tr.some(x=>x.wk.includes(w.id));

/* ================= mood / phase ================= */
function mood(){drawSky();const ko=state==='ko'||state==='end';
 hemi.intensity=ko?.6:phase===3?.36:phase===2?.44:(tod()==='night'?.42:.5);sun.intensity=ko?.66:phase===3?.42:.62;
 S.background.set(ko?0xbfe8dc:phase===3?0x5a4a63:phase===2?0x8fb9b0:0x9ed8c9);
 if(lamp)lamp.material.color.setHex(phase===3&&!ko?0xff2020:0x992222)}
function bcastHR(n,ok){if(n>60||hp<=0||state==='ko'||state==='end')return;const free=state==='play'&&!counter&&!$('#toast').classList.contains('on')&&!(cNext<cMarks.length&&hp/HPM-cMarks[cNext]<.1);ok=free?ok+1:0;if(ok>=2){toast(`📢 사내 방송: ${displayName()}님, 지금 바로 감사팀으로 와주세요`,true);return}setTimeout(()=>bcastHR(n+1,ok),800)}
function updPhase(){const r=hp/HPM,n=r>.66?1:r>.33?2:3;if(n<=phase||state==='skill')return;phase=n;
 toast(n===2?'빌런 분노 모드!':'최후의 발악!',true);sfx('up');flash(.4);
 shout(cqv(.85)||(n===2?pick(PH2):pick(PH3)),2.2);if(n===3)setTimeout(()=>bcastHR(0,0),2600);sp.vaR+=6;mood();setMus(n);npcs.forEach(n_=>n_.gasp=1.2);
 if(n===2&&B.tie){B.tie.rotation.z=.6}}
let stg=0;
function setStage(n){while(stg<n){stg++;
 if(stg===1&&B.glasses)B.glasses.rotation.z=.22;
 if(stg===2){if(B.glasses){toDebris(B.glasses,new V3(rnd(-1,1),2.5,1.6),.02);B.glasses=null;toast('안경 실종!')}}
 if(stg===3){if(B.tie){B.tie.rotation.z=1.15;B.tie.position.x=.05}B.band.visible=true}}
 B.expr.st=stg;faceDirty=true}
const LIMB=z=>/^(arm|leg)/.test(z),zLvl=(v,z)=>v>=(z&&LIMB(z)?175:ZTH[3])?3:v>=(z&&LIMB(z)?100:ZTH[2])?2:v>=ZTH[1]?1:0;
function zoneDmg(z,d){zd[z]=(zd[z]||0)+d;const l=zLvl(zd[z],z);if(l<=(zl[z]||0))return;zl[z]=l;
 toast(ZT[z][l]);
 if(z==='face'&&l>=2){faceDecal(B.F,'bruise',EX[0],EY+4);if(l>=3)faceDecal(B.F,'bruise',EX[1],EY+4);faceDirty=true}
 if(z==='face'&&l>=3){const bd=part(BX(.12,.05,.01),0xf7e3c4,{ol:.004});bd.position.copy(uvPt(150,330,B.R0*1.01));bd.lookAt(bd.position.clone().multiplyScalar(2));bd.rotateZ(.5);B.head.add(bd)}
 if(z==='head'&&l>=3)B.wrap.visible=true;
 if(z==='body'&&l===2){burst(B.torso.localToWorld(new V3(0,.6,.4)),'drop',6,2.2,{mat:'btn'});sfx('pop')}
 if(z==='body'&&l>=3)B.bodyBand.visible=true;
 if(z==='armL'||z==='armR'){const i=z==='armL'?0:1;if(l>=3)B.armC[i].visible=true}
 if(z==='legL'||z==='legR'){const i=z==='legL'?0:1;if(l>=3){B.legC[i].visible=true;B.legS[i].visible=false}}
 const red=new THREE.Color(0xff4a4a),pur=new THREE.Color(0x9a5ad1);
 if(z.startsWith('arm')){const i=z==='armL'?0:1;B.handM[i].material.color.setHex(SKIN).lerp(l>=2?pur:red,l>=3?.12:l*.22)}
 if(z.startsWith('leg')){const i=z==='legL'?0:1;B.legM[i].material.color.copy(B.legM[i].userData.base).lerp(red,l>=3?0:l*.22)}
 if(z==='butt')B.pelvis.material.color.lerp(red,B.fem?.08:.22)}

/* ================= HUD ================= */
let ghostT=0;
function hud(){const v=Math.max(0,hp/HPM*100);$('#hpi').style.width=v+'%';$('#hpv').textContent=Math.ceil(v)+'%';
 $('#hpb').classList.toggle('heal',regen);$('#hpb').classList.toggle('stun',stunT>0);
 if(t>ghostT)$('#hpg').style.width=v+'%';
 $('#dopB').style.setProperty('--v',dop);$('#dv').textContent=Math.floor(dop)+'%';$('#dopB').disabled=dop<100}
function hudInit(){$('#vn').textContent=displayName();$('#vr').textContent=B.rk.n;
 $('#vtg').innerHTML=B.tr.map(x=>`<span class="chip t">${esc(x.n)}</span>`).join(' ');
 $('#wkn').textContent=[...new Set(B.tr.flatMap(x=>x.wk))].map(id=>(W.find(w=>w.id===id)||{}).n).join(', ');
 $('#mks').innerHTML=cMarks.map((m,i)=>`<i class="mk" style="left:${m*100}%" title="반격 ${i+1}">${i+1}</i>`).join('');hud()}
/* FEVER: mash to fill the gauge (drains when you stop). Full = 6s+ of fever: x2 damage, adaptation ignored, disco mode */
let fevG=0,fevT=0,fevB=-1;const FEV0=4,FEVMAX=6,FEVX=1.2;
function fevHud(){const g=$('#fvg');if(g)g.style.height=Math.max(0,Math.min(100,fevG))+'%';const w=$('#fvw');if(w)w.classList.toggle('hot',!fever&&fevG>75);const l=$('#fvl');if(l)l.textContent=fever?`×${FEVX}\n${Math.ceil(fevT)}초`:fevG>75?'거의!':'피버'}
function setFever(on){if(fever===on)return;fever=on;stage.classList.toggle('fever',on);
 if(on){snapCand(1,350);fevT=FEV0;fevG=100;const r=stage.getBoundingClientRect();pop('FEVER TIME!!',r.width*.5,r.height*.34,'pow huge fev');toast(`데미지 ×${FEVX} · 적응 무시 · 연타하면 조금 연장`,true);sfx('fever');buzz([40,30,40,30,120]);flash(.7,'#ffe3fb');ts=.35;slowT=.3;fovK=8;shake=.5;
  npcs.forEach(n=>n.cheer=FEV0);if(mTimer&&!counter)setMus(6);if(tapedT<=0)shout(pick(['뭐, 뭐야 이 음악은?!','으아아 정신없어!!','살려줘~ 디스코다!!']),1.8)}
 else{fevT=0;fevG=0;if(mTimer&&state==='play')setMus(counter?4:phase);if(state==='play'){sfx('fevEnd');toast('피버 끝! 다시 연타로 채워봐')}hemi.color.setHex(0xffffff)}
 fevHud()}
function fevUpd(dt){if(state!=='play'){return}
 if(fever){fevT-=dt;fevG=fevT/FEVMAX*100;hemi.color.setHSL((t*1.6)%1,.75,.62);const b=Math.floor(t*168/60);if(b!==fevB){fevB=b;fovK=Math.max(fovK,2.2);sp.bvz+=b%2?1.5:-1.5;if(b%2===0)burst(B.headG.localToWorld(new V3(rnd(-.6,.6),.8,0)),'conf',4,1.2,{l:.8})}if(fevT<=0)setFever(false)}
 else if(t-lastHit>.25&&fevG>0)fevG=Math.max(0,fevG-dt*(t-lastHit>1?38:22));
 fevHud()}
function addDop(v){if(dop>=100)return;dop=Math.min(100,dop+v);if(dop>=100){$('#dopB').classList.add('on');toast('도파민 MAX! 버튼을 눌러!',true);sfx('up');buzz([30,30,30])}}

/* ================= reactions ================= */
function react(w,p,side,big,z){
 sp.bvx-=p*2.2;sp.bvz+=side*p*2;sp.hvx-=p*3;sp.hvz+=side*p*3.4;sp.svq+=p*3;sp.vaL+=rnd(-1,1)*p*7;sp.vaR+=rnd(-1,1)*p*7;sp.vpz+=p*1.1;
 let v=big?'launch':pick(['wobble','wobble','flat','hop','wobble']);
 if(['wrench','knuckle','keyboard','jug','stamp','box'].includes(w.id))v=big?'launch':pick(['flat','hop','wobble']);
 if(['slap','gajil','hair','kick','poke','board','corp','aircon','water','pot'].includes(w.id)&&!big)v='wobble';
 if(w.id==='chair')v='none';
 if(v==='flat')sp.vfl+=p*2.6;
 if(v==='hop'&&hopY<.05)hopV=1.4+p*.4;
 if(v==='launch'){sp.vpz+=9;twT+=Math.PI*4;hopV=Math.max(hopV,3.2);sp.vfl+=4}
 if(!['corp','box'].includes(w.id)){fv=pick(WFACE[w.id]||['x','o']);flinch=big?.7:.22;faceDirty=true}}
function hurt(d){if(hp<=0||skPrev)return;hp=Math.max(0,hp-d);ghostT=t+.5;updPhase();const r=hp/HPM;setStage(r>.78?0:r>.52?1:r>.28?2:3);
 if(hp<=0){if(state==='skill')pendKO=true;else ko();return}
 if(cNext<cMarks.length&&r<=cMarks[cNext]&&state==='play'&&!counter)queueCounter()}
function doHit(w,tg,lvl=0){
 if(state!=='play'||hp<=0)return;
 const pt=tg.obj.localToWorld(tg.lp.clone()),big=lvl>0,z=tg.zone;
 if(B.ice&&w.id!=='aircon')shatterIce(pt);
 combo=(t-lastHit<.9)?combo+1:1;lastHit=t;maxCombo=Math.max(maxCombo,combo);hits++;npcQuip(big||combo%10===0);use[w.id]=(use[w.id]||0)+1;regenSaid=false;if(regen){regen=false;faceDirty=true}
 if(fever)fevT=Math.min(FEVMAX,fevT+.05);else{fevG=Math.min(100,fevG+(big?10:3.2)*(sameN>=20&&sameW===w.id?.16:1));if(fevG>=100)setFever(true)}
 if(sameW===w.id){if(!fever)sameN++}else{sameW=w.id;sameN=1}
 const ADP=20,tired=fever?1:sameN>=ADP?Math.max(.36,.66-(sameN-ADP)*.025):1;
 if(sameN===ADP||(!fever&&sameN>ADP&&(sameN-ADP)%18===0)){toast(`빌런이 ${w.n}에 적응했다! 다른 무기로 바꿔봐`,true);say(pick(isAd()?['이제 하나도 안 아파요^^','그거 또 하세요? 지겹네요~','적응 완료요^^']:['이제 하나도 안 아파~','그거 또 해? 지겹다~','적응 완료~']),1.6)}
 const weak=isWeak(w),crit=!big&&Math.random()<.07,stun=stunT>0;
 const mult=(big?[0,2,3.5,6][lvl]:1)*(crit?2.5:1)*(fever?FEVX:1)*(weak?2:1)*(stun?2:1)*(awake?1.5:1)*(1+Math.min(combo,tired<1?25:80)*.008)*tired*(w.id!==lastW&&combo>2?1.25:1);
 const dmg=w.d*mult;finisher=w.id;faceDirty=true;if(lvl>=2)snapCand(lvl===3?3:2);midCand();
 zoneDmg(z,dmg);if(weak)weakHits++;
 addDop(.8+(weak?1.6:0)+(big?6:0)+(w.id!==lastW&&combo>2?1.5:0)+(stun?.8:0));lastW=w.id;
 const side=(w.id==='slap'||w.id==='gajil')?slapSide:clamp(pt.x*2,-1,1);
 try{WFX[w.id]&&WFX[w.id](tg,pt,big,z)}catch(e){console.error(e)}
 const p=w.p*(1+Math.min(combo,40)*.012)*(crit?1.6:1)*(big?1+lvl*.5:1);
 react(w,p,side,lvl===3,z);if(lvl&&lvl<3){sp.vpz+=2*lvl;twT+=Math.PI*2}
 B.expr.nred=Math.min(1,(B.expr.nred||0)+(big?.2:.02));B.nose.material.color.setHex(SKIN).lerp(new THREE.Color(0xff3a3a),B.expr.nred);
 hs=['wrench','keyboard','jug','stamp','chair','pot'].includes(w.id)?.07:.026;fovK=big?6:crit?3.5:1.3;
 shake=Math.min(big?.6:.3,shake+w.p*.05+(big?.4:0)+(crit?.12:0));
 const [sx,sy]=scr(pt);
 if(big){specials++;pop('필살!',sx,sy-30,'pow huge');toast(w.sp,true);flash(lvl===3?1:.7);sfx('boom');buzz(lvl===3?[90,40,160]:[60,30,80]);if(lvl===3){ts=.22;slowT=.5}
  shout(pick(['으아아아악!','날아간다아~!','산재 처리 해줘…','이건 반칙이야!']),1.8);npcs.forEach(n=>n.cheer=2)}
 else if(fever){pop(pick(w.fx),sx+rnd(-40,40),sy+rnd(-40,20),'pow fev');sfx('fevhit');burst(pt,'conf',8,2.2,{l:.7});burst(pt,'star',4,2.4);hs=Math.max(hs,.03)}
 else{pop(crit?'크리티컬!':pick(w.fx),sx+rnd(-20,20),sy+rnd(-30,10),'pow'+(crit?' r':(['wrench','paper','keyboard','poke','jug','stamp','pot'].includes(w.id)||fever)?' r':['water','aircon'].includes(w.id)?' b':''));
  if(crit){flash(.5);sfx('crit');buzz(35);ts=.35;slowT=.15}else buzz(12);
  if(Math.random()<.3&&tapedT<=0&&!['corp','box'].includes(w.id))say(cq(.3)||(hp<HPM*.3&&Math.random()<.5?pick(LOW):Math.random()<.55&&!isAd()?pick(isDn()&&DN_RE[w.id]||w.re):pick(HITS)),1.3)}
 if(weak)pop('약점! ×2',sx+rnd(-40,40),sy-60,'pow wk');
 if(tired<.75&&Math.random()<.08)pop('적응함… 무기 바꿔!',sx+rnd(-50,50),sy+40,'rw bad');
 if(stun&&Math.random()<.5)pop('무방비 ×2',sx+rnd(-40,40),sy+50,'pow wk');
 if(Math.random()<(big?1:.16))pop(pick(REW),sx+rnd(-60,60),sy+rnd(30,70),'rw');
 sfx(w.id);
 const cb=$('#combo');if(combo>=3){cb.style.display='block';$('#cn').textContent=combo;cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}
 if([10,30,50,100,200].includes(combo)){toast({10:'손이 안 보여!',30:'분노 폭발!!',50:'전설의 직장인',100:'인사팀 출동 직전',200:'손목 괜찮으세요?'}[combo]);flash(.4);sfx('up')}
 if(first){first=false;$('#hint').style.opacity=0}
 hurt(dmg);hud()}
function ko(){endCharge(true);handsUpT=0;shedNotes();if(counter)endCounter(null);endRide(false);if(B.ice)shatterIce();boxT=0;if(B.boxHat){B.boxHat.scale.multiplyScalar(.7);toDebris(B.boxHat,new V3(pick([-1.8,1.8]),3.4,-1.2),.2,{life:2.5});B.boxHat=null}$('#frost').style.opacity=0;
 state='ko';koT=0;resShown=false;regen=false;stunT=0;lureT=0;shout((catches().length&&Math.random()<.45&&cqv(1,2))||koLine(),3);stopBGM();sfx('ko');flash(.7);toast('참교육 완료!',true);
 B.cup.visible=false;$('#combo').style.display='none';setFever(false);$('#dopB').classList.remove('on');setDark(0);stage.classList.add('hidehud');
 B.expr.mode='ko';B.expr.ko=true;faceDirty=true;npcs.forEach(n=>n.cheer=4);sfx('cheer');
 for(let i=0;i<3;i++)setTimeout(()=>burst(new V3(rnd(-1.5,1.5),3.4,rnd(-.5,1)),'conf',36,0,{v:new V3(0,-.4,0),g:1.2,l:3,spread:1.5}),i*250)}

/* ================= targeting ================= */
const hitList=()=>[B.head,B.torso,B.pelvis,...B.armM,...B.handM,...B.legM];
function zoneOfHit(h){const z=h.object.userData.zone;if(z==='head'&&h.uv){const u=h.uv.x,v=h.uv.y;return (Math.abs(u-.25)<.12&&v>.28&&v<.64)?'face':'head'}return z}
function forced(z,cx){
 const r=cv.getBoundingClientRect(),[bx]=scr(B.hips.getWorldPosition(new V3())),right=(cx-r.left)>=bx;
 if(z==='face'){const px=256+rnd(-70,70),py=300+rnd(-50,50);return {obj:B.head,uv:new V2(px/FW,1-py/FH),lp:uvPt(px,py,B.R0),zone:'face'}}
 if(z==='head'){const px=256+rnd(-110,110),py=70+rnd(-20,40);return {obj:B.head,uv:new V2(px/FW,1-py/FH),lp:uvPt(px,py,B.R0),zone:'head'}}
 if(z==='body'){const f=.45+rnd(-.12,.2);return {obj:B.torso,uv:new V2(.5+rnd(-.06,.06),f),lp:new V3(rnd(-.08,.08),f*.8,B.rAt(f)*B.zs),zone:'body'}}
 if(z==='legs'){const i=right?1:0,m=B.legM[i];return {obj:m,uv:null,lp:new V3(rnd(-.03,.03),-.1+rnd(-.08,.06),m.userData.r*.95),zone:i?'legR':'legL'}}
 if(z==='butt')return {obj:B.pelvis,uv:null,lp:new V3(rnd(-.12,.12),rnd(-.08,.02),-.3),zone:'butt'};
 return forced('face',cx)}
const ray=new THREE.Raycaster();
function target(cx,cy,w){
 if(w.z)return forced(w.z,cx);
 const r=cv.getBoundingClientRect();
 ray.setFromCamera(new V2((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1),C);
 const h=ray.intersectObjects(hitList(),false)[0];
 if(h)return {obj:h.object,uv:h.uv&&(h.object===B.head||h.object===B.torso)?h.uv.clone():null,lp:h.object.worldToLocal(h.point.clone()),zone:zoneOfHit(h)||'body'};
 return forced(pick(['face','head','body']),cx)}
const wpOf=tg=>()=>tg.obj.localToWorld(tg.lp.clone());

/* ================= charge (hold → release) ================= */
const CH0=.22,CHMAX=1.25;
const chLevel=()=>{const c=t-chg.t0-CH0;return c<.45?1:c<CHMAX?2:3};
function startCharge(){const w=W[wi];chg.on=true;chg.m=(MK[w.id]||MK.slap)();chg.m.traverse(o=>{o.castShadow=false});S.add(chg.m);stage.classList.add('charging');chgSound(true);if(tapedT<=0)say(pick(CHG),9);fv='scared';faceDirty=true}
function endCharge(cancel){
 if(chg.on){stage.classList.remove('charging');chgSound(false);$('#ring').classList.remove('max');
  if(cancel){if(chg.m)S.remove(chg.m)}
  else if(W[wi].id==='water'){waterfall(W[wi],chg.tg,chg.lvl,chg.m)}
  else{const w=W[wi],tg=chg.tg,m=chg.m,lvl=chg.lvl,from=m.position.clone(),s0=m.scale.x;let k=0;
   addFx(m,dt=>{k+=dt/.11;const e=Math.min(1,k);m.position.lerpVectors(from,wpOf(tg)().add(new V3(0,0,.25)),e*e);m.rotation.z+=dt*20;m.scale.setScalar(s0*(1+e*.3));
    if(k<1)return true;doHit(w,tg,lvl);let a=0;addFx(m,d=>{a+=d;m.scale.setScalar(Math.max(.01,s0*1.3*(1-a*3)));m.rotation.z+=d*12;if(a<.33)return true;S.remove(m);return false});return false})}
  chg.m=null;talkUntil=Math.min(talkUntil,t+.3);fv=null;faceDirty=true}
 chg.on=false;chg.down=false;chg.lvl=0}
function updCharge(dt){
 if(!chg.down||state!=='play'||counter)return;
 if(!chg.on&&t-chg.t0>CH0)startCharge();
 if(!chg.on)return;
 const c=Math.min(1,(t-chg.t0-CH0)/CHMAX),lvl=chLevel();
 if(lvl!==chg.lvl){chg.lvl=lvl;$('#rl').textContent=lvl===3?'MAX!':lvl+'단계';$('#ring').classList.toggle('max',lvl===3);if(lvl===3){sfx('up');buzz(60)}}
 $('#rc').style.strokeDashoffset=264*(1-c);
 const rr=stage.getBoundingClientRect();$('#ring').style.transform=`translate(${chg.x-rr.left}px,${chg.y-rr.top}px)`;
 const P=wpOf(chg.tg)(),j=.02+c*.06;
 chg.m.position.set(P.x+.55+rnd(-j,j),P.y+.45+rnd(-j,j),P.z+.6);chg.m.rotation.set(0,-.3,-.5+Math.sin(t*30)*.12*c);chg.m.scale.setScalar(1+c*1.6);
 shake=Math.max(shake,.015+c*.07);sp.bvz+=rnd(-1,1)*c*1.5;sp.hvz+=rnd(-1,1)*c*2;
 chg.buzzT-=dt;if(chg.buzzT<=0){buzz(lvl===3?30:15);chg.buzzT=lvl===3?.09:.18}
 lastHit=Math.max(lastHit,t-.5)}

/* ================= physics & pose ================= */
function phys(dt){const s=sp,SPR=(a,v,k,c,lim)=>{s[v]+=(-k*s[a]-c*s[v])*dt;s[a]+=s[v]*dt;s[a]=clamp(s[a],-lim,lim)};
 SPR('bx','bvx',70,6,.8);SPR('bz','bvz',70,6,.8);SPR('hx','hvx',110,7,1);SPR('hz','hvz',110,7,1);SPR('hy','hvy',90,6,1.4);SPR('sq','svq',220,12,.35);SPR('aL','vaL',50,4,1.6);SPR('aR','vaR',50,4,1.6);SPR('pz','vpz',18,5,.75);SPR('fl','vfl',160,9,.55);
 hopV-=9.8*dt;hopY+=hopV*dt;if(hopY<0){hopY=0;hopV=hopV<-2?-hopV*.3:0}
 spinC+=(spinT-spinC)*Math.min(1,dt*12);twC+=(twT-twC)*Math.min(1,dt*7)}
let pv=0;
function pose(dt){if(!B)return;
 const L=(a,b,k)=>a+(b-a)*Math.min(1,dt*k),s=sp;
 const _cq=new THREE.Quaternion(),_cv=new V3();const sw=z=>Math.min(1,(zd[z]||0)/(LIMB(z)?175:ZTH[3]));
 for(let i=0;i<2;i++){const a=(zl[i?'armR':'armL']||0)>=3?0:sw(i?'armR':'armL'),l=(zl[i?'legR':'legL']||0)>=3?0:sw(i?'legR':'legL');B.armM[i*2].scale.set(1+a*.6,1,1+a*.6);B.armM[i*2+1].scale.set(1+a*.6,1,1+a*.6);B.handM[i].scale.set((1+a*.8),(1+a*.8)*1.1,(1+a*.8)*.85);B.legM[i].scale.set(1+l*.6,1,1+l*.6)}
 if(B.fem){B.pelvis.scale.x=1+sw('butt')*.06;B.pelvis.scale.z=.85+sw('butt')*.08}else B.pelvis.scale.x=1+sw('butt')*.16;
 for(const m of B.lumps){const g=m.userData.grow||1;if(m.scale.x<g)m.scale.setScalar(Math.min(g,m.scale.x+dt*8));else if(m.scale.x>g)m.scale.setScalar(Math.max(g,m.scale.x-dt*3))}
 B.stars.forEach((st,i)=>{st.visible=stunT>0||stg>=2&&state==='play';const a=t*4+i*2.09;st.position.set(Math.cos(a)*.42,B.R0*1.25+Math.sin(t*6+i)*.03,Math.sin(a)*.42);st.rotation.y=t*5});
 if(state==='ko'||state==='end')return;
 B.g.rotation.y=twC;
 const breath=Math.sin(t*1.8)*.015,talk=t<talkUntil&&tapedT<=0;
 const shiver=frozen>.2?Math.sin(t*60)*.02*frozen:0;
 const lu=lureT>0?1:0;
 B.body.rotation.x=s.bx+breath+lu*.5+(state==='setup'?Math.sin(t*1.2)*.02:0);B.body.rotation.z=s.bz+shiver+(stunT>0&&!lu?Math.sin(t*3)*.12:0);
 B.headG.rotation.set(s.hx+(talk?Math.sin(t*14)*.04:0)-lu*.2,s.hy+spinC,s.hz+(stunT>0?Math.sin(t*3+1)*.1:0));
 B.head.scale.set(1+s.sq*.6,1-s.sq,1+s.sq*.6);
 const limp=(zl.legL||0)>=3?0:(zl.legR||0)>=3?1:-1;
 B.hips.scale.set(1+s.fl*.6,Math.max(.4,1-s.fl),1+s.fl*.6);B.hips.position.y=.8*(1-s.fl*.6)+hopY+(limp>=0?Math.abs(Math.sin(t*7))*.04:0)-lu*.12;B.hips.position.z=-s.pz;
 B.legG.forEach((g,i)=>{g.rotation.x=L(g.rotation.x,(kickT>0&&i===kickI)?-1.1:limp===i?-.45:lu?.5:0,12);g.rotation.z=L(g.rotation.z,(kickT>0&&i===kickI)?(i?.3:-.3):0,12)});
 if(ride){B.g.position.x=ride.x;B.g.rotation.y=ride.spin;B.hips.position.y=.5+hopY;B.body.rotation.x=-.25;B.legG.forEach((g,i)=>{g.rotation.x=-1.35+Math.sin(t*20+i)*.15;g.rotation.z=(i?1:-1)*.15})}
 if(B.ice){B.body.rotation.z=Math.sin(t*50)*.01;B.headG.rotation.set(0,0,Math.sin(t*50)*.01)}
 const scared=chg.on,cast=[(zl.armL||0)>=3,(zl.armR||0)>=3];
 const idle=state==='play'&&t-lastHit>1.1&&!scared&&!regen&&!stunT&&!counter;
 pv=L(pv,idle||state==='setup'?1:0,6);
 const wind=counter&&counter.wind>0?1:0,thr=counter&&counter.throwT>0?1:0;
 for(let i=0;i<2;i++){const sd=i?1:-1;let x=0,z=sd*.12,el=-.25,y=0;
  const sip=regen&&!scared&&i===0&&!cast[0];
  if(i===1){x=-1.35*pv+Math.sin(t*9)*.15*pv;z=sd*(.25-.1*pv);el=-.3-.25*pv}
  x+=s[i?'aR':'aL']*.6;z+=sd*Math.abs(s[i?'aR':'aL'])*.3;
  if(sip){x=-.3;z=sd*.18;el=-1.75+Math.sin(t*3)*.06}
  if(scared){x=-2.1;z=sd*-.25;el=-1.2}
  if(pokeT>0){x=.55;z=sd*.6;el=-.9}
  if(earT>0){x=-2.4;z=sd*.55;el=-2.3}
  if(stunT>0&&!lu){x=.15+Math.sin(t*3+i)*.15;z=sd*.35;el=-.1}
  if(lu){x=-1.0;z=sd*.15;el=-.2}
  if(wind){x=-2.8;z=sd*.4;el=-1}
  if(thr){x=-1.4+Math.sin(t*22+i*3)*.8;z=sd*.3;el=-.4}
  if(cast[i]){const bl=cfg.body==='belly';x=-.1;z=sd*(bl?.42:.22);y=-sd*(bl?.6:.95);el=-1.4}
  if(boxT>0){x=-2.3+Math.sin(t*13+i*2.4)*.45;z=sd*.55;el=-1.1+Math.sin(t*11+i)*.4}
  if(ride){x=-2.7+Math.sin(t*16+i*3)*.2;z=sd*.6;el=-.3}
  if(B.ch.hold){x=-1.15;z=sd*-.15;el=-.9}
  if(handsUpT>0&&state==='play'){x=-2.8;z=sd*.32;el=-.05}
  const sh=B.sh[i];sh.rotation.x=L(sh.rotation.x,x,14);sh.rotation.z=L(sh.rotation.z,z,14);sh.rotation.y=L(sh.rotation.y,y,14);B.el[i].rotation.x=L(B.el[i].rotation.x,el,14)}
 if(skPose&&state==='skill')skPose(dt); B.cup.visible=regen&&!scared&&!cast[0];if(B.cup.visible){const hp=B.hd[0].getWorldPosition(_cv);_cv.y+=.05;_cv.z+=.1;_cv.x+=.03;B.cup.position.copy(B.hd[0].worldToLocal(_cv));B.cup.parent.getWorldQuaternion(_cq);B.cup.quaternion.copy(_cq.invert())}if(B.cuff)B.cuff[0].visible=!B.cup.visible&&!B.noCuff;}

/* ================= per-frame game logic ================= */
let thunderT=0,dripT=0;
function gameUpd(dt){
 if(state!=='play')return;
 const idle=t-lastHit,busy=chg.on||counter||stunT>0||t-pickT<1.5;
 if(healT>0){const k=Math.min(healT,dt)/1.4;hp=Math.min(HPM,hp+healPend*k);healT-=dt;regen=true;if(healT<=0){regen=false;faceDirty=true}hud()}
 else if(!first&&idle>2.5&&!busy&&hp<HPM){const rate=Math.min(.03,(idle-2.5)*.02)*(phase===3?1.3:1);hp=Math.min(HPM,hp+rate*HPM*dt);
  if(!regen){regen=true;faceDirty=true}if(!regenSaid&&idle>3.2){regenSaid=true;if(tapedT<=0)say(cq(.5)||pick(REGEN),2);sfx('heal')}}
 else if(regen&&(idle<=2.5||busy)){regen=false;faceDirty=true}
 if(combo&&idle>.9){combo=0;$('#combo').style.display='none'}
 fevUpd(dt);
 if(phase===3&&t>thunderT){thunderT=t+rnd(5,9);if(!opt.low)flash(.22);sfx('thunder')}
 if((zl.butt||0)>=2&&Math.random()<dt*((zl.butt||0)>=3?14:4))burst(B.pelvis.localToWorld(new V3(0,0,-.3)),(zl.butt||0)>=3?'fire':'smoke',1,.4,{g:-1.2,l:.6,grow:1});
 if(stunT>0){stunT-=dt;if(stunT<=0){stunT=0;B.expr.mode=null;fv=null;faceDirty=true;$('#hpb').classList.remove('stun')}}
 if(lureT>0){lureT-=dt;if(lureT<=0){if(lure){S.remove(lure);lure=null}B.expr.mode=null;faceDirty=true;say('어? 법카 어디 갔어?',1.4)}}
 if(tapedT>0){tapedT-=dt;if(tapedT<=0){B.expr.taped=0;faceDirty=true;say('퉤! 이제 말할 수 있다!',1.4)}}
 if(earT>0)earT-=dt;
 if(handsUpT>0)handsUpT-=dt; if(boxT>0){boxT-=dt;const h=B.boxHat;if(h){const q=h.userData.sq||0;h.userData.sq=q*Math.pow(.02,dt);h.scale.set(1.88*(1+q*.4),2.6*(1-q*.4),2.65*(1+q*.4));h.rotation.z=Math.sin(t*9)*.08}
  if(boxT<=0&&h){B.boxHat=null;h.scale.multiplyScalar(.7);toDebris(h,new V3(pick([-1.8,1.8]),3.6,-1.2),.2,{life:2.5});sfx('box');say('푸하!! 숨 막혀 죽는 줄…',1.6);faceDirty=true}}
 if(iceT>0){iceT-=dt;if(iceT<=0)meltIce()}
 $('#frost').style.opacity=Math.min(1,frozen*1.1+(B.ice?.4:0));
 if(frozen>0){frozen=Math.max(0,frozen-dt*.05);if(Math.abs(B.expr.frozen-frozen)>.05){B.expr.frozen=frozen;faceDirty=true}}
 if(wetT>0){wetT-=dt;dripT-=dt;if(dripT<=0){dripT=.12;burst(B.headG.localToWorld(new V3(rnd(-.3,.3),-.1,rnd(0,.3))),'drop',1,0,{mat:'water',v:new V3(0,-.5,0),vr:.1,g:6,l:.6})}}
 if(!chg.on&&!counter&&t>talkUntil+1.6&&!regen&&stunT<=0)say(hp<HPM*.3?pick(LOW):vLine(),2.6)}
