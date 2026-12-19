
/* ================= game state ================= */
let t=0,B=null,HPM=1000,hp=1000,combo=0,maxCombo=0,hits=0,specials=0,skills=0,weakHits=0,use={},lastHit=-9,dop=0,regen=false,regenSaid=false,pendKO=false,first=true,fever=false;
let stunT=0,talkUntil=0,t0=0,ts=1,slowT=0,hs=0,shake=0,fovK=0,flinch=0,fv=null,wi=0,lastW=null,lastSk=null,recOn=false,finisher=null,awake=false,usedMom=false;
let cWon=0,cLost=0,cNext=0,cMarks=[.6,.25],counter=null,koT=0,resShown=false,endPick=null,faceDirty=true,faceT=0,pickT=-9,slapSide=1,hairPull=0;
let zd={},zl={},kickT=0,kickI=0,pokeT=0,earT=0,frozen=0,wetT=0,tapedT=0,lureT=0,lure=null,covers=[],boxT=0,handsUpT=0,healT=0,healPend=0,sameN=0,sameW=null;
const sp={bx:0,bvx:0,bz:0,bvz:0,hx:0,hvx:0,hz:0,hvz:0,hy:0,hvy:0,sq:0,svq:0,aL:0,vaL:0,aR:0,vaR:0,pz:0,vpz:0,fl:0,vfl:0};
let spinT=0,spinC=0,twT=0,twC=0,hopY=0,hopV=0;
const chg={down:false,on:false,t0:0,x:0,y:0,tg:null,m:null,lvl:0,pid:null,buzzT:0};

/* ================= particles & debris ================= */
const PG={drop:SP(.035,6,4),star:new THREE.OctahedronGeometry(.05),staple:BX(.06,.012,.012),smoke:SP(.08,8,6),conf:BX(.06,.06,.01),fire:SP(.07,8,6),ice:BX(.05,.05,.05),key:BX(.05,.03,.05),flake:new THREE.OctahedronGeometry(.03),heart:SP(.05,8,6),spark:new THREE.TetrahedronGeometry(.04)};
const PM={drop:basic(0x6a3d1c),star:toon(0xffd23f),staple:toon(0x9aa5b1),red:basic(0xff3b30),smoke:basic(0x8a8a8a,{transparent:true,opacity:.55}),fire:basic(0xff8a1c),btn:basic(0xffffff),
 water:basic(0x7cc4ff,{transparent:true,opacity:.85}),ice:basic(0xdff4ff,{transparent:true,opacity:.8}),key:toon(0xf0f0f0),flake:basic(0xffffff),gold:basic(0xffd23f),pink:basic(0xff6fa8),soot:basic(0x2a2a2a,{transparent:true,opacity:.6}),coffee:basic(0x5a3418),soil:basic(0x5c3e26),dust:basic(0xb9a58a,{transparent:true,opacity:.5}),breath:basic(0xffffff,{transparent:true,opacity:.6})};
const CONF=[0xff3b30,0xffd23f,0x2f9e5b,0x2f6fd6,0xff4fa3].map(c=>basic(c,{side:THREE.DoubleSide}));
gpuKeep(...Object.values(PG),...Object.values(PM),...CONF);
let parts=[],debris=[],fx=[];
const PMAX=()=>opt.low?90:170;
function burst(p,kind,n,spd,o={}){if(opt.low&&n>8)n=Math.ceil(n*.6);if(parts.length>PMAX()*.6&&n>3)n=Math.ceil(n*.5);const over=parts.length+n-PMAX();if(over>0){const old=parts.splice(0,Math.min(over,parts.length));for(const q of old)S.remove(q.m)}for(let i=0;i<n;i++){const geo=PG[o.geo||kind]||PG.drop,mat=kind==='conf'?pick(CONF):PM[o.mat||kind]||PM.drop;const m=new THREE.Mesh(geo,mat);m.position.copy(p);if(o.spread)m.position.add(new V3(rnd(-o.spread,o.spread),rnd(-o.spread*.3,o.spread*.3),rnd(-o.spread*.5,o.spread*.5)));S.add(m);
 const v=o.v?o.v.clone().add(new V3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).multiplyScalar(o.vr===undefined?.4:o.vr)):new V3(rnd(-1,1),rnd(.2,1.4),rnd(.2,1)).normalize().multiplyScalar(spd*rnd(.5,1.2));
 const l=o.l||rnd(.4,.8);parts.push({m,v,l,l0:l,av:rnd(-10,10),g:o.g===undefined?7:o.g,grow:o.grow||0,sc:o.sc||1});m.scale.setScalar(o.sc||1)}}
function toDebris(m,v,h,o={}){if(m.parent!==S)S.attach(m);m.traverse(c=>{if(c.isMesh)c.raycast=noRay});debris.push({m,v,h,av:o.av||new V3(rnd(-8,8),rnd(-8,8),rnd(-8,8)),fl:!!o.fl,lay:o.lay,s:rnd(6),rest:false,life:o.life||0});
 if(debris.length>(opt.low?32:48)){const i=debris.findIndex(d=>d.rest);const d=debris.splice(i<0?0:i,1)[0];S.remove(d.m)}}
function clearDebris(){for(const d of debris)S.remove(d.m);for(const p of parts)S.remove(p.m);for(const f of fx)if(f.m)S.remove(f.m);debris=[];parts=[];fx=[]}
function addFx(m,f){f.m=m;fx.push(f)}
function timeline(ev,dur,onEnd){let T=0,i=0;ev.sort((a,b)=>a[0]-b[0]);const f=dt=>{T+=dt;while(i<ev.length&&ev[i][0]<=T){try{ev[i][1]()}catch(e){console.error(e)}i++}if(T<dur)return true;if(onEnd)onEnd();return false};fx.push(f);return f}
function ringWave(p,col,size=14,dur=.6){const r=new THREE.Mesh(new THREE.TorusGeometry(.3,.05,6,40),basic(col,{transparent:true,opacity:1}));r.rotation.x=Math.PI/2;r.position.copy(p);S.add(r);let b=0;addFx(r,dt=>{b+=dt;r.scale.setScalar(1+b*size);r.material.opacity=Math.max(0,1-b/dur);if(b<dur)return true;S.remove(r);return false})}

/* ================= audio ================= */
let AC=null,NB=null,BUS=null,chgOsc=null,mGain=null,mTimer=0,mStep=0,mNext=0,loopSnd=null;
function au(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)();NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const cmp=AC.createDynamicsCompressor();cmp.threshold.value=-14;cmp.ratio.value=5;cmp.connect(AC.destination);BUS=AC.createGain();BUS.gain.value=.9;BUS.connect(cmp);
 mGain=AC.createGain();mGain.gain.value=opt.bgm?.42:0;mGain.connect(cmp)}catch(e){AC=null}}
function tone(ty,f0,f1,du,v,dl=0,dst){const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+dl;o.type=ty;o.frequency.setValueAtTime(f0,s);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),s+du);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+.004);g.gain.exponentialRampToValueAtTime(.001,s+du);o.connect(g).connect(dst||BUS);o.start(s);o.stop(s+du+.03)}
function nz(ft,f,q,du,v,dl=0,dst,at_,f1){const b=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain(),s=at_!==undefined?at_:AC.currentTime+dl;b.buffer=NB;b.loop=du>.9;fl.type=ft;fl.frequency.setValueAtTime(f,s);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,s+du);fl.Q.value=q;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+du);b.connect(fl).connect(g).connect(dst||BUS);b.start(s,rnd(.5));b.stop(s+du+.03)}
const ring_=(f,du,v,dl=0)=>[1,2.76,5.4].forEach((k,i)=>tone('sine',f*k,f*k*.998,du/(i+1),v/(i+1.5),dl));
const clk=(f,v,dl=0)=>{tone('square',f,f*.7,.025,v,dl);nz('highpass',4000,1,.02,v*2,dl)};
const thud=(f,v,dl=0)=>{tone('sine',f,f*.35,.16,v,dl);nz('lowpass',600,.8,.09,v*1.4,dl)};
const SFX={
 slap(){nz('highpass',2200,.7,.09,1.1);nz('bandpass',900,1.2,.05,.6);tone('sine',260,110,.08,.35)},
 knuckle(){tone('sine',820,260,.07,.6);nz('bandpass',1400,2,.04,.7);tone('triangle',1600,1500,.05,.1,.03)},
 hair(){nz('highpass',2600,.6,.2,.55,0,0,undefined,6000);tone('sawtooth',500,1500,.13,.05);clk(3000,.08,.12)},
 kick(){thud(180,.55);tone('square',240,90,.08,.16);nz('bandpass',2500,1.5,.03,.4,.01)},
 poke(){tone('sine',320,1600,.22,.3);tone('triangle',1600,600,.16,.12,.2);nz('highpass',5000,1,.04,.2,.02)},
 stapler(){tone('square',2300,1600,.03,.13);nz('highpass',4200,1,.035,.55);clk(1200,.12,.035)},
 fever(){[0,.16,.32].forEach((d,i)=>{[466,587,698].forEach(f=>tone('sawtooth',f*(i===2?1:1),f*(i===2?.985:1),i===2?.6:.12,.16,d))});nz('highpass',2000,.4,.5,.3,0,0,undefined,8000);for(let i=0;i<6;i++)tone('square',880*Math.pow(2,i/6),900*Math.pow(2,i/6),.06,.08,.75+i*.05);tone('sine',1568,1568,.3,.12,1.1);tone('sine',2093,2093,.4,.12,1.18)},
 fevhit(){const sc=[0,4,7,12,16,19,24,28],n=sc[combo%8];tone('square',523*Math.pow(2,n/12),523*Math.pow(2,n/12),.08,.09);tone('sine',1046*Math.pow(2,n/12),1046*Math.pow(2,n/12),.12,.06,.03);nz('bandpass',2500,1,.05,.25)},
 fevEnd(){tone('sawtooth',700,120,.5,.14);tone('square',350,60,.5,.06,.05)},
 postit(){nz('bandpass',3200,.8,.07,.55,0,0,undefined,1500);tone('sine',700,500,.04,.15,.05);nz('lowpass',900,.6,.05,.4,.06)},
 tape(){nz('bandpass',2400,4,.24,.4,0,0,undefined,5200);tone('sawtooth',180,240,.22,.035);clk(2000,.06,.24)},
 namecard(){nz('bandpass',1800,.9,.16,.4,0,0,undefined,6000);tone('triangle',3100,2900,.22,.12,.12);tone('triangle',4650,4500,.2,.06,.12)},
 keyboard(){nz('bandpass',500,.6,.12,.5,0,0,undefined,2200);thud(110,.9,.09);tone('square',80,40,.15,.2,.09);for(let i=0;i<16;i++)clk(rnd(1300,3000),.1,.1+i*.022+rnd(.015))},
 slipper(){nz('lowpass',1300,.7,.1,1.1);tone('sine',180,80,.09,.4);nz('highpass',3000,.7,.03,.4)},
 cup(){nz('bandpass',900,.8,.28,.75,0,0,undefined,400);tone('sine',420,110,.18,.3);for(let i=0;i<4;i++)tone('sine',rnd(2800,4200),rnd(2600,4000),.06,.08,.08+i*.05)},
 wrench(){thud(160,.7);ring_(1900,.5,.12,.01);tone('square',220,70,.12,.15)},
 board(){nz('bandpass',650,1.4,.1,1.1);tone('sine',300,120,.09,.35);nz('highpass',2500,.7,.04,.4)},
 paper(){nz('bandpass',3600,.5,.3,.5,0,0,undefined,2000);nz('bandpass',2800,.6,.2,.35,.08)},
 law(){thud(95,.9);nz('lowpass',300,.6,.25,.9);[523,659,784].forEach((f,i)=>tone('sine',f,f*1.002,.9,.06,.06+i*.01))},
 leave(){thud(140,.6);clk(900,.2,.01);ring_(1320,1.1,.14,.12);ring_(1760,.9,.1,.3)},
 recorder(){tone('square',1760,1760,.08,.08);tone('square',1760,1760,.08,.08,.14);nz('bandpass',600,3,.45,.15,.25)},
 alarm(){for(let i=0;i<14;i++){tone('square',i%2?2100:2600,i%2?2090:2590,.045,.07,i*.05)}clk(500,.1)},
 tamb(){for(let i=0;i<6;i++)tone('triangle',rnd(4600,7200),rnd(4200,6800),.09,.05,i*.018);nz('highpass',6500,.8,.16,.4);nz('bandpass',900,1,.04,.3)},
 drum(){for(let i=0;i<10;i++)thud(rnd(150,190),.28,i*.055);nz('highpass',5000,1,.3,.25,.55)},
 ding(){tone('sine',1175,1175,.45,.16);tone('sine',880,880,.7,.16,.32)},
 door(){nz('lowpass',700,.6,.35,.45,0,0,undefined,250);thud(85,.7,.33)},
 whistle(){for(let i=0;i<10;i++)tone('square',2700+(i%2)*90,2650,.06,.06,i*.06);tone('square',2700,2600,.3,.06,.6)},
 boo(){tone('sawtooth',196,180,.35,.12);tone('sawtooth',147,120,.6,.13,.35);tone('square',98,80,.6,.06,.35)},
 offkey(){const f=rnd(300,620);tone('sawtooth',f,f*rnd(.8,1.2),.2,.05);tone('square',f*1.06,f*.9,.2,.025)},
 whistle2(){tone('square',2600,2500,.09,.05)},
 stamp(){tone('sine',110,40,.3,.9);nz('lowpass',500,.6,.25,1);clk(700,.3,.02);tone('square',70,40,.2,.18)},
 copier(){tone('sawtooth',140,160,.18,.06);nz('bandpass',2800,1.2,.16,.35);for(let i=0;i<3;i++)nz('bandpass',3600,.6,.05,.25,i*.05)},
 water(){nz('lowpass',1500,.5,.32,.8,0,0,undefined,600);nz('bandpass',500,1,.25,.4);tone('sine',300,180,.1,.15)},
 aircon(){tone('square',2200,2200,.05,.07);tone('square',2200,2200,.05,.07,.08);tone('square',2600,2600,.08,.07,.16);for(let i=0;i<5;i++)tone('sine',rnd(3000,5200),rnd(2800,5000),.08,.04,.2+i*.06)},
 wind(){nz('bandpass',700,.5,1.6,.7,0,0,undefined,2600);nz('highpass',3500,.5,1.4,.22,.1);tone('sine',90,70,1.4,.06)},
 freeze(){for(let i=0;i<12;i++)tone('triangle',rnd(2500,6000),rnd(3000,7000),.05,.06,i*.04);nz('highpass',5000,.8,.6,.3);tone('sine',1200,300,.5,.08)},
 glass(){nz('highpass',3000,.6,.4,1);for(let i=0;i<14;i++)tone('triangle',rnd(2500,7000),rnd(2000,6000),.12,.07,i*.02);thud(140,.5)},
 chair(){thud(120,.8);nz('highpass',2000,.6,.15,.5,.01);clk(900,.2,.04);tone('square',300,120,.12,.1,.02)},
 roll(){for(let i=0;i<9;i++)nz('lowpass',260+i*20,.6,.05,.45,i*.035);tone('sawtooth',60,90,.32,.05)},
 wheee(){tone('sine',500,1700,.45,.12);tone('sine',1700,400,.6,.1,.5);for(let i=0;i<18;i++)nz('lowpass',300,.6,.05,.3,i*.065)},
 resign(){nz('bandpass',4800,.6,.18,.4,0,0,undefined,2000);[[220,0],[261,.0],[311,.0]].forEach(([f])=>tone('sawtooth',f,f*.99,.7,.05,.08));thud(90,.5,.09)},
 corp(){clk(1800,.25);clk(2400,.2,.06);[2093,2637,3136,4186].forEach((f,i)=>tone('sine',f,f,.35,.1,.12+i*.05));tone('triangle',1046,1046,.6,.08,.15)},
 fall(){nz('lowpass',2200,.4,1.9,.9,0,0,undefined,500);nz('bandpass',700,.8,1.6,.55,.05);nz('highpass',3000,.5,1.4,.3,.1);tone('sine',140,50,.5,.6,.05);for(let i=0;i<10;i++)tone('sine',rnd(500,1200),rnd(250,500),.06,.06,.1+i*.14)},
 jug(){tone('sine',180,70,.22,.7);nz('bandpass',400,1.5,.12,.7);tone('triangle',360,340,.3,.18,.01);nz('lowpass',900,.6,.35,.5,.08,0,undefined,300);for(let i=0;i<5;i++)tone('sine',rnd(600,1100),rnd(300,600),.07,.07,.12+i*.05)},
 pot(){thud(150,.6);nz('highpass',2500,.6,.25,.9,.01);for(let i=0;i<12;i++)tone('triangle',rnd(1800,4600),rnd(1500,4000),.07,.08,.01+i*.018);nz('lowpass',700,.6,.3,.4,.05)},
 box(){nz('lowpass',500,.7,.14,1.2);tone('sine',140,70,.12,.4);nz('bandpass',3000,.6,.25,.3,.06,0,undefined,1500)},
 // events
 up(){[523,659,784,1047].forEach((f,i)=>tone('square',f,f*1.001,.09,.07,i*.07))},
 crit(){tone('square',1200,2400,.12,.1);tone('square',1600,3200,.12,.08,.06)},
 boom(){tone('sine',140,28,.9,.9);nz('lowpass',500,.6,.9,1);tone('square',90,40,.5,.22)},
 thunder(){nz('lowpass',300,.5,1.4,1);nz('highpass',2000,.5,.15,.6);tone('sawtooth',80,30,.8,.2)},
 whoosh(){nz('bandpass',600,.5,.4,.4,0,0,undefined,2400)},
 bell(){[1568,1976,2349,3136].forEach((f,i)=>tone('sine',f,f*1.001,1.2,.12,i*.18))},
 heal(){tone('sine',500,900,.2,.06);tone('sine',750,1300,.2,.04,.1)},
 ko(){tone('sawtooth',400,300,.35,.12);tone('sawtooth',300,220,.35,.12,.38);tone('sawtooth',220,100,.8,.12,.76)},
 warn(){for(let i=0;i<3;i++){tone('square',880,880,.12,.12,i*.3);tone('square',660,660,.12,.12,i*.3+.15)}},
 tap(){tone('triangle',900,1400,.06,.14);nz('highpass',3000,1,.03,.3)},
 pop(){tone('sine',600,1500,.08,.25);nz('bandpass',2500,1,.05,.3)},
 miss(){tone('sawtooth',300,120,.25,.12);nz('lowpass',600,.7,.15,.5)},
 mash(){tone('square',rnd(300,420),rnd(200,260),.05,.06)},
 win(){[784,988,1175,1568].forEach((f,i)=>tone('square',f,f,.1,.08,i*.08));thud(120,.6,.32);clk(800,.3,.32)},
 lose(){[392,349,311,262].forEach((f,i)=>tone('triangle',f,f*.98,.18,.12,i*.15))},
 cut(){nz('bandpass',800,.5,.35,.5,0,0,undefined,3000);[523,784,1047].forEach((f,i)=>tone('square',f,f,.08,.07,.2+i*.06))},
 notif(){tone('sine',1320,1320,.07,.12);tone('sine',1760,1760,.1,.1,.08)},
 step(){nz('lowpass',500,.7,.05,.35)},
 cheer(){for(let i=0;i<10;i++)nz('bandpass',rnd(1000,2500),2,.3,.12,i*.05)},
 camera(){clk(3000,.2);nz('highpass',5000,.6,.08,.4,.02)},
 ufo(){const o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),g=AC.createGain(),s=AC.currentTime;o.type='sine';o.frequency.value=600;l.frequency.value=7;lg.gain.value=180;l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(.08,s+.3);g.gain.exponentialRampToValueAtTime(.001,s+2.6);o.connect(g).connect(BUS);o.start(s);l.start(s);o.stop(s+2.7);l.stop(s+2.7)},
 quack(){tone('sawtooth',500,380,.12,.1);tone('sawtooth',520,400,.12,.08,.16)},
 robot(){for(let i=0;i<6;i++)tone('square',rnd(300,900),rnd(300,900),.07,.06,i*.08)},
 rain(){nz('highpass',2500,.4,2.5,.12)},
 tick(){clk(2400,.1)},
 beep(){tone('square',520,520,.55,.13);tone('square',523,523,.55,.06)},
 rumble(){nz('lowpass',180,.5,1.2,1.1);tone('sawtooth',55,40,1.1,.16)},
 hell(){tone('sawtooth',220,90,.9,.1);tone('sawtooth',233,95,.9,.08,.05);nz('lowpass',400,.4,.8,.5)},
 zap(){tone('sawtooth',1200,200,.2,.12);nz('highpass',3000,.6,.2,.4)}
};
function sfx(id){if(!AC||opt.mute)return;try{const f=SFX[id];if(f)f()}catch(e){}}
function chgSound(on){if(!AC)return;try{
 if(on&&!chgOsc&&!opt.mute){const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type='sawtooth';f.type='lowpass';f.frequency.value=900;o.frequency.setValueAtTime(70,AC.currentTime);o.frequency.exponentialRampToValueAtTime(420,AC.currentTime+1.4);g.gain.value=.06;o.connect(f).connect(g).connect(BUS);o.start();chgOsc={o,g}}
 if(!on&&chgOsc){chgOsc.g.gain.setTargetAtTime(.0001,AC.currentTime,.02);chgOsc.o.stop(AC.currentTime+.1);chgOsc=null}}catch(e){chgOsc=null}}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* comic BGM: oompah in C, faster with drums, then minor chase; duel = tense ostinato */
const MUS={1:{bpm:134,roots:[0,5,0,7],ch:[[0,4,7],[5,9,12],[0,4,7],[7,11,14]],mel:[0,null,4,7,9,null,7,null,5,null,9,12,9,null,null,null,4,null,7,12,11,null,9,null,7,null,5,4,2,null,null,null],dr:0},
 2:{bpm:152,roots:[0,5,0,7],ch:[[0,4,7],[5,9,12],[0,4,7],[7,11,14]],mel:[12,11,12,7,9,7,4,7,9,null,12,14,12,null,9,null,7,9,11,12,14,12,11,9,7,5,4,2,0,null,7,null],dr:1},
 3:{bpm:162,roots:[9,5,7,4],ch:[[9,12,16],[5,9,12],[7,11,14],[4,8,11]],mel:[16,15,16,12,9,12,16,null,17,16,14,12,11,null,14,null,14,12,11,12,9,11,12,14,16,null,20,null,16,null,null,null],dr:2},
 4:{bpm:176,roots:[2,2,3,1],ch:[[2,5,9],[2,5,9],[3,7,10],[1,4,8]],mel:[14,null,14,13,14,null,17,null,14,null,14,13,14,null,20,null,15,null,15,14,15,null,19,null,13,null,16,null,19,null,22,null],dr:2},
 7:{bpm:146,roots:[4,4,0,11],ch:[[4,7,11],[4,7,11],[0,4,7],[11,15,18]],mel:[16,null,16,19,null,16,21,null,16,null,16,14,null,16,12,null,16,null,16,19,null,16,23,21,19,null,16,null,14,null,11,null],dr:2},
 6:{bpm:168,roots:[0,9,5,7],ch:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],mel:[],dr:3},
 5:{bpm:96,roots:[0,9,5,7],ch:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],mel:[12,null,16,null,19,null,16,null,21,null,19,16,17,null,null,null,17,null,21,null,24,null,21,null,19,null,17,16,14,null,null,null],dr:0}};
let musK=1;
const m2f=m=>440*Math.pow(2,(m-69)/12);
function note(ty,m,tm,du,v){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=m2f(m);g.gain.setValueAtTime(.0001,tm);g.gain.linearRampToValueAtTime(v,tm+.008);g.gain.exponentialRampToValueAtTime(.0001,tm+du);o.connect(g).connect(mGain);o.start(tm);o.stop(tm+du+.02)}
function drum(k,tm){if(k==='k'){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,tm);o.frequency.exponentialRampToValueAtTime(40,tm+.12);g.gain.setValueAtTime(.45,tm);g.gain.exponentialRampToValueAtTime(.001,tm+.14);o.connect(g).connect(mGain);o.start(tm);o.stop(tm+.16)}
 else if(k==='s')nz('highpass',1500,.6,.11,.22,0,mGain,tm);else nz('highpass',7000,.6,.03,.07,0,mGain,tm)}
/* comic main theme (phase 1-2): swung oompah bass, kazoo lead, xylophone, claps, slide-whistle gags */
const COMIC={roots:[0,5,7,0,9,5,7,0],ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7],[9,12,16],[5,9,12],[7,11,14,17],[0,4,7]],
 mel:[0,null,4,7,9,7,4,null, 5,null,9,12,9,null,5,null, 7,null,11,14,12,11,7,null, 12,null,7,null,4,5,7,null,
      9,null,12,null,16,null,12,9, 5,null,9,null,12,14,12,9, 7,11,14,17,14,11,7,5, 4,null,2,null,0,null,null,null],
 mel2:[12,null,16,19,21,19,16,null, 17,null,21,24,21,null,17,null, 19,null,23,26,24,23,19,null, 24,null,19,null,16,17,19,null,
      21,19,21,24,28,null,24,21, 17,16,17,21,24,26,24,21, 19,23,26,29,26,23,19,17, 16,null,14,null,12,null,null,null]};
function kazoo(m,tm,du,v){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(m2f(m-.6),tm);o.frequency.linearRampToValueAtTime(m2f(m),tm+.035);
 l.frequency.value=6.5;lg.gain.value=m2f(m)*.012;l.connect(lg).connect(o.frequency);f.type='bandpass';f.frequency.value=1300;f.Q.value=1.6;g.gain.setValueAtTime(.0001,tm);g.gain.linearRampToValueAtTime(v,tm+.02);g.gain.setValueAtTime(v*.85,tm+du*.7);g.gain.exponentialRampToValueAtTime(.0001,tm+du);
 o.connect(f).connect(g).connect(mGain);o.start(tm);l.start(tm);o.stop(tm+du+.02);l.stop(tm+du+.02)}
function xylo(m,tm,v){note('sine',m,tm,.18,v);note('sine',m+24,tm,.05,v*.35)}
function slide(tm,up){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(up?700:1500,tm);o.frequency.exponentialRampToValueAtTime(up?1700:450,tm+.28);g.gain.setValueAtTime(.0001,tm);g.gain.linearRampToValueAtTime(.06,tm+.03);g.gain.exponentialRampToValueAtTime(.0001,tm+.3);o.connect(g).connect(mGain);o.start(tm);o.stop(tm+.32)}
function boing(tm){const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(420,tm);o.frequency.exponentialRampToValueAtTime(110,tm+.35);l.frequency.value=22;lg.gain.value=40;l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(.12,tm);g.gain.exponentialRampToValueAtTime(.0001,tm+.4);o.connect(g).connect(mGain);o.start(tm);l.start(tm);o.stop(tm+.42);l.stop(tm+.42)}
function clap(tm){for(let i=0;i<3;i++)nz('bandpass',1400,1.2,.05,.16,0,mGain,tm+i*.009)}
function wood(tm,hi){note('sine',hi?84:79,tm,.05,.09)}
function schedComic(step,tm){const fast=musK===2,spb=60/MUS[musK].bpm/2,s=step%8,bar=Math.floor(step/8)%8,sw=s%2?spb*.3:0,T=tm+sw,root=COMIC.roots[bar],ch=COMIC.ch[bar];
 if(s===0)note('triangle',36+root,T,.22,.34);if(s===4)note('triangle',36+root+(bar===6?5:7),T,.2,.3);if(s===7&&(bar===3||bar===7))note('triangle',36+root+11,T,.12,.22);
 if(s===2||s===6)ch.forEach(c=>note('square',60+c,T,.07,.022));
 const ml=fast&&Math.floor(step/64)%2?COMIC.mel2:COMIC.mel,mi=step%64,mn=ml[mi];
 if(mn!=null){let n=1;while(n<3&&ml[(mi+n)%64]==null)n++;kazoo(72+mn-(ml===COMIC.mel2?12:0),T,spb*n*.92,fast?.075:.065)}
 if(s===3||s===7)xylo(84+ch[(s===3?1:2)%ch.length],T,.045);
 if(fast&&s%2===1)xylo(96+ch[0],T,.02);
 if(s===0||s===4)drum('k',tm);if(s===2||s===6)clap(T);drum('h',T);if(s===5&&bar%2===1)wood(T,true);if(fast&&s===7)drum('s',T);
 if(s===6&&(bar===3))slide(T,true);if(s===4&&bar===7)boing(T);if(s===6&&bar===7&&fast)slide(T,false)}
/* fever: eurodance — four on the floor, octave bass, arp lead, open hats, claps, risers */
function schedFever(step,tm){const spb=60/168/2,s=step%8,bar=Math.floor(step/8)%4,ch=MUS[6].ch[bar],root=MUS[6].roots[bar];
 if(s%2===0)drum('k',tm);else nz('highpass',6000,.7,.09,.13,0,mGain,tm);if(s===2||s===6)clap(tm);
 note('sawtooth',36+root+(s%2?12:0),tm,spb*.8,.09);
 for(let k=0;k<2;k++){const c=ch[(step*2+k)%ch.length];note('square',72+c+(Math.floor(step/16)%2?12:0),tm+k*spb/2,spb*.45,.035)}
 if(s===0)ch.forEach(c=>note('sawtooth',60+c,tm,spb*3.6,.022));
 if(s===7&&bar===3){const o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(300,tm);o.frequency.exponentialRampToValueAtTime(1800,tm+spb);g.gain.setValueAtTime(.0001,tm);g.gain.linearRampToValueAtTime(.05,tm+spb*.8);g.gain.exponentialRampToValueAtTime(.0001,tm+spb);o.connect(g).connect(mGain);o.start(tm);o.stop(tm+spb+.02)}}
function sched(step,tm){if(musK===6)return schedFever(step,tm);if(musK<=2)return schedComic(step,tm);const M=MUS[musK],bar=Math.floor(step/8)%4,s=step%8,root=M.roots[bar];
 if(s===0||s===4)note('triangle',36+root+(s===4?7:0),tm,.2,.3);
 if(s===2||s===6)M.ch[bar].forEach(c=>note('square',60+c,tm,.08,.02));
 const mn=M.mel[step%32];if(mn!=null)note(musK>=3?'square':'triangle',72+mn,tm,.15,musK>=3?.03:.065);
 if(M.dr>=1){if(s%4===0)drum('k',tm);if(s===2||s===6)drum('s',tm);drum('h',tm)}
 if(M.dr>=2&&s%2===1)drum('h',tm+60/M.bpm/4)}
function bgmTick(){if(!AC)return;const spb=60/MUS[musK].bpm/2;if(mNext<AC.currentTime-.2)mNext=AC.currentTime+.05;while(mNext<AC.currentTime+.12){try{sched(mStep,mNext)}catch(e){console.error("BGM",e.message)}mNext+=spb;mStep++}}
const adMus=k=>(typeof isAd==='function'&&isAd()&&k<=3)?7:k;
function startBGM(k){if(k)musK=adMus(k);if(!AC||!opt.bgm)return;mNext=AC.currentTime+.08;mStep=0;clearInterval(mTimer);mTimer=setInterval(bgmTick,25)}
function setMus(k){musK=adMus(k)}
function stopBGM(){clearInterval(mTimer);mTimer=0}
function fanfare(){if(!AC||!opt.bgm)return;const s=AC.currentTime+.05;[[72,0],[76,.14],[79,.28],[84,.42]].forEach(([m,d])=>note('square',m,s+d,.16,.06));[72,76,79,84].forEach(m=>note('triangle',m,s+.6,1.2,.07));note('triangle',48,s+.6,1.2,.25)}
function jingle(kind){if(!AC||!opt.bgm)return;const s=AC.currentTime+.05;
 const J={sad:[[67,0,.4],[65,.4,.4],[63,.8,.4],[62,1.2,1]],weird:[[72,0,.2],[78,.2,.2],[71,.4,.2],[77,.6,.2],[70,.8,.6]],hero:[[67,0,.15],[72,.15,.15],[76,.3,.15],[79,.45,.5],[76,.95,.15],[79,1.1,.8]],dream:[[84,0,.3],[79,.3,.3],[76,.6,.3],[72,.9,1]]}[kind]||[];
 J.forEach(([m,d,du])=>{note('triangle',m,s+d,du,.08);note('square',m-12,s+d,du,.02)})}

/* ================= ui helpers ================= */
const bub=$('#bub'),bub2=$('#bub2'),fxl=$('#fxl');
let bub2T=0,bub2P=null,b2s=null,bubR=null;
function say(s,d){if(tapedT>0&&state==='play')s=pick(['음음음!!','으읍! 읍!','(웅얼웅얼)','음음 음음음!!']);else if(boxT>0&&state==='play'&&!/박스/.test(s))s=pick(['(박스 안에서) 웅웅!!','(박스) 누구야!!','(박스) 여기 어디야?!']);bub.textContent=s;bub.className='tlb on';talkUntil=t+d}
function shout(s,d){say(s,d);bub.classList.add('shout')}
let quipT=0,quipLast='';const QUIPS=['쌤통','빌런 야호','벌받네','잘한다','오이쉬','마떼루요','ㅋㅋㅋ','나이스~','속 시원','한 번 더!','캬~','사이다','오예'];
function npcQuip(big){if(counter||t<quipT||!big||Math.random()>.8||!npcs.length)return;quipT=t+rnd(2,3);
 const r=stage.getBoundingClientRect(),hb=$('#hud').getBoundingClientRect().bottom-r.top,[hx,hy]=scr(B.headG.getWorldPosition(new V3())),[ex]=scr(B.headG.localToWorld(new V3(B.R0*1.12,0,0))),rp=Math.abs(ex-hx)*1.25;
 const c=npcs.map(n=>{const[x,y]=scr(n.h.getWorldPosition(new V3()).add(new V3(0,.3,0)));return {n,x,y}}).filter(o=>!(bub2.classList.contains('on')&&bub2P===o.n)&&o.x>68&&o.x<r.width-40&&o.y>hb+24&&o.y<r.height*.8&&Math.hypot(o.x-hx,o.y-hy)>rp+40&&!(o.x>hx-rp&&o.x<hx+rp));
 if(!c.length)return;const o=pick(c);let q=pick(QUIPS);if(q===quipLast)q=pick(QUIPS);quipLast=q;
 const e=document.createElement('div');e.className='nq';e.textContent=q;e.style.left=o.x+'px';e.style.top=o.y+'px';stage.appendChild(e);setTimeout(()=>e.remove(),850)}
function tailTo(el,bx,by,w,h,tx,ty,m=26){const sd=ty>by+h*.5?'b':'t',o=clamp(tx-bx,Math.min(m,w/2),Math.max(w-m,w/2)),dx=tx-(bx+o),dy=Math.max(10,sd==='b'?ty-(by+h):by-ty),k=clamp(dx/dy,-1.1,1.1);
 if(el.dataset.t!==sd)el.dataset.t=sd;el.style.setProperty('--to',Math.round(o)+'px');el.style.setProperty('--tx',`calc(50% + ${(k*.55).toFixed(2)} * var(--ts,24px))`)}
function tailAt(el,p){const[x,y]=scr(p);tailTo(el,el.offsetLeft,el.offsetTop,el.offsetWidth,el.offsetHeight,x,y)}
function npcHidden(n){if(!B||!n||!n.h)return false;const r=stage.getBoundingClientRect(),[x,y]=scr(n.h.getWorldPosition(new V3()).add(new V3(0,.2,0))),[hx,hy]=scr(B.headG.getWorldPosition(new V3())),[ex]=scr(B.headG.localToWorld(new V3(B.R0*1.12,0,0))),rp=Math.abs(ex-hx)*1.25;return x<12||x>r.width-12||y<12||y>r.height-12||(Math.abs(x-hx)<rp*1.35&&y>hy-rp)}
function npcSay(i,s,d=1.6){let n=typeof i==='object'?i:npcs[i];if(!n)return;if(npcHidden(n)){const v=npcs.filter(o=>!npcHidden(o));if(v.length)n=v.includes(npcs[i])?npcs[i]:pick(v)}bub2.textContent=s;bub2.classList.add('on');bub2T=t+d;bub2P=n;b2s=null}
function scr(v){const p=v.clone().project(C),r=stage.getBoundingClientRect();return [(p.x+1)/2*r.width,(1-p.y)/2*r.height]}
function pop(txt,x,y,cls){const d=document.createElement('div');d.className=cls;d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';d.style.setProperty('--r',rnd(-16,16)+'deg');fxl.appendChild(d);setTimeout(()=>d.remove(),1100)}
let toastT=0;function toast(s,big){const e=$('#toast');e.textContent=s;e.classList.toggle('big',!!big);e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),big?1800:1300)}
function flash(a,col){if(opt.low)a*=.2;const f=$('#flash');f.style.background=col||'#fff';f.style.transition='none';f.style.opacity=a;requestAnimationFrame(()=>{f.style.transition='opacity .3s';f.style.opacity=0})}
function setDark(a){$('#dark').style.opacity=opt.low?a*.6:a}
function tint(col,a){const e=$('#tint');e.style.background=col||'transparent';e.style.opacity=a||0}
