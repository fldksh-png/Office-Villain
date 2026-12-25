/* ================= character (style A: toon cel + ink outline) ================= */
const SKINC='#ffd3b0',SKIN=0xffd3b0;
const EX=[194,318],EY=262,MY=340,FW=1024,FH=512;
const PROF={belly:[[0,.37],[.15,.44],[.33,.47],[.5,.45],[.66,.41],[.8,.36],[.9,.27],[.96,.16],[1,.02]],m:[[0,.33],[.2,.33],[.42,.35],[.62,.37],[.78,.34],[.9,.26],[.96,.15],[1,.02]],f:[[0,.29],[.18,.27],[.4,.31],[.6,.33],[.76,.3],[.88,.22],[.96,.11],[1,.02]]};
function rAtP(pr,f){for(let i=1;i<pr.length;i++){if(f<=pr[i][0]){const a=pr[i-1],b=pr[i],k=(f-a[0])/(b[0]-a[0]);const s=(1-Math.cos(k*Math.PI))/2;return a[1]+(b[1]-a[1])*s}}return pr[pr.length-1][1]}
function uvPt(px,py,r){const u=px/FW,v=1-py/FH,ph=u*Math.PI*2,th=(1-v)*Math.PI;return new V3(-r*Math.cos(ph)*Math.sin(th),r*Math.cos(th),r*Math.sin(ph)*Math.sin(th))}
const strk=(x,lw,c)=>{x.lineWidth=lw;x.strokeStyle=c||'#1b1b1b';x.lineCap=x.lineJoin='round';x.stroke()};
const ln=(x,pts,lw,c)=>{x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);strk(x,lw,c)};
function limbTo(a,b,r,col,p,o){const d=b.clone().sub(a),len=d.length();const m=part(capsule(r,Math.max(.001,len)),col,o);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new V3(0,1,0),d.normalize());p.add(m);return m}

/* ---------- torso textures by outfit ---------- */
function torsoTex(ch){const c=cvs(1024,512),x=c.getContext('2d'),o=ch.o,L='#1b1b1b',ol=5;
 const shade=(h,k)=>'#'+new THREE.Color(h).multiplyScalar(k).getHexString();
 const shirtV=(w,depth,col)=>{x.beginPath();x.moveTo(512-w,20);x.lineTo(512+w,20);x.lineTo(512,depth);x.closePath();x.fillStyle=col;x.fill()};
 const tie=(col,len)=>{x.beginPath();x.moveTo(490,36);x.lineTo(534,36);x.lineTo(550,len-40);x.lineTo(512,len);x.lineTo(474,len-40);x.closePath();x.fillStyle=col;x.fill();strk(x,ol);
  x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<5;i++){x.save();x.translate(512,80+i*40);x.rotate(-.5);x.fillRect(-40,-5,80,10);x.restore()}};
 if(o.out==='suit'||o.out==='blazer'){x.fillStyle=o.top;x.fillRect(0,0,1024,512);const f=o.out==='blazer';
  shirtV(f?96:118,f?250:300,o.shirt||'#ffffff');
  if(!f)tie(o.tie||'#e53b2f',290);else{x.beginPath();x.moveTo(470,24);x.quadraticCurveTo(512,70,554,24);strk(x,4,'#d9d9d9');if(o.gold){x.fillStyle='#f6f0e0';for(let i=0;i<9;i++){x.beginPath();x.arc(476+i*9,36+Math.sin(i/8*Math.PI)*30,6,0,7);x.fill();strk(x,2)}}}
  const sh=shade(o.top,.78);
  [-1,1].forEach(s=>{x.beginPath();x.moveTo(512+s*(f?96:118),20);x.lineTo(512+s*(f?150:170),150);x.lineTo(512+s*(f?104:120),170);x.lineTo(512+s*(f?16:20),f?250:300);x.lineTo(512,f?250:300);x.lineTo(512+s*(f?96:118),20);x.fillStyle=sh;x.fill();strk(x,ol)});
  x.fillStyle=L;(f?[[512,300],[512,370]]:[[512,345],[512,415]]).forEach(([bx,by])=>{x.beginPath();x.arc(bx,by,10,0,7);x.fill()});
  ln(x,[512,f?250:300,512,512],ol);
  // breast pocket + square
  ln(x,[630,200,700,200],ol);if(!f){x.beginPath();x.moveTo(640,200);x.lineTo(656,176);x.lineTo(676,200);x.fillStyle=o.gold?'#f3c33b':(o.tie||'#e53b2f');x.fill();strk(x,3)}
  if(o.gold){x.fillStyle='#f3c33b';x.beginPath();x.arc(384,170,11,0,7);x.fill();strk(x,3)}
  ln(x,[330,330,420,330],ol);ln(x,[604,330,694,330],ol)}
 else if(o.out==='shirt'){x.fillStyle=o.top;x.fillRect(0,0,1024,512);
  [-1,1].forEach(s=>{x.beginPath();x.moveTo(512,24);x.lineTo(512+s*70,20);x.lineTo(512+s*58,70);x.closePath();x.fillStyle='#fff';x.fill();strk(x,ol)});
  if(o.tie)tie(o.tie,300);ln(x,[512,300,512,512],3.5);x.fillStyle='#9aa4b2';[340,400,460].forEach(by=>{x.beginPath();x.arc(512,by,6,0,7);x.fill()});
  x.strokeStyle='rgba(0,0,0,.12)';x.lineWidth=3;x.strokeRect(612,170,70,80);
  if(o.vest){x.fillStyle='#d6ff3a';x.fillRect(0,110,1024,402);x.fillStyle=o.top;x.beginPath();x.moveTo(430,110);x.lineTo(594,110);x.lineTo(512,260);x.fill();x.fillStyle='#c9c9c9';x.fillRect(0,300,1024,26);x.fillRect(0,400,1024,26);ln(x,[0,110,1024,110],ol);x.fillStyle='#1b1b1b';x.font='900 44px '+FONT;x.textAlign='center';x.fillText('감독관',300,380);x.fillText('감독관',724,380)}}
 else if(o.out==='cardi'||o.out==='apron'){x.fillStyle=o.top;x.fillRect(0,0,1024,512);
  x.beginPath();x.moveTo(420,20);x.lineTo(604,20);x.lineTo(578,512);x.lineTo(446,512);x.closePath();x.fillStyle='#ffffff';x.fill();strk(x,ol);
  [-1,1].forEach(s=>{x.beginPath();x.moveTo(512+s*8,26);x.lineTo(512+s*78,26);x.lineTo(512+s*46,96);x.closePath();x.fillStyle='#fff';x.fill();strk(x,ol)});
  x.fillStyle='#c9b8a8';for(let i=0;i<4;i++){x.beginPath();x.arc(512,150+i*80,8,0,7);x.fill()}
  x.strokeStyle='rgba(0,0,0,.1)';x.lineWidth=3;for(let i=0;i<1024;i+=14){if(i>420&&i<604)continue;x.beginPath();x.moveTo(i,0);x.lineTo(i,512);x.stroke()}
  x.fillStyle=o.top;x.fillRect(0,470,1024,42);ln(x,[0,470,1024,470],ol);
  if(o.out==='apron'){x.fillStyle='#ff8fb1';x.beginPath();x.moveTo(400,140);x.lineTo(624,140);x.lineTo(660,512);x.lineTo(364,512);x.closePath();x.fill();strk(x,ol);x.fillStyle='#fff';for(let i=0;i<14;i++){x.beginPath();x.arc(410+(i%5)*55,200+Math.floor(i/5)*90,10,0,7);x.fill()}ln(x,[400,140,330,20],8,'#ff8fb1');ln(x,[624,140,694,20],8,'#ff8fb1')}}
 return ctex(c)}
function tagTex(name,rank){const c=cvs(256,120),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,120);x.fillStyle='#e8251a';x.fillRect(0,0,256,30);x.fillStyle='#fff';x.font='800 20px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(rank?rank+' · 명찰':'명찰',128,16);
 x.fillStyle='#1b1b1b';let fs=64;x.font='900 '+fs+'px '+FONT;while(x.measureText(name).width>226&&fs>30){fs-=4;x.font='900 '+fs+'px '+FONT}x.fillText(name,128,78);x.strokeStyle='#1b1b1b';x.lineWidth=8;x.strokeRect(4,4,248,112);return ctex(c)}
function cardTex(label,col){const c=cvs(160,220),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,160,220);x.fillStyle=col||'#2f6fd6';x.fillRect(0,0,160,46);x.fillStyle='#d9d9d9';x.fillRect(40,62,80,90);x.fillStyle=SKINC;x.beginPath();x.arc(80,100,24,0,7);x.fill();x.fillStyle='#555';x.fillRect(52,124,56,28);x.fillStyle='#1b1b1b';x.font='800 30px '+FONT;x.textAlign='center';x.fillText(label,80,196);return ctex(c)}

/* ---------- face painting ---------- */
function paintFace(F,e){
 const x=F.x,f=e.fem,m=e.mode,st=e.st||0;
 x.fillStyle=SKINC;x.fillRect(0,0,FW,FH);
 x.drawImage(F.under,0,0);
 const bl=Math.min(.75,(f?.4:.16)+(e.blush||0)*.6);x.fillStyle=`rgba(255,100,100,${bl})`;[[160,322],[352,322]].forEach(([bx,by])=>{x.beginPath();x.ellipse(bx,by,30+(e.blush||0)*12,12+(e.blush||0)*6,0,0,7);x.fill()});
 if(e.frozen>0){x.fillStyle=`rgba(140,200,255,${Math.min(.55,e.frozen*.55)})`;x.fillRect(0,0,FW,FH)}
 if(e.pale){x.fillStyle='rgba(120,140,170,.45)';x.fillRect(0,0,FW,FH);x.strokeStyle='rgba(60,60,120,.6)';x.lineWidth=6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(180+i*38,110);x.lineTo(180+i*38,200);x.stroke()}}
 const L='#1b1b1b';
 const brows=(dy,ang)=>{[[1,EX[0]],[-1,EX[1]]].forEach(([s,ex])=>{const y0=EY-54+dy;x.beginPath();x.moveTo(ex-s*40,y0-s*0+ang*s*0);x.lineTo(ex+s*30,y0+ang);strk(x,f?9:15)})};
 const eyeOpen=(r,pr,dx,dy)=>EX.forEach(ex=>{x.fillStyle='#fff';x.beginPath();x.ellipse(ex,EY+6,r,r*1.05,0,0,7);x.fill();strk(x,8);x.fillStyle=L;x.beginPath();x.arc(ex+dx,EY+6+dy,pr,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(ex+dx+pr*.4,EY+dy,pr*.3,0,7);x.fill()});
 const xEyes=()=>EX.forEach(ex=>{ln(x,[ex-24,EY-20,ex+24,EY+24],12);ln(x,[ex+24,EY-20,ex-24,EY+24],12)});
 const spiral=()=>EX.forEach(ex=>{x.beginPath();for(let a=0;a<16;a+=.25)x.lineTo(ex+Math.cos(a)*a*2.2,EY+6+Math.sin(a)*a*2.2);strk(x,6)});
 const tears=(big)=>{x.globalAlpha=.85;[[180,EY+26,168,470],[332,EY+26,346,470]].forEach(t=>{x.beginPath();x.moveTo(t[0],t[1]);x.quadraticCurveTo(t[0]-6,(t[1]+t[3])/2,t[2],big?t[3]:t[1]+90);strk(x,big?18:12,'#7cc4ff')});x.globalAlpha=1};
 const drop=(dx,dy,s)=>{x.beginPath();x.moveTo(dx,dy);x.quadraticCurveTo(dx+14*s,dy+26*s,dx,dy+32*s);x.quadraticCurveTo(dx-14*s,dy+26*s,dx,dy);x.fillStyle='#9fd6ff';x.fill();strk(x,3.5)};
 const mouthO=(w,h)=>{x.beginPath();x.ellipse(258,MY+24,w,h,0,0,7);x.fillStyle='#5a1515';x.fill();strk(x,6);x.save();x.clip();x.fillStyle='#ff7a8a';x.beginPath();x.ellipse(262,MY+24+h*.8,w*.7,h*.5,0,0,7);x.fill();x.restore()};
 const bigMouth=()=>{x.beginPath();x.moveTo(206,MY-8);x.quadraticCurveTo(258,MY-22,312,MY-8);x.quadraticCurveTo(318,MY+70,258,MY+74);x.quadraticCurveTo(198,MY+70,206,MY-8);x.closePath();x.fillStyle='#5a1515';x.fill();x.save();x.clip();x.fillStyle='#fff';x.fillRect(196,MY-30,130,28);x.fillStyle='#ff7a8a';x.beginPath();x.ellipse(262,MY+66,34,22,0,0,7);x.fill();x.restore();x.beginPath();x.moveTo(206,MY-8);x.quadraticCurveTo(258,MY-22,312,MY-8);x.quadraticCurveTo(318,MY+70,258,MY+74);x.quadraticCurveTo(198,MY+70,206,MY-8);strk(x,6)};
 const wavy=()=>{x.beginPath();x.moveTo(214,MY+8);for(let i=1;i<=8;i++)x.lineTo(214+i*11,MY+8+(i%2?-9:9));strk(x,7)};
 const smirk=()=>{x.beginPath();x.moveTo(222,MY+2);x.quadraticCurveTo(262,MY+16,304,MY-18);strk(x,7);ln(x,[300,MY-24,312,MY-12],5)};
 const smile=()=>{x.beginPath();x.moveTo(226,MY-2);x.quadraticCurveTo(258,MY+30,292,MY-2);strk(x,7)};
 const lashes=()=>{if(!f)return;EX.forEach((ex,i)=>{const s=i?1:-1;ln(x,[ex+s*34,EY+2,ex+s*46,EY-10],6);ln(x,[ex+s*28,EY-6,ex+s*36,EY-20],5)})};
 const idleEyes=(worried)=>{EX.forEach((ex,i)=>{x.save();x.beginPath();x.ellipse(ex,EY+6,f?31:30,f?24:18,0,0,7);x.fillStyle='#fff';x.fill();x.clip();
   x.fillStyle=f?'#5a3320':'#2b1d16';x.beginPath();x.arc(ex+(f?0:4),EY+10,f?19:15,0,7);x.fill();x.fillStyle='#000';x.beginPath();x.arc(ex+(f?0:4),EY+10,8,0,7);x.fill();
   x.fillStyle='#fff';x.beginPath();x.arc(ex+9,EY+2,f?6:4,0,7);x.fill();if(f){x.beginPath();x.arc(ex-6,EY+16,3,0,7);x.fill()}
   if(!f&&!worried){x.fillStyle=SKINC;x.fillRect(ex-40,EY-30,80,26)}x.restore();
   x.beginPath();x.moveTo(ex-36,EY+(f?4:-2));x.quadraticCurveTo(ex,EY-(f?24:worried?18:10),ex+36,EY+(f?2:-4));strk(x,9);
   x.beginPath();x.moveTo(ex-24,EY+28);x.quadraticCurveTo(ex,EY+34,ex+24,EY+28);strk(x,3)});lashes()};
 // brows (mood)
 const browSet=(kind)=>{EX.forEach((ex,i)=>{const s=i?-1:1;let a,b,c,d;
  if(kind==='angry'){a=ex-s*40;b=EY-64;c=ex+s*30;d=EY-38}else if(kind==='up'){a=ex-s*38;b=EY-58;c=ex+s*30;d=EY-76}else if(kind==='worry'){a=ex-s*38;b=EY-50;c=ex+s*30;d=EY-70}else{a=ex-s*40;b=EY-52;c=ex+s*30;d=EY-56}
  x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2,Math.min(b,d)-8,c,d);strk(x,f?9:15)})};
 let mm=m;if(e.ko)mm='ko';
 if(mm==='x'){browSet('up');xEyes();bigMouth();tears(true);drop(400,170,1.3)}
 else if(mm==='o'){browSet('up');eyeOpen(34,6,0,0);mouthO(26,32);drop(402,176,1.1)}
 else if(mm==='cry'){browSet('worry');EX.forEach(ex=>{x.beginPath();x.moveTo(ex-26,EY+10);x.quadraticCurveTo(ex,EY-12,ex+26,EY+10);strk(x,10)});tears(true);wavy()}
 else if(mm==='tongue'){browSet('up');EX.forEach(ex=>ln(x,[ex-26,EY+6,ex+26,EY+6],10));x.beginPath();x.ellipse(254,MY+18,30,16,0,0,7);x.fillStyle='#5a1515';x.fill();strk(x,6);x.beginPath();x.ellipse(276,MY+40,18,24,-.4,0,7);x.fillStyle='#ff7a8a';x.fill();strk(x,5)}
 else if(mm==='scared'){browSet('worry');eyeOpen(26,7,rnd(-6,6),rnd(-4,4));wavy();drop(402,176,1.2);drop(116,200,1)}
 else if(mm==='smug'){browSet('angry');idleEyes(false);smirk();x.fillStyle='rgba(255,100,100,.3)'}
 else if(mm==='stun'){browSet('up');spiral();mouthO(18,14)}
 else if(mm==='polite'){browSet('worry');EX.forEach(ex=>{x.beginPath();x.moveTo(ex-26,EY+10);x.quadraticCurveTo(ex,EY-14,ex+26,EY+10);strk(x,9)});smile();drop(404,170,1.3);drop(112,184,1.1)}
 else if(mm==='shock'){browSet('up');eyeOpen(36,4,0,0);mouthO(16,40)}
 else if(mm==='ko'){browSet('worry');spiral();bigMouth();tears(true)}
 else if(mm==='happy'){browSet('flat');EX.forEach(ex=>{x.beginPath();x.moveTo(ex-26,EY+12);x.quadraticCurveTo(ex,EY-14,ex+26,EY+12);strk(x,9)});smile()}
 else{ // idle by damage stage
  if(st===0){browSet(f?'flat':'angry');idleEyes(false);if(f){x.beginPath();x.moveTo(232,MY-6);x.quadraticCurveTo(258,MY+18,288,MY-8);x.quadraticCurveTo(258,MY+2,232,MY-6);x.fillStyle='#ff6b6b';x.fill();strk(x,4)}else smirk()}
  else if(st===1){browSet('worry');idleEyes(true);mouthO(10,10);drop(402,176,1)}
  else if(st===2){browSet('worry');spiral();wavy();drop(402,176,1.2)}
  else{browSet('worry');EX.forEach(ex=>{ln(x,[ex-24,EY-16,ex+24,EY+24],10);ln(x,[ex+24,EY-16,ex-24,EY+24],10)});bigMouth();tears(true)}
 }
 if(e.regen&&!m){x.fillStyle='rgba(255,255,255,.0)'}
 if(e.mustache){x.fillStyle='#3a3a3a';x.beginPath();x.ellipse(228,MY-14,34,11,.25,0,7);x.ellipse(290,MY-14,34,11,-.25,0,7);x.fill()}
 x.drawImage(F.over,0,0);
 if(e.taped>0){x.save();x.translate(258,MY+18);x.rotate(-.12);x.fillStyle='#ffffff';x.fillRect(-118,-30,236,60);x.strokeStyle='#b9d6ee';x.lineWidth=4;x.strokeRect(-118,-30,236,60);x.fillStyle='#8fb6d6';for(let i=0;i<9;i++)x.fillRect(-108+i*26,-26,3,52);ln(x,[-60,-14,60,14],6,'#e8251a');ln(x,[60,-14,-60,14],6,'#e8251a');x.restore()}
 if(e.frozen>.5){x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<14;i++){x.beginPath();x.arc(80+i*30,70+Math.sin(i)*20,6,0,7);x.fill()}}
 F.tex.needsUpdate=true}
// persistent decals on the face (under = bruises/soot, over = post-its/stamps)
function faceDecal(F,kind,px,py,sd=1){const u=F.ux,o=F.ox;
 if(kind==='hand'){F.hn=(F.hn||0)+1;if(F.hn>6)return;u.save();u.translate(px,py);u.rotate(sd*rnd(.15,.45));u.scale(sd,1);u.fillStyle='rgba(255,130,150,.2)';u.beginPath();u.ellipse(0,18,40,46,0,0,7);u.fill();
  [[-34,-40,-.25],[-12,-52,-.08],[12,-52,.08],[33,-42,.22]].forEach(([fx_,fy,r])=>{u.save();u.translate(fx_,fy);u.rotate(r);u.beginPath();u.ellipse(0,0,10,30,0,0,7);u.fill();u.restore()});u.save();u.translate(46,22);u.rotate(.9);u.beginPath();u.ellipse(0,0,11,26,0,0,7);u.fill();u.restore();u.restore();return}
 if(kind==='key'){o.save();o.translate(px,py);o.rotate(rnd(-.4,.4));const k=pick(['Esc','Z','Ctrl','ㅁ','F5','↵']);o.fillStyle='rgba(0,0,0,.18)';o.fillRect(-26,-22,56,56);o.fillStyle='#f4f4f4';o.fillRect(-30,-28,56,56);o.strokeStyle='#9aa3ad';o.lineWidth=5;o.strokeRect(-30,-28,56,56);o.fillStyle='#1b1b1b';o.font='800 '+(k.length>2?18:26)+'px '+FONT;o.textAlign='center';o.textBaseline='middle';o.fillText(k,-2,2);o.restore();return}
 if(kind==='dirt'){u.fillStyle='rgba(92,62,38,.62)';for(let i=0;i<9;i++){u.beginPath();u.arc(px+rnd(-60,60),py+rnd(-45,45),rnd(8,28),0,7);u.fill()}u.fillStyle='rgba(60,40,24,.7)';for(let i=0;i<24;i++)u.fillRect(px+rnd(-80,80),py+rnd(-60,60),5,5);
  o.save();o.translate(px+rnd(-30,30),py-20);o.rotate(rnd(-1,1));o.fillStyle='#45c06a';o.beginPath();o.ellipse(0,0,8,20,0,0,7);o.fill();o.restore();return}
 if(kind==='board'){u.save();u.translate(px,py);u.rotate(rnd(-.5,.5));u.strokeStyle='rgba(255,140,160,.35)';u.lineWidth=12;u.strokeRect(-70,-90,140,180);u.fillStyle='rgba(255,80,80,.18)';u.fillRect(-70,-90,140,180);u.restore();return}
 if(kind==='reject'){o.save();o.translate(px,py);o.rotate(rnd(-.4,.4));o.fillStyle='#fff';o.fillRect(-46,-60,92,120);o.strokeStyle='#bbb';o.lineWidth=2;o.strokeRect(-46,-60,92,120);o.fillStyle='#c4c9d1';for(let i=0;i<5;i++)o.fillRect(-36,-46+i*14,60,5);o.strokeStyle=o.fillStyle='rgba(38,86,205,.9)';o.lineWidth=5;o.beginPath();o.arc(8,30,24,0,7);o.stroke();o.font='800 18px '+FONT;o.textAlign='center';o.fillText('반려',8,36);o.restore();return}
 if(kind==='bruise'){const g=u.createRadialGradient(px,py,2,px,py,46);g.addColorStop(0,'rgba(120,50,150,.55)');g.addColorStop(1,'rgba(120,50,150,0)');u.fillStyle=g;u.beginPath();u.arc(px,py,46,0,7);u.fill()}
 else if(kind==='red'){u.save();u.translate(px,py);u.rotate(rnd(-.4,.4));u.fillStyle='rgba(255,140,160,.2)';for(let i=0;i<4;i++)u.fillRect(-48+i*26,-50,15,100);u.restore()}
 else if(kind==='soot'){u.fillStyle='rgba(40,40,40,.5)';for(let i=0;i<14;i++){u.beginPath();u.arc(px+rnd(-160,160),py+rnd(-110,110),rnd(20,60),0,7);u.fill()}}
 else if(kind==='coffee'){u.fillStyle='rgba(96,56,26,.75)';for(let i=0;i<7;i++){u.beginPath();u.arc(px+rnd(-50,50),py+rnd(-36,36),rnd(10,40),0,7);u.fill()}u.lineWidth=10;u.strokeStyle='rgba(96,56,26,.75)';for(let i=0;i<4;i++){const d=px+rnd(-45,45);u.beginPath();u.moveTo(d,py);u.lineTo(d,py+rnd(30,110));u.stroke()}}
 else if(kind==='sole'){u.save();u.translate(px,py);u.rotate(rnd(-.5,.5));u.fillStyle='rgba(47,111,214,.35)';u.beginPath();u.ellipse(0,0,60,120,0,0,7);u.fill();u.fillStyle='rgba(27,27,27,.25)';for(let i=-4;i<=4;i++)u.fillRect(-48,i*22,96,8);u.restore()}
 else if(kind==='water'){u.fillStyle='rgba(120,190,255,.35)';for(let i=0;i<8;i++){u.beginPath();u.ellipse(px+rnd(-80,80),py+rnd(-60,60),rnd(10,26),rnd(18,40),0,0,7);u.fill()}}
 else if(kind==='postit'){o.save();o.translate(px,py);o.rotate(rnd(-.35,.35));o.fillStyle='rgba(0,0,0,.15)';o.fillRect(-56,-50,120,120);o.fillStyle=pick(['#ffe066','#ff9fb3','#8fe3c4','#9fd6ff']);o.fillRect(-62,-60,120,120);o.fillStyle='rgba(0,0,0,.08)';o.fillRect(-62,-60,120,18);o.fillStyle='#1b1b1b';o.font='800 30px '+FONT;o.textAlign='center';o.fillText(pick(['수정','재검토','다시','반려','급함','확인!','왜?','ㅠㅠ']),-2,14);o.restore()}
 else if(kind==='stamp'){o.save();o.translate(px,py);o.rotate(rnd(-.5,.5));o.strokeStyle=o.fillStyle='rgba(38,86,205,.85)';o.lineWidth=10;o.beginPath();o.arc(0,0,92,0,7);o.stroke();o.font='800 70px '+FONT;o.textAlign='center';o.fillText('반려',0,24);o.restore()}
 else if(kind==='staple'){o.strokeStyle='#8a96a3';o.lineWidth=6;for(let i=0;i<2;i++){o.save();o.translate(px+rnd(-26,26),py+rnd(-20,20));o.rotate(rnd(-.5,.5));o.beginPath();o.moveTo(-14,7);o.lineTo(-14,-4);o.lineTo(14,-4);o.lineTo(14,7);o.stroke();o.restore()}}
 else if(kind==='frost'){o.fillStyle='rgba(230,245,255,.55)';for(let i=0;i<10;i++){o.beginPath();o.arc(px+rnd(-200,200),py+rnd(-120,120),rnd(10,34),0,7);o.fill()}}
 else if(kind==='law'){o.save();o.translate(px,py);o.rotate(rnd(-.3,.3));o.fillStyle='rgba(47,111,214,.35)';o.fillRect(-90,-60,180,120);o.restore()}
}

/* ---------- build ---------- */
// ch: {g, body, gl, hair, hc, o:{out,top,pa,tie,shirt,gold,vest}, card, label, prop}
function buildChar(ch){
 const rig={ch},g=new THREE.Group(),f=ch.g==='f',o=ch.o;rig.g=g;rig.fem=f;
 const hipY=.8,th=.8,R0=.46;
 const bw=ch.body==='slim'?.9:ch.body==='belly'&&f?1.12:1;
 const prof=f?'f':ch.body==='belly'?'belly':'m';
 const pr=PROF[prof].map(([a,b])=>[a,b*bw]),zs=prof==='belly'?.95:f?.8:.85;rig.zs=zs;
 const rAt=fr=>rAtP(pr,fr);rig.rAt=rAt;
 const hips=new THREE.Group();hips.position.y=hipY;g.add(hips);rig.hips=hips;
 const sleeve=o.out==='shirt'?o.top:o.top;
 // legs
 const castT=(()=>{const c=cvs(256,256),x=c.getContext('2d');x.fillStyle='#fbfaf6';x.fillRect(0,0,256,256);x.strokeStyle='rgba(170,170,165,.45)';x.lineWidth=2;
  for(let i=-256;i<256;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i+256,256);x.stroke()}for(let y=10;y<256;y+=32){x.strokeStyle='rgba(150,150,145,.5)';x.beginPath();x.moveTo(0,y);x.lineTo(256,y+6);x.stroke()}
  x.font='900 44px '+FONT;x.fillStyle='#e8251a';x.textAlign='center';x.save();x.translate(96,120);x.rotate(-.25);x.fillText('쾌유',0,0);x.restore();
  x.fillStyle='#ff5fa2';x.beginPath();const hx=190,hy=70;x.moveTo(hx,hy+10);x.bezierCurveTo(hx-22,hy-8,hx-10,hy-26,hx,hy-12);x.bezierCurveTo(hx+10,hy-26,hx+22,hy-8,hx,hy+10);x.fill();
  x.strokeStyle='#2f6fd6';x.lineWidth=4;x.beginPath();x.moveTo(150,190);x.bezierCurveTo(170,170,180,215,200,190);x.bezierCurveTo(215,175,225,205,240,192);x.stroke();
  x.strokeStyle='#1b1b1b';x.lineWidth=3;x.beginPath();x.arc(60,210,16,0,Math.PI*2);x.stroke();x.beginPath();x.arc(54,206,2.5,0,7);x.arc(66,206,2.5,0,7);x.fill();x.beginPath();x.arc(60,212,8,.2,Math.PI-.2);x.stroke();
  return ctex(c)})();rig.castT=castT;const castT2=(()=>{const c=cvs(256,256),x=c.getContext('2d');x.fillStyle='#fbfaf6';x.fillRect(0,0,256,256);x.strokeStyle='rgba(170,170,165,.45)';x.lineWidth=2;
  for(let i=-256;i<256;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i+256,256);x.stroke()}for(let y=10;y<256;y+=32){x.strokeStyle='rgba(150,150,145,.5)';x.beginPath();x.moveTo(0,y);x.lineTo(256,y+6);x.stroke()}
  for(let k=0;k<4;k++){const cx=32+k*64,cy=k%2?80:176;x.save();x.translate(cx,cy);x.scale(1,1.8);
   if(k%2===0){x.fillStyle='#ff5fa2';x.beginPath();x.moveTo(0,9);x.bezierCurveTo(-16,-5,-7,-18,0,-7);x.bezierCurveTo(7,-18,16,-5,0,9);x.fill()}
   else{x.strokeStyle='#1b1b1b';x.lineWidth=2.5;x.beginPath();x.arc(0,0,12,0,7);x.stroke();x.fillStyle='#1b1b1b';x.beginPath();x.arc(-4,-3,2,0,7);x.arc(4,-3,2,0,7);x.fill();x.beginPath();x.arc(0,2,6,.3,Math.PI-.3);x.stroke()}x.restore()}
  
  const t=ctex(c);t.wrapS=THREE.RepeatWrapping;t.offset.x=.25;return t})();
 rig.legG=[];rig.legM=[];rig.legC=[];rig.legS=[];
 for(const s of [-1,1]){const lg=new THREE.Group();at(lg,s*(f?.11:.15)*bw,-.04,0,hips);
  const lr=f?.075:.115,len=hipY-.14;
  const m=part(capsule(lr,len-lr),f?(o.stock||'#3a3a3a'):o.pa,{ol:.02});m.position.y=-len/2;lg.add(m);m.userData={zone:s<0?'legL':'legR',r:lr,base:new THREE.Color(f?(o.stock||'#3a3a3a'):o.pa)};
  const sh=part(SP(f?.078:.12,20,14),f?(o.shoe||'#c0392b'):(o.shoe||'#1e1e1e'),{ol:.018});sh.scale.set(1,.55,f?1.5:1.6);at(sh,0,-len-.01,.05,lg);
  if(f){const hl=part(BX(.03,.08,.03),o.shoe||'#c0392b',{ol:.01});at(hl,0,-len-.03,-.06,lg)}
  const c=new THREE.Group();c.visible=false;lg.add(c);const cl=len*.5;const cb=part(capsule(lr*1.4,cl),0xffffff,{ol:.02,map:castT});cb.position.y=-len*.72;c.add(cb);
  const cr=part(new THREE.TorusGeometry(lr*1.4,lr*.22,8,24),0xe9e6dc,{ol:.01});cr.rotation.x=Math.PI/2;cr.position.y=-len*.72+cl/2+lr*.6;c.add(cr);
  const bt=part(SP(.13,18,12),0xffffff,{ol:.018,map:castT});bt.scale.set(1.0,.7,1.6);at(bt,0,-len+.02,.05,c);
  for(let k=0;k<4;k++){const to=part(SP(.026,8,6),SKIN,{ol:.006});at(to,(k-1.5)*.042,-len+.03,.25,c)}
  rig.legG.push(lg);rig.legM.push(m);rig.legC.push(c);rig.legS.push(sh)}
 // pelvis / skirt
 if(f){const sk=[[0,.07],[.29,.07],[.31,0],[.34,-.22],[.34,-.4],[.32,-.46],[.001,-.46]].map(([a,b])=>new V2(Math.max(.001,a*bw),b));
  const m=part(new THREE.LatheGeometry(sk,40),o.pa,{ol:.02});m.scale.z=.85;hips.add(m);rig.pelvis=m}
 else{const pp=[[.001,.07],[pr[0][1]/bw,.07],[.35,0],[.31,-.12],[.2,-.19],[.001,-.2]].map(([a,b])=>new V2(Math.max(.001,a*bw),b)).reverse();const m=part(new THREE.LatheGeometry(pp,40),o.pa,{ol:.02});m.scale.z=zs;hips.add(m);rig.pelvis=m;
  const belt=part(new THREE.TorusGeometry(pr[0][1]*.99,.035,8,40),'#3b2a20',{ol:.01});belt.rotation.x=Math.PI/2;belt.scale.y=zs;at(belt,0,.03,0,hips);at(part(BX(.07,.06,.03),0xf3c33b,{ol:.008}),0,.03,pr[0][1]*zs+.02,hips)}
 rig.pelvis.userData={zone:'butt'};
 // torso
 const body=new THREE.Group();hips.add(body);rig.body=body;
 const N=28,pts=[];for(let i=0;i<=N;i++){const fr=i/N;pts.push(new V2(Math.max(.001,rAt(fr)),fr*th))}
 rig.tTex=torsoTex(ch);rig.tCan=rig.tTex.image;rig.tx=rig.tCan.getContext('2d');
 const torso=part(new THREE.LatheGeometry(pts,48,Math.PI,Math.PI*2),0xffffff,{map:rig.tTex,ol:.022});torso.scale.z=zs;body.add(torso);rig.torso=torso;torso.userData={zone:'body'};
 const bTex=(()=>{const c=cvs(512,128),x=c.getContext('2d');x.fillStyle='#e8cfae';x.fillRect(0,0,512,128);x.fillStyle='rgba(150,115,80,.25)';for(let i=0;i<512;i+=8)x.fillRect(i,0,3,128);
  x.fillStyle='#b98f63';x.fillRect(0,0,512,9);x.fillRect(0,119,512,9);x.strokeStyle='rgba(255,255,255,.7)';x.setLineDash([7,6]);x.lineWidth=3;x.beginPath();x.moveTo(0,16);x.lineTo(512,16);x.moveTo(0,112);x.lineTo(512,112);x.stroke();x.setLineDash([]);
  x.fillStyle='#c79d70';x.fillRect(196,10,120,108);x.fillStyle='rgba(90,60,30,.25)';for(let i=0;i<120;i+=5)for(let j=0;j<108;j+=5)if((i+j)%10===0)x.fillRect(196+i,10+j,2,2);
  x.fillStyle='#5a3a20';x.font='900 30px '+FONT;x.textAlign='center';x.fillText('허리',256,58);x.fillText('조심',256,94);return ctex(c)})();
 const band=new THREE.Group(),bF0=.07,bF1=.3,bFm=(bF0+bF1)/2,bPts=[];for(let i=0;i<=8;i++){const fr=bF0+(bF1-bF0)*i/8;bPts.push(new V2(rAt(fr)*1.05+.012,(fr-bFm)*th))}const bb=part(new THREE.LatheGeometry(bPts,40,Math.PI,Math.PI*2),0xffffff,{ol:.012,map:bTex});band.add(bb);
 for(const s_ of [-1,1]){const st=part(BX(.2,th*.09,.025),0xb98f63,{ol:.006});st.position.set(s_*rAt(bFm)*.86,0,rAt(bFm)*.62);st.rotation.y=s_*1.0;band.add(st)}
 band.scale.z=zs;at(band,0,th*bFm,0,body);band.visible=false;rig.bodyBand=band;
 const chest=new THREE.Group();at(chest,0,th*.93,rAt(.93)*zs+.01,body);rig.tie=chest;
 if(!f&&(o.out==='suit'||(o.out==='shirt'&&o.tie))){const k=part(BX(.075,.06,.04),o.tie||'#e53b2f',{ol:.01});k.rotation.x=-.5;chest.add(k)}
 if(ch.card){const card=part(BX(.14,.19,.012),0xffffff,{map:cardTex(ch.label||'',o.cardCol),ol:.008});at(card,0,th*.46,rAt(.46)*zs+.02,body);card.rotation.x=-.08;
  for(const s of [-1,1])limbTo(new V3(s*.12,th*.96,rAt(.9)*zs*.6),new V3(s*.03,th*.56,rAt(.56)*zs+.02),.008,'#2f6fd6',body,{ol:0});rig.card=card}
 if(ch.tag){const tg=part(BX(.34,.16,.014),0xffffff,{map:tagTex(ch.tag,ch.tagRank),ol:.008});const ty=th*.74,r_=rAt(.74),tx_=r_*.5;at(tg,tx_,ty,Math.sqrt(Math.max(0,r_*r_-tx_*tx_))*zs+.03,body);tg.rotation.set(-.1,Math.atan2(tx_*zs,Math.sqrt(r_*r_-tx_*tx_))*.9,.04);tg.raycast=noRay;rig.tag=tg}
 // arms: shoulder group -> elbow group -> hand group
 const shY=th*.84,shX=rAt(.84)+.03,ar=f?.07:.092,hr=f?.07:.085,ua=.33,fa=.29;
 rig.sh=[];rig.el=[];rig.hd=[];rig.armM=[];rig.armC=[];rig.handM=[];
 for(const s of [-1,1]){const sg=new THREE.Group();at(sg,s*shX,shY,0,body);
  at(part(SP(ar*1.08,16,12),sleeve,{ol:.018}),0,0,0,sg);
  const um=part(capsule(ar,ua),sleeve,{ol:.02});um.position.y=-ua/2;sg.add(um);um.userData={zone:s<0?'armL':'armR'};
  const eg=new THREE.Group();eg.position.y=-ua;sg.add(eg);
  const fm=part(capsule(ar*.92,fa),sleeve,{ol:.02});fm.position.y=-fa/2;eg.add(fm);fm.userData={zone:s<0?'armL':'armR'};
  const cuff=part(new THREE.TorusGeometry(ar*.86,ar*.15,8,20),o.out==='shirt'?'#f4f4f4':(o.shirt||'#f4f4f4'),{ol:0});cuff.rotation.x=Math.PI/2;cuff.position.y=-fa*.8;eg.add(cuff);(rig.cuff=rig.cuff||[]).push(cuff);
  const hg=new THREE.Group();hg.position.y=-fa-hr*.6;eg.add(hg);
  const hm=part(SP(hr,18,14),SKIN,{ol:.016});hm.scale.set(1,1.1,.85);hg.add(hm);hm.userData={zone:s<0?'armL':'armR'};
  const tb=part(capsule(hr*.32,hr*.6),SKIN,{ol:.012});tb.position.set(-s*hr*.7,hr*.3,hr*.4);tb.rotation.z=s*.8;hg.add(tb);
  const cst=new THREE.Group();cst.visible=false;eg.add(cst);const ca=part(capsule(ar*1.45,fa*.82),0xffffff,{ol:.018,map:castT2});ca.position.y=-fa*.47;cst.add(ca);
  for(const cy of [-fa*.08,-fa*.9]){const ce=part(new THREE.TorusGeometry(ar*1.42,ar*.1,8,24),0xdcd8cc,{ol:0});ce.rotation.x=Math.PI/2;ce.position.y=cy;cst.add(ce)}
  const SLC=0x6fa8e0,cr=part(BX(ar*3.3,fa*1.08,ar*.35),SLC,{ol:.012});cr.position.set(0,-fa*.5,-ar*1.45);cst.add(cr);
  {const p0=new V3(0,-fa*.92,-ar*1.1),p1=new V3(-s*shX*.9,-ar*1.2,ua+ar*1.6),v=p1.clone().sub(p0),L=v.length();const st=part(BX(ar*1.3,L,ar*.3),SLC,{ol:.012});st.position.copy(p0).add(p1).multiplyScalar(.5);st.quaternion.setFromUnitVectors(new V3(0,1,0),v.normalize());cst.add(st)}
  
  sg.rotation.z=s*.12;eg.rotation.x=-.25;
  rig.sh.push(sg);rig.el.push(eg);rig.hd.push(hg);rig.armM.push(um,fm);rig.handM.push(hm);rig.armC.push(cst)}
 // neck & head
 limbTo(new V3(0,th*.92,0),new V3(0,th+.06,0),.1,SKIN,body,{ol:0});
 const headG=new THREE.Group();at(headG,0,th+.02+R0*.82,0,body);rig.headG=headG;
 const F={c:cvs(FW,FH),under:cvs(FW,FH),over:cvs(FW,FH)};F.x=F.c.getContext('2d');F.ux=F.under.getContext('2d');F.ox=F.over.getContext('2d');F.tex=ctex(F.c);rig.F=F;
 const head=part(SP(R0,64,48),0xffffff,{mat:new THREE.MeshToonMaterial({color:0xffffff,map:F.tex,gradientMap:GR2}),ol:.022});headG.add(head);rig.head=head;head.userData={zone:'head'};
 for(const s of [-1,1]){const e=part(SP(R0*.19,16,12),SKIN,{ol:.014});e.scale.set(.5,1,.8);at(e,s*R0*.98,-R0*.06,-.02,head)}
 const nose=part(SP(R0*.12,18,14),SKIN,{ol:.012});nose.position.copy(uvPt(256,300,R0));head.add(nose);rig.nose=nose;
 rig.R0=R0;
 // hair (closed shapes only, so outlines never break)
 const HC=ch.hc||(f?'#3a2418':'#4a4a4a'),hairG=new THREE.Group();head.add(hairG);rig.hairG=hairG;
 const cap=(r,y,z,sx=1,sy=1)=>{const m=part(SP(R0*r,48,32),HC,{ol:.018});m.scale.set(sx,sy,1);at(m,0,R0*y,R0*z,hairG);return m};
 const tufts=()=>{for(const s of [-1,1]){const t=part(SP(R0*.36,20,14),HC,{ol:.014});t.scale.set(.55,.8,1.15);at(t,s*R0*.88,R0*.12,-R0*.28,hairG)}const bk=part(SP(R0*.62,24,16),HC,{ol:.014});bk.scale.set(1.45,.62,.7);at(bk,0,R0*.02,-R0*.6,hairG)};
 const hs=ch.hair;
 if(hs==='comb'){// 2:8 side part: full cap, swept volume to one side, visible part line
  cap(1.06,.1,-.12);const sw=part(SP(R0*.6,32,20),HC,{ol:.014});sw.scale.set(1.3,.42,1.05);sw.rotation.set(-.25,0,-.2);at(sw,R0*.16,R0*.84,R0*.16,hairG);
  const fr=part(SP(R0*.34,24,16),HC,{ol:.012});fr.scale.set(1.5,.55,.75);fr.rotation.z=-.35;at(fr,R0*.3,R0*.7,R0*.62,hairG);
  const C0=new V3(0,R0*.1,-R0*.12),rr=R0*1.07,px=-R0*.4,ps=[];for(let i=0;i<=12;i++){const z=R0*(.9-i*.1);const dz=z-C0.z,yy=rr*rr-px*px-dz*dz;if(yy<=0)continue;ps.push(new V3(px,C0.y+Math.sqrt(yy),z))}
  const pl=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps),30,R0*.03,6,false),toon(new THREE.Color(SKIN).getHex()));hairG.add(pl);
  for(const s_ of [-1,1]){const sb=part(SP(R0*.2,14,10),HC,{ol:.01});sb.scale.set(.45,1,.7);at(sb,s_*R0*.9,-R0*.12,R0*.1,hairG)}}
 else if(hs==='bald'){tufts()}
 else if(hs==='slick'){cap(1.05,.1,-.15);const pp=part(SP(R0*.42,24,16),HC,{ol:.014});pp.scale.set(1.5,.55,1);at(pp,0,R0*.82,R0*.22,hairG);pp.rotation.x=-.4}
 else if(hs==='short'){cap(1.06,.1,-.1);for(let i=0;i<5;i++){const c=part(new THREE.ConeGeometry(R0*.12,R0*.3,8),HC,{ol:.01});const a=-.5+i*.25;at(c,Math.sin(a)*R0*.5,R0*1.02,R0*.25,hairG).rotation.set(.5,0,-a)}}
 else if(hs==='perm'){cap(1.0,.12,-.12);for(let i=0;i<34;i++){const a=i*2.4,e=.15+((i*.37)%1)*1.15;const d=new V3(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e));if(d.z>.3&&d.y<.72)continue;const b=part(SP(R0*rnd(.2,.26),12,10),HC,{ol:.012});at(b,d.x*R0*1.02,d.y*R0*1.02+R0*.08,d.z*R0*1.02-R0*.06,hairG)}}
 else if(hs==='bob'||hs==='long'){const hm=cap(1.12,.06,-.16,1.05,1);const sw=part(SP(R0*.32,20,14),HC,{ol:.012});sw.scale.set(1.5,.55,.8);at(sw,-R0*.32,R0*.78,R0*.52,hairG);sw.rotation.z=.5;
  if(hs==='long'){const bk=part(SP(R0,32,24),HC,{ol:.018});bk.scale.set(1.08,1.25,.6);at(bk,0,-R0*.55,-R0*.42,hairG);for(const s of [-1,1]){const st=part(capsule(R0*.17,R0*.9),HC,{ol:.014});at(st,s*R0*.92,-R0*.55,R0*.05,hairG);st.rotation.z=s*.08}}
  const pin=part(BX(R0*.28,R0*.06,R0*.06),'#ff6fa8',{ol:.008});at(pin,R0*.58,R0*.62,R0*.62,hairG);pin.rotation.set(0,.6,.5)}
 else if(hs==='pony'||hs==='bun'){cap(1.07,.1,-.12);const sw=part(SP(R0*.3,20,14),HC,{ol:.012});sw.scale.set(1.6,.5,.8);at(sw,R0*.25,R0*.82,R0*.5,hairG);sw.rotation.z=-.4;
  if(hs==='pony'){const tie=part(new THREE.TorusGeometry(R0*.12,R0*.04,8,16),'#ff6fa8',{ol:.006});at(tie,0,R0*.45,-R0*1.0,hairG);const pt=part(SP(R0*.3,20,14),HC,{ol:.014});pt.scale.set(.75,1.9,.75);at(pt,0,-R0*.05,-R0*1.18,hairG);pt.rotation.x=.35}
  else{const bn=part(SP(R0*.34,20,16),HC,{ol:.016});at(bn,0,R0*1.05,-R0*.45,hairG);const pin=part(CY(R0*.02,R0*.02,R0*.7,6),'#d9a21b',{ol:.004});at(pin,0,R0*1.1,-R0*.45,hairG).rotation.z=1.2}}
 if(hs==='bald'){const shn=new THREE.Mesh(new THREE.CircleGeometry(R0*.13,20),basic(0xffffff,{transparent:true,opacity:.5,depthWrite:false}));const sp_=uvPt(205,118,R0*1.006);shn.position.copy(sp_);shn.scale.set(1.5,.55,1);shn.raycast=()=>{};head.add(shn);shn.quaternion.setFromUnitVectors(new V3(0,0,1),sp_.clone().normalize());shn.rotateZ(.5);rig.shine=shn}
 // glasses
 rig.glasses=null;
 if(ch.gl&&ch.gl!=='none'){const gg=new THREE.Group();head.add(gg);const gold=ch.gl==='gold',sun=ch.gl==='sun',gc=gold?0xd4a017:sun?0x111111:(f?0x9b1c31:0x1b1b1b),tr=R0*(gold?.022:sun?.05:.042),rr=R0*(sun?.23:.19);
  const lens=[];EX.forEach((ex,i)=>{const p=uvPt(ex,EY+4,R0),on=p.clone().normalize();const c=p.clone().add(on.clone().multiplyScalar(R0*.12));
   const ring=new THREE.Mesh(new THREE.TorusGeometry(rr,tr,10,40),toon(gc));ring.castShadow=true;ring.position.copy(c);ring.lookAt(c.clone().add(on));if(!gold)ring.scale.set(1.15,sun?.9:.85,1);gg.add(ring);
   const gl=new THREE.Mesh(new THREE.CircleGeometry(rr,32),sun?basic(0x15171c):basic(0xffffff,{transparent:true,opacity:.18}));gl.position.copy(c);gl.lookAt(c.clone().add(on));if(!gold)gl.scale.set(1.15,sun?.9:.85,1);gg.add(gl);
   if(sun){const sh=new THREE.Mesh(new THREE.PlaneGeometry(rr*.5,rr*.15),basic(0xffffff,{transparent:true,opacity:.6}));sh.position.copy(c.clone().add(on.clone().multiplyScalar(.003)).add(new V3(-rr*.3,rr*.35,0)));sh.lookAt(sh.position.clone().add(on));sh.rotation.z+=.5;gg.add(sh)}
   lens.push({c,o:on});
   const ear=new V3((i?1:-1)*R0*.98,-R0*.02,-R0*.15);const tp=c.clone().add(new V3((i?1:-1)*rr*(gold?1:1.15),0,0));limbTo(tp,ear,tr*.8,new THREE.Color(gc).getHex(),gg,{ol:0})});
  limbTo(lens[0].c.clone().add(new V3(rr*(gold?1:1.1),0,0)),lens[1].c.clone().add(new V3(-rr*(gold?1:1.1),0,0)),tr*.8,new THREE.Color(gc).getHex(),gg,{ol:0});
  rig.glasses=gg}
 // damage pieces: head bandage, stars, lumps
 const bd=new THREE.Group();bd.position.copy(uvPt(150,110,R0*1.02));bd.lookAt(bd.position.clone().multiplyScalar(2));head.add(bd);bd.visible=false;
 for(const s of [-1,1]){const b=part(BX(R0*.5,R0*.13,R0*.03),'#f7e3c4',{ol:.006});b.rotation.z=s*.7;bd.add(b)}rig.band=bd;
 const gz=(()=>{const c=cvs(256,64),x=c.getContext('2d');x.fillStyle='#fbf6ea';x.fillRect(0,0,256,64);x.strokeStyle='rgba(200,185,160,.55)';x.lineWidth=2;for(let i=-64;i<256;i+=12){x.beginPath();x.moveTo(i,0);x.lineTo(i+40,64);x.stroke();x.beginPath();x.moveTo(i+40,0);x.lineTo(i,64);x.stroke()}x.fillStyle='rgba(190,170,140,.8)';x.fillRect(0,0,256,4);x.fillRect(0,60,256,4);x.fillRect(0,30,256,2);const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(4,1);return t})();
 const wrap=new THREE.Group();const wb=part(new THREE.CylinderGeometry(R0*.9,R0*.99,R0*.3,40,1,true),0xffffff,{ol:.008,map:gz});wrap.add(wb);
 const kn=part(SP(R0*.1,10,8),0xfbf6ea,{ol:.006,map:gz});kn.scale.set(.8,1,.6);at(kn,-R0*.95,0,R0*.1,wrap);
 for(const k of [0,1]){const tl=part(BX(R0*.12,R0*.36,R0*.03),0xfbf6ea,{ol:.005,map:gz});tl.rotation.z=k?.5:-.15;at(tl,-R0*(1.0+k*.06),-R0*.2,R0*.12,wrap)}
 const spot=new THREE.Mesh(new THREE.CircleGeometry(R0*.06,14),basic(0xe86a6a,{transparent:true,opacity:.8}));spot.position.set(R0*.35,R0*.02,R0*.9);spot.lookAt(R0*.7,R0*.02,R0*1.8);wrap.add(spot);
 wrap.rotation.x=-.22;at(wrap,0,R0*.4,-R0*.02,head);wrap.visible=false;rig.wrap=wrap;
 rig.stars=[];for(let i=0;i<3;i++){const st=part(new THREE.OctahedronGeometry(R0*.12),'#ffd23f',{ol:.01});st.scale.set(1,1.3,.5);at(st,0,R0*1.3,0,headG);st.visible=false;rig.stars.push(st)}
 rig.lumps=[];
 // props in hands
 const cup=new THREE.Group();at(part(CY(.07,.055,.18,20),'#ffffff',{ol:.012}),0,0,0,cup);at(part(CY(.072,.064,.07,20),'#a8743f',{ol:0}),0,-.005,0,cup);at(part(CY(.076,.076,.025,20),'#3b2a20',{ol:.006}),0,.1,0,cup);for(let k=0;k<3;k++){const fg=part(capsule(.016,.035),SKIN,{ol:.006});fg.rotation.z=Math.PI/2;at(fg,-.045,.035-k*.034,.06,cup)}at(cup,0,.02,.12,rig.hd[0]);cup.scale.setScalar(1.3);cup.visible=false;rig.cup=cup;
 const phone=part(BX(.09,.17,.014),'#2b2b2b',{ol:.008});phone.rotation.x=.4;at(phone,0,-.04,.08,rig.hd[1]);phone.visible=ch.prop==='phone';rig.phone=phone;
 const flag=new THREE.Group();at(flag,0,0,0,rig.hd[1]);flag.visible=false;at(part(CY(.015,.015,.9,6),0x7a5232,{ol:0}),0,.35,0,flag);
 at(new THREE.Mesh(new THREE.PlaneGeometry(.4,.28),toon(0xffffff,null,{side:THREE.DoubleSide})),.2,.66,0,flag);rig.flag=flag;
 g.userData.top=hipY+th+.02+R0*1.82;
 g.scale.setScalar(1.12);
 rig.expr={fem:f,st:0,mode:null,blush:0,taped:0,frozen:0,mustache:!!ch.mu};
 paintFace(F,rig.expr);
 return rig}
function face(rig,patch){if(patch)Object.assign(rig.expr,patch);paintFace(rig.F,rig.expr)}
// resting arm/leg pose helpers, used by game, skills and endings
function setArm(rig,i,x,z,el,y=0){rig.sh[i].rotation.set(x,y,z);rig.el[i].rotation.x=el}
function restPose(rig){for(let i=0;i<2;i++){setArm(rig,i,0,(i?1:-1)*.12,-.25);rig.legG[i].rotation.set(0,0,0)}rig.body.rotation.set(0,0,0);rig.headG.rotation.set(0,0,0);rig.hips.position.set(0,.8,0);rig.hips.rotation.set(0,0,0);rig.hips.scale.set(1,1,1)}
function walkPose(rig,ph,amp=.5){for(let i=0;i<2;i++){const s=i?1:-1,a=Math.sin(ph+(i?Math.PI:0))*amp;rig.legG[i].rotation.x=a;setArm(rig,i,-a*.8,s*.12,-.35)}rig.hips.position.y=.8+Math.abs(Math.cos(ph))*.03}
