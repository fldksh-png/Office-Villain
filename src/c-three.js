/* ================= state ================= */
let cfg={rank:'b',traits:['latte'],g:'m',body:'belly',gl:'gold',hair:'comb',name:'',catch:'',catch2:'',vibe:'big',sido:'경기',area:'판교'};
let opt=Object.assign({mute:false,bgm:true},LS.get('vp-set',{}),{low:false});
let adU=LS.get('vp-ad',{d:'',ids:[]});if(!adU||adU.d!==today())adU={d:today(),ids:[]};
let dexS=LS.get('vp-dex',[]);if(!Array.isArray(dexS))dexS=[];
let dexE=LS.get('vp-end',[]);if(!Array.isArray(dexE))dexE=[];
const freeA=(()=>{let h=7;for(const c of today())h=(h*31+c.charCodeAt(0))>>>0;const rng=()=>(h=(Math.imul(h,1103515245)+12345)>>>0)/4294967296;const a=W.filter(w=>w.cat==='a').map(w=>w.id),r=[];for(let i=0;i<5;i++)rng();while(r.length<3&&a.length)r.push(a.splice(Math.floor(rng()*a.length),1)[0]);return r})();
const unlocked=w=>w.cat!=='a'||freeA.includes(w.id)||adU.ids.includes(w.id);
if(!window.THREE){$('#tick').textContent='3D 엔진을 불러오지 못했어요. 새로고침해 주세요.';return}

/* ================= three ================= */
const V3=THREE.Vector3,V2=THREE.Vector2;
const stage=$('#stage'),cv=$('#cv');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio||1,2));cv.addEventListener('webglcontextlost',e=>e.preventDefault(),false);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene();S.background=new THREE.Color(0x9ed8c9);
const C=new THREE.PerspectiveCamera(40,1,.1,80);
const camBase=new V3(0,1.74,4.75),look=new V3(0,1.64,0);
const hemi=new THREE.HemisphereLight(0xffffff,0xb9a98f,.5);S.add(hemi);
const sun=new THREE.DirectionalLight(0xffffff,.62);sun.position.set(2.6,5.5,4);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-4,right:4,top:4.6,bottom:-1,near:.5,far:18});sun.shadow.bias=-.0006;S.add(sun);
const alarm=new THREE.PointLight(0xff2a2a,0,7);alarm.position.set(0,2.6,1.6);S.add(alarm);
const GR=new THREE.DataTexture(new Uint8Array([150,150,150,255,255,255,255,255]),2,1,THREE.RGBAFormat);
GR.minFilter=GR.magFilter=THREE.NearestFilter;GR.needsUpdate=true;
const OUT=new THREE.MeshBasicMaterial({color:0x1b1b1b,side:THREE.BackSide});
/* GPU memory: free resources of objects removed from the scene (shared ones are kept) */
const KEEP=new WeakSet();function gpuKeep(...a){a.forEach(x=>x&&KEEP.add(x))}
function freeObj(o){o.traverse(m=>{if(m.geometry&&!KEEP.has(m.geometry))m.geometry.dispose();const ms=Array.isArray(m.material)?m.material:m.material?[m.material]:[];ms.forEach(mt=>{if(KEEP.has(mt))return;['map','alphaMap','gradientMap'].forEach(k=>{const t=mt[k];if(t&&!KEEP.has(t))t.dispose()});mt.dispose()})})}
{const _rm=S.remove.bind(S);S.remove=function(...os){_rm(...os);os.forEach(x=>{if(x&&x.isObject3D)setTimeout(()=>{if(!x.parent)freeObj(x)},50)});return S}}
gpuKeep(GR,OUT);
const GR2=new THREE.DataTexture(new Uint8Array([215,215,215,255,255,255,255,255]),2,1,THREE.RGBAFormat);GR2.minFilter=GR2.magFilter=THREE.NearestFilter;GR2.needsUpdate=true;
const toon=(c,map,o)=>new THREE.MeshToonMaterial(Object.assign({color:c,gradientMap:GR,map:map||null},o||{}));
const basic=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
const noRay=()=>{};
function hullGeo(geo,t){const g=geo.clone();const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*t,p.getY(i)+n.getY(i)*t,p.getZ(i)+n.getZ(i)*t);return g}
// outline: boxes & cylinders are scaled, curved shapes get a normal-extruded hull (no cracks)
function outline(m,t){const geo=m.geometry,ty=geo.type;let h;
 if(ty==='BoxGeometry'||ty==='BoxBufferGeometry'){const p=geo.parameters;h=new THREE.Mesh(geo,OUT);h.scale.set((p.width+2*t)/p.width,(p.height+2*t)/p.height,(p.depth+2*t)/p.depth)}
 else if(ty==='CylinderGeometry'||ty==='CylinderBufferGeometry'){const p=geo.parameters,r=Math.max(p.radiusTop,p.radiusBottom)||.01;h=new THREE.Mesh(geo,OUT);h.scale.set((r+t)/r,(p.height+2*t)/p.height,(r+t)/r)}
 else h=new THREE.Mesh(hullGeo(geo,t),OUT);
 h.raycast=noRay;h.userData.ol=1;m.add(h);return h}
function part(geo,col,o={}){
 const m=new THREE.Mesh(geo,o.mat||toon(col,o.map,o.mo));m.castShadow=o.sh!==false;m.receiveShadow=!!o.rs;
 const t=o.ol===undefined?.014:o.ol;if(t)outline(m,t);return m}
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const ctex=c=>{const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
const at=(m,x,y,z,p)=>{m.position.set(x,y,z);(p||S).add(m);return m};
const BX=(w,h,d)=>new THREE.BoxGeometry(w,h,d),CY=(a,b,h,s=16)=>new THREE.CylinderGeometry(a,b,h,s),SP=(r,a=16,b=12)=>new THREE.SphereGeometry(r,a,b);
function capsule(r,len,seg=8){const pts=[];for(let i=0;i<=seg;i++){const a=-Math.PI/2+i/seg*Math.PI/2;pts.push(new V2(Math.max(1e-4,Math.cos(a)*r),-len/2+Math.sin(a)*r))}for(let i=0;i<=seg;i++){const a=i/seg*Math.PI/2;pts.push(new V2(Math.max(1e-4,Math.cos(a)*r),len/2+Math.sin(a)*r))}return new THREE.LatheGeometry(pts,18)}
const FONT='"Pretendard Variable",Pretendard,sans-serif';
function textTex(lines,w,h,bg,fg,font){const c=cvs(w,h),x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=font;lines.forEach((l,i)=>x.fillText(l,w/2,h/2+(i-(lines.length-1)/2)*h/(lines.length+.6)));return ctex(c)}
const plane=(w,h,map,o)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),basic(0xffffff,Object.assign({map},o||{})));

/* ---------- sky / window view ---------- */
const skyC=cvs(1024,720),skx=skyC.getContext('2d'),skyT=ctex(skyC);
let seed=1;const sr=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
let phase=1,state='setup';
function tod(){const h=new Date().getHours();return h<6?'night':h<11?'morning':h<14?'noon':h<17?'afternoon':h<19?'sunset':'night'}
const SKY={morning:['#7cc4ff','#e3f4ff'],noon:['#3f9dff','#c4e8ff'],afternoon:['#5a95e6','#ffd59e'],sunset:['#5865c9','#ff9d5c'],night:['#0b1533','#2a3a6e']};
function styleOf(){const l=REG[cfg.sido]||REG['그 외'];const f=l.find(a=>a[0]===cfg.area)||l[0];return f[1]}
let skyMode='';// '' | 'ko' | 'snow' | 'sepia' | 'night' (ending overrides)
function drawSky(){
 const x=skx,Wd=1024,H=720,ko=state==='ko'||skyMode==='ko',ph=ko?0:phase,night=(tod()==='night'&&!ko)||skyMode==='night';
 x.save();x.scale(2,2);const w=512,h=360;
 let [a,b]=night?SKY.night:SKY[tod()];if(ph===2){a='#69738c';b='#aab1c0'}if(ph===3){a='#221a35';b='#51324f'}if(ko){a='#56b4ff';b='#e8f8ff'}
 if(skyMode==='snow'){a='#a9c4dc';b='#eef6fb'}
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h);
 if(ko){['#ff4b4b','#ff9f3b','#ffd23f','#4cd07d','#3fa0ff','#7b5cff'].forEach((c,i)=>{x.strokeStyle=c;x.lineWidth=12;x.beginPath();x.arc(256,380,250-i*12,Math.PI,0);x.stroke()})}
 else if(ph===1){if(night){x.fillStyle='#fff6c8';x.beginPath();x.arc(410,70,22,0,7);x.fill();x.fillStyle=a;x.beginPath();x.arc(399,63,20,0,7);x.fill();x.fillStyle='#fff';seed=11;for(let i=0;i<40;i++)x.fillRect(sr()*512,sr()*170,1.6,1.6)}
  else{x.fillStyle=tod()==='sunset'?'#ffe08a':'#fff3b0';x.beginPath();x.arc(410,tod()==='sunset'?205:75,26,0,7);x.fill();
   // soft outlined clouds + birds
   seed=5;for(let i=0;i<3;i++){const cx=60+i*170+sr()*40,cy=40+sr()*50;x.fillStyle='rgba(255,255,255,.92)';x.strokeStyle='rgba(27,27,27,.25)';x.lineWidth=2;x.beginPath();x.ellipse(cx,cy,34,13,0,0,7);x.ellipse(cx+22,cy-8,22,14,0,0,7);x.ellipse(cx-18,cy-5,18,11,0,0,7);x.fill()}
   x.strokeStyle='rgba(27,27,27,.55)';x.lineWidth=1.6;for(let i=0;i<3;i++){const bx=300+i*18,by=110+i*7;x.beginPath();x.moveTo(bx-5,by-2);x.quadraticCurveTo(bx-2,by-5,bx,by);x.quadraticCurveTo(bx+2,by-5,bx+5,by-2);x.stroke()}}}
 if(ph>=2&&!skyMode){x.fillStyle=ph===3?'#3a2c45':'#8a92a3';seed=3;for(let i=0;i<7;i++){const cx=i*85+sr()*30,cy=30+sr()*60;for(let j=0;j<4;j++){x.beginPath();x.ellipse(cx+j*22,cy+sr()*10,36,22,0,0,7);x.fill()}}}
 seed=[...cfg.area].reduce((s,c)=>s+c.charCodeAt(0),7)*97%2147483646+1;
 const lit=night||ph===3,bc=ph===3?'#1b1426':night?'#18203d':'#3d4a6b';
 const win=(bx,by,bw,bh,on)=>{for(let wy=by+7;wy<by+bh-5;wy+=11)for(let wx=bx+4;wx<bx+bw-6;wx+=8){x.fillStyle=sr()<on?'#ffd86b':'rgba(255,255,255,.14)';x.fillRect(wx,wy,4,6)}};
 const bld=(bx,by,bw,bh,col,glass)=>{x.fillStyle=col||bc;x.fillRect(bx,by,bw,bh);x.fillStyle='rgba(0,0,0,.14)';x.fillRect(bx+bw-5,by,5,bh);
  if(glass&&!lit){x.fillStyle='rgba(255,255,255,.2)';for(let i=bx+4;i<bx+bw-6;i+=9)x.fillRect(i,by+4,3,bh-6);x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(bx,by+bh*.2);x.lineTo(bx+bw*.6,by);x.lineTo(bx+bw*.8,by);x.lineTo(bx,by+bh*.35);x.fill()}
  else win(bx,by,bw,bh,lit?.55:.16);
  if(sr()<.35){x.fillStyle=col||bc;x.fillRect(bx+bw*.2,by-8,bw*.25,8);if(sr()<.5){x.fillRect(bx+bw*.65,by-16,2,16);if(lit){x.fillStyle='#ff4040';x.fillRect(bx+bw*.65-1,by-18,4,3)}}}};
 // far haze layer
 x.globalAlpha=.45;const hz=lit?'#2a3355':'#9fb3cc';for(let bx=-10;bx<w;){const bw=26+sr()*30,bh=60+sr()*120;x.fillStyle=hz;x.fillRect(bx,h-bh-30,bw,bh+30);bx+=bw+2}x.globalAlpha=1;
 const city=(minH,maxH,base=h)=>{for(let bx=-10;bx<w;){const bw=30+sr()*34,bh=minH+sr()*(maxH-minH);bld(bx,base-bh,bw,bh);bx+=bw+2+sr()*8}};
 const st=styleOf();
 if(st==='glass'){for(let bx=-10;bx<w;){const bw=36+sr()*40,bh=150+sr()*170;bld(bx,h-bh,bw,bh,lit?bc:pick(['#4a6fa5','#5b84b8','#3f5f8f']),true);bx+=bw+3+sr()*6}}
 else if(st==='han'){city(50,150,250);x.fillStyle=lit?'#2a2a2a':'#d9a21b';x.beginPath();x.moveTo(340,250);x.lineTo(352,40);x.lineTo(392,40);x.lineTo(404,250);x.fill();bld(352,60,40,180,lit?'#3a3320':'#e7b52f',true);
  x.fillStyle=lit?'#1a2a4a':'#3d78c9';x.fillRect(0,250,w,110);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;for(let i=0;i<9;i++){x.beginPath();const yy=265+sr()*85,xx=sr()*512;x.moveTo(xx,yy);x.lineTo(xx+30,yy);x.stroke()}
  x.strokeStyle=lit?'#555':'#e6e6e6';x.lineWidth=6;x.beginPath();x.moveTo(0,290);x.lineTo(w,290);x.stroke();x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.arc(45+i*85,290,40,Math.PI,0);x.stroke()}}
 else if(st==='palace'){x.fillStyle=lit?'#1c2a24':'#5d7a6a';x.beginPath();x.moveTo(0,240);x.bezierCurveTo(90,120,170,90,260,140);x.bezierCurveTo(340,80,430,120,512,210);x.lineTo(512,360);x.lineTo(0,360);x.fill();
  city(60,150);x.fillStyle=lit?'#2a1d18':'#3a2a22';x.beginPath();x.moveTo(150,262);x.quadraticCurveTo(256,232,362,262);x.lineTo(338,282);x.lineTo(174,282);x.fill();x.fillStyle='#b8322a';for(let i=0;i<5;i++)x.fillRect(190+i*32,282,9,60);x.fillStyle=lit?'#2a1d18':'#3a2a22';x.fillRect(170,340,172,20)}
 else if(st==='old'){for(let bx=-10;bx<w;){const bw=44+sr()*40,bh=70+sr()*90;bld(bx,h-bh,bw,bh,lit?bc:'#9b5a43');if(sr()<.5){x.fillStyle=['#ffd23f','#ff6f61','#7fd3ff'][Math.floor(sr()*3)];x.fillRect(bx+4,h-bh+12,bw-8,14)}bx+=bw+2}}
 else if(st==='factory'){city(60,120);for(let i=0;i<4;i++){const cx=60+i*120;x.fillStyle=lit?'#222':'#7a7a7a';x.fillRect(cx,120,18,140);x.fillStyle='rgba(200,200,200,.6)';for(let j=0;j<4;j++){x.beginPath();x.arc(cx+9+j*12,108-j*16,10+j*5,0,7);x.fill()}}}
 else if(st==='tower'){city(70,170);x.fillStyle=lit?'#1c2233':'#b9c7d8';x.beginPath();x.moveTo(226,h);x.lineTo(246,40);x.lineTo(256,8);x.lineTo(266,40);x.lineTo(286,h);x.fill();x.strokeStyle=lit?'#ffd86b':'#fff';x.lineWidth=2;for(let y=60;y<h;y+=18){x.beginPath();x.moveTo(250-(y-40)*.1,y);x.lineTo(262+(y-40)*.1,y);x.stroke()}}
 else if(st==='sea'){for(let bx=-10;bx<200;){const bw=34+sr()*30,bh=160+sr()*120;bld(bx,240-bh,bw,bh,lit?bc:'#5e7fa8',true);bx+=bw+3}x.fillStyle=lit?'#10264a':'#2f7fd0';x.fillRect(0,240,w,120);
  x.strokeStyle=lit?'#ffd86b':'#f0f0f0';x.lineWidth=5;x.beginPath();x.moveTo(180,300);x.lineTo(512,300);x.stroke();x.lineWidth=7;[260,420].forEach(px=>{x.beginPath();x.moveTo(px,300);x.lineTo(px,190);x.stroke()});x.lineWidth=2;x.beginPath();x.moveTo(180,290);x.quadraticCurveTo(220,240,260,190);x.quadraticCurveTo(340,290,420,190);x.quadraticCurveTo(470,260,512,280);x.stroke()}
 else if(st==='gov'){x.fillStyle=lit?'#10264a':'#5aa0d8';x.fillRect(0,280,w,80);x.fillStyle=lit?bc:'#e7ecef';x.beginPath();x.moveTo(0,250);for(let i=0;i<8;i++)x.quadraticCurveTo(i*64+32,226+(i%2)*20,i*64+64,250);x.lineTo(512,282);x.lineTo(0,282);x.fill();x.fillStyle=lit?'#203a2a':'#3f8a4f';for(let i=0;i<9;i++){x.beginPath();x.arc(i*60+20,286,14,0,7);x.fill()}}
 else city(70,200);
 // near rooftop with water tank on one side (depth)
 x.fillStyle=lit?'#121628':'#56637d';x.fillRect(430,270,90,90);x.fillStyle=lit?'#1c2236':'#6d7b96';x.fillRect(452,240,34,30);x.fillRect(450,236,38,6);x.strokeStyle=lit?'#2a2f45':'#8893aa';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(455+i*9,270);x.lineTo(455+i*9,284);x.stroke()}
 if(ph===3||skyMode==='rain'){x.strokeStyle='rgba(180,190,230,.45)';x.lineWidth=1.5;seed=9;for(let i=0;i<80;i++){const rx=sr()*512,ry=sr()*360;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-5,ry+16);x.stroke()}}
 if(skyMode==='snow'){x.fillStyle='#fff';seed=4;for(let i=0;i<120;i++){x.beginPath();x.arc(sr()*512,sr()*360,1+sr()*2,0,7);x.fill()}}
 if(skyMode==='sepia'){x.fillStyle='rgba(160,110,40,.45)';x.fillRect(0,0,w,h)}
 x.restore();skyT.needsUpdate=true}

/* ---------- wall canvases ---------- */
const wbc=cvs(768,500),wbx=wbc.getContext('2d'),wbt=ctex(wbc);
function drawWB(){const x=wbx;x.save();x.scale(1.5,1.5);x.fillStyle='#fbfdff';x.fillRect(0,0,512,334);
 x.fillStyle='#1b1b1b';x.font='800 36px '+FONT;x.fillText(VIB[cfg.vibe].wb,22,52);
 x.strokeStyle='#2f6fd6';x.lineWidth=3;x.beginPath();x.moveTo(30,80);x.lineTo(30,300);x.lineTo(470,300);x.stroke();
 x.strokeStyle='#e8251a';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(40,120);[[110,150],[180,138],[250,210],[320,196],[400,280]].forEach(p=>x.lineTo(p[0],p[1]));x.stroke();
 x.beginPath();x.moveTo(380,258);x.lineTo(400,282);x.lineTo(410,252);x.stroke();
 x.strokeStyle='#1b1b1b';x.lineWidth=2.5;x.font='700 17px '+FONT;x.fillStyle='#555';x.fillText('목표',440,118);x.setLineDash([8,6]);x.beginPath();x.moveTo(40,112);x.lineTo(430,112);x.stroke();x.setLineDash([]);
 [['#ffe066','야근',372,44],['#ff9fb3','회의 3개',414,142],['#8fe3c4',cfg.area+' 지점',268,72]].forEach(([c,s,px,py],i)=>{x.save();x.translate(px,py);x.rotate((i-1)*.08);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(4,5,110,70);x.fillStyle=c;x.fillRect(0,0,110,70);x.fillStyle='#1b1b1b';x.font='700 20px '+FONT;x.fillText(s.slice(0,7),8,42);x.restore()});
 x.restore();wbt.needsUpdate=true}
const clC=cvs(256,256),clx=clC.getContext('2d'),clT=ctex(clC);
let clockOverride=null;
function drawClock(){const x=clx,d=new Date();let h=d.getHours()%12,m=d.getMinutes();if(clockOverride){h=clockOverride[0]%12;m=clockOverride[1]}x.clearRect(0,0,256,256);x.fillStyle='#fff';x.beginPath();x.arc(128,128,120,0,7);x.fill();x.lineWidth=14;x.strokeStyle='#1b1b1b';x.stroke();
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.lineWidth=i%3?5:9;x.beginPath();x.moveTo(128+Math.sin(a)*90,128-Math.cos(a)*90);x.lineTo(128+Math.sin(a)*106,128-Math.cos(a)*106);x.stroke()}
 x.fillStyle='#e8251a';x.font='800 28px '+FONT;x.textAlign='center';x.fillText('일월화수목금토'[d.getDay()]+'요일',128,88);
 const hand=(a,l,w)=>{x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);x.stroke()};
 x.strokeStyle='#1b1b1b';hand((h+m/60)/12*Math.PI*2,56,12);hand(m/60*Math.PI*2,88,8);x.fillStyle='#e8251a';x.beginPath();x.arc(128,128,8,0,7);x.fill();clT.needsUpdate=true}
function patTex(kind){const c=cvs(128,128),x=c.getContext('2d');
 if(kind==='brick'){x.fillStyle='#f3ece2';x.fillRect(0,0,128,128);x.strokeStyle='#ddd0be';x.lineWidth=3;for(let r=0;r<8;r++){x.beginPath();x.moveTo(0,r*16);x.lineTo(128,r*16);x.stroke();for(let k=0;k<4;k++){const bx=k*32+(r%2)*16;x.beginPath();x.moveTo(bx,r*16);x.lineTo(bx,r*16+16);x.stroke()}}}
 else if(kind==='glass'){x.fillStyle='#cdd8e4';x.fillRect(0,0,128,128);x.fillStyle='#b4c2d1';x.fillRect(0,0,5,128);x.fillRect(64,0,3,128)}
 else if(kind==='checker'){for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#c9a77a':'#b08c62';x.fillRect(i*32,j*32,32,32)}}
 else if(kind==='plank'){x.fillStyle='#c9935a';x.fillRect(0,0,128,128);x.strokeStyle='#a87642';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(0,i*32);x.lineTo(128,i*32);x.stroke();x.beginPath();x.moveTo((i*45)%128,i*32);x.lineTo((i*45)%128,i*32+32);x.stroke()}}
 else if(kind==='tile'){x.fillStyle='#c4ccc9';x.fillRect(0,0,128,128);x.strokeStyle='#a6b0ad';x.lineWidth=3;x.strokeRect(0,0,64,64);x.strokeRect(64,64,64,64);x.strokeRect(64,0,64,64);x.strokeRect(0,64,64,64)}
 else if(kind==='fabric'){x.fillStyle='#8d99ae';x.fillRect(0,0,128,128);for(let i=0;i<700;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.06)';x.fillRect(Math.random()*128,Math.random()*128,2,2)}}
 else if(kind==='cork'){x.fillStyle='#c9965a';x.fillRect(0,0,128,128);for(let i=0;i<500;i++){x.fillStyle=Math.random()<.5?'#b07d45':'#dcae72';x.fillRect(Math.random()*128,Math.random()*128,2,2)}}
 else if(kind==='wtile'){x.fillStyle='#f7f9f8';x.fillRect(0,0,128,128);x.strokeStyle='#d5dedb';x.lineWidth=3;for(let r=0;r<4;r++){x.beginPath();x.moveTo(0,r*32);x.lineTo(128,r*32);x.stroke();for(let k=0;k<3;k++){const bx=k*64+(r%2)*32;x.beginPath();x.moveTo(bx,r*32);x.lineTo(bx,r*32+32);x.stroke()}}}
 else if(kind==='herring'){x.fillStyle='#b9824e';x.fillRect(0,0,128,128);x.strokeStyle='#97633a';x.lineWidth=2.5;for(let i=-4;i<8;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32+64,128);x.stroke()}for(let r=0;r<8;r++){x.fillStyle=r%2?'rgba(255,230,190,.12)':'rgba(60,30,10,.08)';x.fillRect(0,r*16,128,16)}}
 else if(kind==='store'){for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#eceff1':'#dfe4e8';x.fillRect(i*32,j*32,32,32)}x.strokeStyle='#cfd6db';x.lineWidth=1.5;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,128);x.stroke();x.beginPath();x.moveTo(0,i*32);x.lineTo(128,i*32);x.stroke()}}
 else if(kind==='meetwall'){x.fillStyle='#e4e9ef';x.fillRect(0,0,128,128);x.fillStyle='rgba(0,0,0,.035)';for(let i=0;i<128;i+=16)x.fillRect(i,0,8,128)}
 else{x.fillStyle='#7d879b';x.fillRect(0,0,128,128);x.fillStyle='#727c90';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64)}
 const t=ctex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function screenTex(kind){const c=cvs(256,160),x=c.getContext('2d');x.fillStyle=kind==='mail'?'#f4f7fb':'#eef7ee';x.fillRect(0,0,256,160);
 if(kind==='mail'){x.fillStyle='#2f6fd6';x.fillRect(0,0,256,18);x.fillStyle='#dfe6ef';x.fillRect(0,18,70,142);for(let i=0;i<7;i++){x.fillStyle=i===1?'#ffe066':'#fff';x.fillRect(74,24+i*19,178,15);x.fillStyle='#9aa4b2';x.fillRect(80,29+i*19,60+(i*37)%90,5)}x.fillStyle='#e8251a';x.font='800 13px '+FONT;x.fillText('긴급!!',190,48)}
 else{x.strokeStyle='#9ab89a';x.lineWidth=1;for(let i=0;i<256;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,160);x.stroke()}for(let i=0;i<160;i+=14){x.beginPath();x.moveTo(0,i);x.lineTo(256,i);x.stroke()}x.fillStyle='#2f9e5b';x.fillRect(0,0,256,14);x.fillStyle='#4a7a4a';for(let i=1;i<10;i++)x.fillRect(4,i*14+4,20,5);x.fillStyle='#e8251a';x.fillRect(150,60,80,10)}
 return ctex(c)}

/* ---------- room props ---------- */
const PAL={line:'#1b1b1b'};
function leaf(col,len=.22,w=.1){const m=part(SP(1,10,8),col,{ol:.008});m.scale.set(w,.025,len);return m}
function plantBig(p,tall){const g=new THREE.Group();p.add(g);
 const pot=at(part(CY(.26,.19,.5,20),0xf1ece2,{ol:.014}),0,.25,0,g);at(part(CY(.27,.27,.06,20),0xd9d2c4,{ol:.01}),0,.5,0,g);at(new THREE.Mesh(CY(.24,.24,.02,20),toon(0x5a3e2a)),0,.52,0,g);
 const stems=[[0,1.25,0],[-.25,1.0,.1],[.28,1.1,-.05],[.08,1.5,.08],[-.15,1.4,-.12],[.3,.85,.15],[-.3,.75,-.05]];
 stems.forEach(([x,y,z],i)=>{y*=tall;const s=new V3(x,y,z),base=new V3(x*.2,.52,z*.2);const st=new THREE.Mesh(CY(.012,.016,base.distanceTo(s),5),toon(0x3d7a3d));st.position.copy(base).lerp(s,.5);st.quaternion.setFromUnitVectors(new V3(0,1,0),s.clone().sub(base).normalize());g.add(st);
  const lf=part(SP(1,14,10),i%2?0x3fa35b:0x2f8a4a,{ol:.01});lf.scale.set(.2,.03,.3);lf.position.copy(s);lf.rotation.set(rnd(-.6,-.2),Math.atan2(x,z)+rnd(-.4,.4),rnd(-.3,.3));g.add(lf);
  const vein=new THREE.Mesh(BX(.006,.004,.5),toon(0x6fc47a));vein.position.set(0,.6,0);lf.add(vein)});return g}
function vine(p,x,y,z,n,col){// hanging pothos strand
 for(let i=0;i<n;i++){const l=leaf(i%2?0x3fa35b:0x55b86a,.07,.055);l.position.set(x+Math.sin(i*1.3)*.05,y-i*.075,z+.02);l.rotation.set(.9+rnd(-.3,.3),rnd(-1,1),i%2?.6:-.6);p.add(l)}
 const st=new THREE.Mesh(CY(.005,.005,n*.075,4),toon(0x3d7a3d));st.position.set(x,y-n*.0375,z);p.add(st)}
function chair(col=0x2b2b2b){const g=new THREE.Group();
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2,leg=new THREE.Mesh(BX(.04,.03,.3),toon(0x3a3a3a));leg.position.set(Math.sin(a)*.15,.06,Math.cos(a)*.15);leg.rotation.y=a;g.add(leg);at(part(SP(.035,8,6),0x1b1b1b,{ol:0}),Math.sin(a)*.3,.035,Math.cos(a)*.3,g)}
 at(part(CY(.03,.03,.35,8),0x777777,{ol:.008}),0,.24,0,g);
 const seat=at(part(BX(.46,.08,.44),col,{ol:.012}),0,.45,0,g);
 const back=at(part(BX(.44,.5,.07),col,{ol:.012}),0,.78,-.21,g);back.rotation.x=-.1;
 for(const s of[-1,1])at(part(BX(.04,.04,.3),0x3a3a3a,{ol:.008}),s*.24,.6,0,g);
 return g}
function mug(col,txt){const g=new THREE.Group();at(part(CY(.045,.04,.1,14),col,{ol:.008}),0,.05,0,g);const h=part(new THREE.TorusGeometry(.028,.008,6,10,Math.PI),col,{ol:.005});h.rotation.z=-Math.PI/2;at(h,.048,.05,0,g);at(new THREE.Mesh(CY(.04,.04,.005,12),toon(0x5a3a22)),0,.095,0,g);return g}

let room=null,npcs=[],fan=null,acUnit=null,cctv=null,lamp=null,blinds=null,purifier=null;
function buildRoom(){
 if(room)S.remove(room);room=new THREE.Group();S.add(room);npcs=[];fan=null;steamers=[];purifier=null;
 const v=VIB[cfg.vibe],R_=(m,x,y,z,p)=>at(m,x,y,z,p||room);
 const ft=patTex({big:'carpet',pantry:'tile',cafe:'herring',meet:'carpet',cvs:'store'}[cfg.vibe]||'carpet');ft.repeat.set(14,14);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),toon(0xffffff,ft));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;room.add(fl);
 const wt=patTex({big:'glass',pantry:'wtile',cafe:'brick',meet:'meetwall',cvs:'wtile'}[cfg.vibe]||'glass');wt.repeat.set(16,5);
 const wall=R_(new THREE.Mesh(new THREE.PlaneGeometry(30,10),toon(wt?0xffffff:new THREE.Color(v.wall).getHex(),wt)),0,5,-3.2);wall.receiveShadow=true;
 if(cfg.vibe==='cafe'||cfg.vibe==='meet')R_(new THREE.Mesh(BX(30,.95,.04),toon(cfg.vibe==='cafe'?0x6b4a33:0xa9845c)),0,.475,-3.18);
 R_(part(BX(30,.14,.05),0xffffff,{ol:0}),0,.07,-3.17);
 R_(new THREE.Mesh(BX(30,.05,.04),toon(0xffffff)),0,1.0,-3.17);
 // ---- window with frame, mullions, sill, blinds, plants ----
 const ww=2.15,wh=1.55,wg=new THREE.Group();R_(wg,-2.25,2.05,-3.16);
 const fc=cfg.vibe==='big'?0x5c6470:0xffffff;
 wg.add(part(BX(ww+.18,wh+.18,.06),fc,{ol:.014,sh:false}));
 const gl=plane(ww,wh,skyT);gl.position.z=.035;wg.add(gl);
 at(new THREE.Mesh(BX(.05,wh,.05),toon(fc)),0,0,.05,wg);at(new THREE.Mesh(BX(ww,.04,.05),toon(fc)),0,-.18,.05,wg);
 const glare=plane(.5,wh*.9,null,{color:0xffffff,transparent:true,opacity:.12});glare.position.set(-.5,0,.04);glare.rotation.z=-.5;wg.add(glare);
 const sill=at(part(BX(ww+.4,.06,.22),0xf3f3f3,{ol:.012}),0,-wh/2-.1,.08,wg);sill.receiveShadow=true;
 [[-.75,0xd9734a],[-.5,0x6fb2d6],[.7,0xf1ece2]].forEach(([sx,pc],i)=>{const pg=new THREE.Group();at(pg,sx,-wh/2-.07,.1,wg);at(part(CY(.06,.045,.1,12),pc,{ol:.008}),0,.05,0,pg);
  if(i===2){for(let k=0;k<5;k++){const l=part(SP(.035,8,6),0x5fb36a,{ol:.006});l.scale.set(.7,1.5,.7);at(l,Math.sin(k*1.3)*.03,.13,Math.cos(k*1.3)*.03,pg).rotation.z=Math.sin(k)*.4}}
  else for(let k=0;k<6;k++){const l=part(SP(.03,8,6),k%2?0x7ac47f:0x4f9e5b,{ol:.006});l.scale.set(1,.5,1);at(l,Math.sin(k)*.035,.11+k*.008,Math.cos(k)*.035,pg)}});
 blinds=new THREE.Group();at(blinds,0,wh/2,.07,wg);
 for(let i=0;i<9;i++){const s=new THREE.Mesh(BX(ww+.05,.03,.05),toon(0xf6f3ea));s.position.y=-.02-i*.045;s.rotation.x=.5;blinds.add(s)}
 at(part(BX(ww+.12,.07,.08),0xe8e4d8,{ol:.01}),0,.02,0,blinds);
 const cord=new THREE.Mesh(CY(.004,.004,.9,4),toon(0xdddddd));cord.position.set(ww/2-.06,-.45,.05);blinds.add(cord);at(part(CY(.015,.01,.04,8),0xdddddd,{ol:.004}),ww/2-.06,-.9,.05,blinds);
 // pothos canopy along window top + hanging planter
 for(let i=0;i<14;i++){const l=leaf(i%3?0x3fa35b:0x2f8a4a,.08,.06);l.position.set(-ww/2-.1+i*.17,wh/2+.12+Math.sin(i*1.7)*.03,.12);l.rotation.set(1.1,rnd(-1,1),rnd(-.6,.6));wg.add(l)}
 vine(wg,-ww/2+.05,wh/2+.1,.14,6);vine(wg,-ww/2+.4,wh/2+.1,.14,4);vine(wg,ww/2-.2,wh/2+.1,.14,8);vine(wg,ww/2+.05,wh/2+.1,.14,5);
 const hp=new THREE.Group();R_(hp,-3.55,3.1,-2.6);
 at(new THREE.Mesh(CY(.004,.004,1.2,4),toon(0x8a7a6a)),0,.6,0,hp);
 at(part(new THREE.SphereGeometry(.18,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2),0xc9965a,{ol:.01}),0,0,0,hp);
 for(let k=0;k<10;k++){const l=leaf(k%2?0x3fa35b:0x55b86a,.09,.07);l.position.set(Math.sin(k)*.15,.02,Math.cos(k)*.15);l.rotation.set(rnd(-.4,.4),k,0);hp.add(l)}
 vine(hp,.12,-.02,.1,9);vine(hp,-.1,-.02,.12,7);vine(hp,0,-.02,-.12,11);
 const ck=R_(new THREE.Mesh(new THREE.CircleGeometry(.3,40),basic(0xffffff,{map:clT})),0,3.22,-3.15);
 R_(part(new THREE.TorusGeometry(.3,.025,8,40),0x1b1b1b,{ol:0}),0,3.22,-3.15);
 // ---- wall AC (used by the 에어컨 weapon) ----
 acUnit=new THREE.Group();R_(acUnit,.95,3.0,-3.05);
 acUnit.add(part(BX(.95,.3,.22),0xfafafa,{ol:.014}));
 at(new THREE.Mesh(BX(.9,.02,.03),toon(0xdedede)),0,-.1,.11,acUnit);
 const flap=at(part(BX(.86,.05,.03),0xececec,{ol:.006}),0,-.14,.1,acUnit);flap.rotation.x=.3;acUnit.userData.flap=flap;
 const led=at(new THREE.Mesh(SP(.012,6,4),basic(0x2fd36b)),.38,.06,.115,acUnit);acUnit.userData.led=led;
 at(plane(.2,.05,textTex(['24°C'],128,32,'#20303a','#7fe3ff','800 24px '+FONT)),-.25,.05,.112,acUnit).userData.isTemp=1;
 // ---- CCTV & alarm lamp ----
 cctv=new THREE.Group();R_(cctv,1.85,2.95,-3.1);at(part(BX(.28,.13,.13),0xeeeeee,{ol:.012}),0,0,.1,cctv).rotation.y=-.4;at(new THREE.Mesh(SP(.025,8,6),basic(0xff2020)),-.05,.03,.2,cctv);at(part(BX(.05,.05,.12),0xcccccc,{ol:.008}),0,0,.02,cctv);
 lamp=R_(part(new THREE.SphereGeometry(.14,16,10,0,Math.PI*2,0,Math.PI/2),0x992222,{ol:.014}),2.45,3.45,-3.16);lamp.visible=false;
 (SETS[cfg.vibe]||SETS.big)(v,R_);
}
const SETS={};
SETS.big=(v,R_)=>{
 // ---- whiteboard ----
 const wbg=new THREE.Group();R_(wbg,2.3,1.95,-3.16);
 wbg.add(part(BX(1.66,1.1,.05),0xb9c2cc,{ol:.012,sh:false}));
 at(plane(1.56,1.0,wbt),0,0,.03,wbg);
 at(part(BX(1.4,.05,.1),0x9aa3ad,{ol:.008}),0,-.57,.05,wbg);
 [0xe8251a,0x2f6fd6,0x1b1b1b].forEach((c,i)=>{const mk=part(CY(.014,.014,.13,8),c,{ol:.005});mk.rotation.z=Math.PI/2;at(mk,-.4+i*.17,-.53,.07,wbg)});
 at(part(BX(.12,.05,.05),0x7fb2e6,{ol:.006}),.45,-.53,.07,wbg);
 // ---- clock, frame, calendar ----
 if(cfg.vibe==='pub'){const n=R_(part(BX(.9,.36,.06),0x1b1b1b,{ol:.012,sh:false}),-.95,2.86,-3.16);at(plane(.84,.3,textTex(['딩동 047번'],256,90,'#111','#ff4b3b','800 44px '+FONT)),0,0,.035,n)}
 else{const fr=R_(part(BX(.32,.9,.05),cfg.vibe==='big'?0xd9a21b:0x6b3f2a,{ol:.014,sh:false}),1.18,2.18,-3.16);
  const fc_=cvs(96,288),fx=fc_.getContext('2d');fx.fillStyle='#fffaf0';fx.fillRect(0,0,96,288);fx.textAlign='center';fx.textBaseline='middle';
  const ch=[...(v.frame||'')].filter(c=>c!==' ');let y=36;ch.forEach(c=>{const big=c==='족';fx.font='800 '+(big?46:36)+'px '+FONT;fx.fillStyle=big?'#e8251a':'#1b1b1b';if(big)y+=4;fx.fillText(c,48,y);y+=big?48:38;if(c==='족'||c==='은')y+=6});
  at(plane(.26,.8,ctex(fc_)),0,0,.03,fr)}
 const calC=cvs(160,200),cx_=calC.getContext('2d');cx_.fillStyle='#fff';cx_.fillRect(0,0,160,200);cx_.fillStyle='#e8251a';cx_.fillRect(0,0,160,42);cx_.fillStyle='#fff';cx_.font='800 26px '+FONT;cx_.textAlign='center';cx_.fillText((new Date().getMonth()+1)+'월',80,31);
 cx_.strokeStyle='#ccc';for(let r=0;r<5;r++)for(let c=0;c<7;c++){cx_.strokeRect(6+c*21,50+r*29,21,29);const dd=r*7+c;if(dd<new Date().getDate()){cx_.strokeStyle='#e8251a';cx_.lineWidth=2;cx_.beginPath();cx_.moveTo(9+c*21,53+r*29);cx_.lineTo(24+c*21,76+r*29);cx_.moveTo(24+c*21,53+r*29);cx_.lineTo(9+c*21,76+r*29);cx_.stroke();cx_.strokeStyle='#ccc';cx_.lineWidth=1}}
 const cal=R_(plane(.36,.45,ctex(calC)),-.98,1.95,-3.14);
 R_(part(CY(.012,.012,.02,6),0x999999,{ol:0}),-.98,2.19,-3.13).rotation.x=Math.PI/2;
 // light switch + outlet
 R_(part(BX(.08,.12,.02),0xf6f6f6,{ol:.006,sh:false}),-1.45,1.25,-3.15);R_(part(BX(.09,.09,.02),0xf6f6f6,{ol:.006,sh:false}),3.0,.32,-3.15);
 // ---- fire extinguisher ----
 const fe=new THREE.Group();R_(fe,3.35,.0,-3.05);at(part(CY(.09,.09,.5,14),0xe8251a,{ol:.012}),0,.3,0,fe);at(part(SP(.09,12,8),0xe8251a,{ol:.012}),0,.55,0,fe);at(part(BX(.06,.08,.06),0x1b1b1b,{ol:.006}),0,.66,0,fe);
 const hose=new THREE.Mesh(new THREE.TorusGeometry(.08,.012,6,12,Math.PI),toon(0x1b1b1b));hose.position.set(.07,.5,.05);hose.rotation.z=-Math.PI/2;fe.add(hose);
 at(plane(.12,.08,textTex(['소화기'],96,64,'#ffffff','#e8251a','800 28px '+FONT)),0,.3,.092,fe);
 // ---- partition + post-its + coworkers ----
 const pt=patTex('fabric');pt.repeat.set(6,2);
 R_(part(BX(3.9,1.02,.07),0xffffff,{ol:.012,map:pt}),0,.51,-2.45).material.color.set(cfg.vibe==='pub'?0xb9c4ad:0xffffff);
 R_(part(BX(3.95,.05,.12),0x5c6470,{ol:.008}),0,1.04,-2.45);
 [[-1.6,.82,0xffe066,-.1],[-1.45,.62,0xff9fb3,.12],[1.35,.85,0x8fe3c4,.08],[1.55,.7,0xffe066,-.15],[-.9,.9,0xffe066,.05]].forEach(([px,py,c,r])=>{const pi=R_(new THREE.Mesh(new THREE.PlaneGeometry(.13,.13),toon(c)),px,py,-2.41);pi.rotation.z=r});
 [[-1.2,0x2f6fd6,0x2a1a10,0],[.98,0xff8fb1,0x5b3a1c,1],[1.55,0x2f9e5b,0x1b1b1b,0]].forEach(([x,sh,hc,f],i)=>npcs.push(mkNpc(x,sh,hc,f,i)));
 // ---- desk (left front) ----
 const dg=new THREE.Group();R_(dg,-2.05,0,-1.0);dg.rotation.y=.35;
 const top=at(part(BX(1.5,.06,.8),cfg.vibe==='big'?0xf2f2f2:0xc98b52,{ol:.014}),0,.74,0,dg);top.receiveShadow=true;
 at(part(BX(1.42,.5,.03),cfg.vibe==='big'?0xd8dce2:0xa8743f,{ol:.01}),0,.47,-.37,dg);
 for(const [lx,lz] of [[-.7,-.36],[.7,-.36],[-.7,.36],[.7,.36]])at(part(BX(.05,.71,.05),0x6d6f75,{ol:.006}),lx,.36,lz,dg);
 const drawers=at(part(BX(.38,.55,.66),0xc7ccd3,{ol:.01}),.5,.4,0,dg);for(let i=0;i<3;i++)at(new THREE.Mesh(BX(.12,.02,.02),toon(0x777777)),.5,.58-i*.17,.34,dg);
 const mon=(mx,ry,kind)=>{const mg=new THREE.Group();at(mg,mx,0,-.18,dg);mg.rotation.y=ry;at(part(BX(.62,.4,.04),0x1b1b1b,{ol:.008}),0,1.09,0,mg);at(plane(.57,.35,screenTex(kind)),0,1.09,.022,mg);at(part(BX(.05,.18,.05),0x2a2a2a,{ol:.006}),0,.86,-.02,mg);at(part(BX(.22,.02,.16),0x2a2a2a,{ol:.006}),0,.78,0,mg)};
 if(cfg.vibe==='big'||cfg.vibe==='start'){mon(-.3,.12,'sheet');mon(.33,-.12,'mail')}else mon(0,0,'sheet');
 at(part(BX(.45,.025,.15),0xe9e9e9,{ol:.006}),0,.785,.17,dg);at(part(SP(.04,10,8),0xe9e9e9,{ol:.006}),.33,.79,.2,dg).scale.set(.8,.5,1.2);
 at(mug(0xffffff),-.52,.77,.18,dg);
 const pen=at(part(CY(.04,.04,.1,10),0x2f6fd6,{ol:.006}),-.62,.82,-.05,dg);[0xe8251a,0x1b1b1b,0xffd23f].forEach((c,i)=>{const p=new THREE.Mesh(CY(.006,.006,.14,5),toon(c));p.position.set(-.63+i*.012,.9,-.05);p.rotation.z=(i-1)*.2;dg.add(p)});
 if(cfg.vibe==='pub')for(let i=0;i<12;i++)at(part(BX(.3,.025,.4),i%2?0x6b3f2a:0x2a3f6b,{ol:0}),.48,.8+i*.028,.1,dg).rotation.y=rnd(-.2,.2);
 else for(let i=0;i<5;i++)at(part(BX(.3,.02,.4),0xffffff,{ol:0}),.48,.79+i*.022,.1,dg).rotation.y=rnd(-.15,.15);
 const ch=chair(cfg.vibe==='start'?0xff8a3d:0x2b2b2b);at(ch,-.1,0,.65,dg);ch.rotation.y=Math.PI+.4;
 if(cfg.vibe==='sme'){fan=new THREE.Group();at(fan,-.45,1.05,0,dg);at(part(CY(.03,.06,.25,8),0xdddddd,{ol:0}),0,-.15,0,fan);const bl=new THREE.Group();at(bl,0,0,.05,fan);for(let i=0;i<3;i++){const p=new THREE.Group();p.rotation.z=i*2.09;bl.add(p);at(part(BX(.06,.2,.01),0x7fc8ff,{ol:.01}),0,.09,0,p)}fan.userData.bl=bl}
 // ---- trash can with crumpled paper ----
 const tc=new THREE.Group();R_(tc,-1.25,0,-1.75);
 at(part(CY(.17,.13,.38,16),0x6d7a8a,{ol:.012}),0,.19,0,tc);at(new THREE.Mesh(CY(.155,.155,.01,16),toon(0x2a2a2a)),0,.375,0,tc);
 for(let i=0;i<4;i++){const cp=part(new THREE.IcosahedronGeometry(.06,0),0xffffff,{ol:.006});at(cp,rnd(-.08,.08),.38+rnd(.02),rnd(-.08,.08),tc)}
 for(let i=0;i<2;i++){const cp=part(new THREE.IcosahedronGeometry(.055,0),0xffffff,{ol:.006});at(cp,rnd(.22,.35),.05,rnd(-.1,.2),tc)}
 // ---- water cooler (정수기) ----
 purifier=new THREE.Group();R_(purifier,2.85,0,-1.95);purifier.rotation.y=-.5;
 at(part(BX(.42,1.0,.38),0xf4f6f8,{ol:.014}),0,.5,0,purifier);
 at(part(BX(.3,.12,.03),0xdfe5ea,{ol:.008}),0,.78,.2,purifier);
 [[-.07,0x3a8fe6],[.07,0xe8251a]].forEach(([tx,c])=>{at(part(BX(.05,.06,.05),c,{ol:.006}),tx,.74,.22,purifier)});
 at(part(BX(.32,.03,.14),0xb9c2cc,{ol:.006}),0,.56,.18,purifier);
 const jug=at(part(CY(.17,.17,.42,20),0x9fd6ff,{ol:.012,mo:{transparent:true,opacity:.85}}),0,1.24,0,purifier);
 at(part(SP(.17,16,10),0x9fd6ff,{ol:.0,mo:{transparent:true,opacity:.85}}),0,1.45,0,purifier).scale.y=.4;
 at(part(CY(.07,.07,.06,12),0x2f6fd6,{ol:.008}),0,1.0,0,purifier);
 const cups=at(part(CY(.045,.045,.34,12),0xe0e6ea,{ol:.008}),.27,.75,0,purifier);for(let i=0;i<3;i++)at(new THREE.Mesh(CY(.04,.035,.06,10),toon(0xffffff)),.27,.55-i*.02,0,purifier);
 at(plane(.18,.06,textTex(['냉수 · 온수'],192,64,'#ffffff','#2f6fd6','800 26px '+FONT)),0,.92,.195,purifier);
 // ---- big plant ----
 const pg=new THREE.Group();R_(pg,cfg.vibe==='start'?2.6:2.35,0,cfg.vibe==='start'?-1.0:-.85);plantBig(pg,cfg.vibe==='big'?1.25:1);
 if(cfg.vibe==='start'){const bb=R_(part(SP(.5,22,14),0xff8a3d,{ol:.014}),1.75,.3,-.4);bb.scale.set(1,.6,1);
  const ns=R_(new THREE.Group(),1.2,2.85,-3.15);at(plane(1.0,.3,textTex(['우리는 가족 ♥'],320,96,null,'#ff4fa3','800 50px '+FONT),{transparent:true}),0,0,.02,ns)}
 if(cfg.vibe==='sme'){const cab=new THREE.Group();R_(cab,3.3,0,-2.6);at(part(BX(.6,1.3,.5),0x9aa0a6,{ol:.012}),0,.65,0,cab);for(let i=0;i<6;i++)at(part(BX(.08,.32,.28),[0xe8251a,0x2f6fd6,0xffb000,0x2f9e5b][i%4],{ol:.006}),-.22+i*.09,1.46,0,cab)}
 if(cfg.vibe==='big'){const cab=new THREE.Group();R_(cab,3.45,0,-2.75);at(part(BX(.5,1.1,.45),0xd8dce2,{ol:.012}),0,.55,0,cab);for(let i=0;i<3;i++)at(new THREE.Mesh(BX(.14,.02,.02),toon(0x777777)),0,.9-i*.34,.23,cab)}
};
/* ---------- extra workplace backgrounds ---------- */
const cTex=(w,h,draw)=>{const c=cvs(w,h),x=c.getContext('2d');draw(x,w,h);return ctex(c)};
const noteTex=(lines,bg='#fffbe8',fg='#1b1b1b',w=256,h=300,head)=>cTex(w,h,(x)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);let y=20;if(head){x.fillStyle=head[1];x.fillRect(0,0,w,58);x.fillStyle='#fff';x.font='800 32px '+FONT;x.textAlign='center';x.fillText(head[0],w/2,41);y=66}x.textAlign='left';x.fillStyle=fg;x.font='700 22px '+FONT;lines.forEach((l,i)=>x.fillText(l,16,y+28+i*34))});
function bottle(col,h=.16,r=.03){const g=new THREE.Group();at(part(CY(r,r,h,10),col,{ol:.005}),0,h/2,0,g);at(part(CY(r*.45,r*.7,h*.25,8),col,{ol:.004}),0,h+h*.1,0,g);at(new THREE.Mesh(CY(r*.5,r*.5,.02,8),toon(0xffffff)),0,h*1.27,0,g);return g}
function stool(c=0x6b4a33){const g=new THREE.Group();at(part(CY(.17,.17,.05,16),c,{ol:.008}),0,.62,0,g);for(let i=0;i<3;i++){const l=part(CY(.018,.018,.62,6),0x2b2b2b,{ol:0});l.rotation.z=Math.cos(i*2.1)*.12;l.rotation.x=Math.sin(i*2.1)*.12;at(l,Math.cos(i*2.1)*.1,.31,Math.sin(i*2.1)*.1,g)}return g}
function steamPuff(p){const b=new THREE.Mesh(SP(.03,6,4),basic(0xffffff,{transparent:true,opacity:.5}));b.position.copy(p);S.add(b);let a=0;addFx(b,d=>{a+=d;b.position.y+=d*.35;b.position.x+=Math.sin(a*5)*.003;b.scale.setScalar(1+a*1.5);b.material.opacity=.5*(1-a/1.6);if(a<1.6)return true;S.remove(b);return false})}
let steamers=[];
function counterRun(R_,x0,x1,z,o={}){const w=x1-x0,cx=(x0+x1)/2,d=o.d||.6,h=o.h||.9;
 const base=R_(part(BX(w,h,d),o.col||0xf3efe6,{ol:.012}),cx,h/2,z);base.receiveShadow=true;
 const n=Math.max(1,Math.round(w/.6));for(let i=0;i<n;i++){at(part(BX(w/n-.04,h-.14,.02),o.door||0xffffff,{ol:.006}),x0+(i+.5)*w/n,h/2,z+d/2+.01,room);at(new THREE.Mesh(BX(.12,.02,.02),toon(0x888888)),x0+(i+.5)*w/n,h-.16,z+d/2+.03,room)}
 const top=R_(part(BX(w+.06,.05,d+.06),o.top||0x8a8f96,{ol:.01}),cx,h+.025,z);top.receiveShadow=true;return h+.05}

/* ===== 탕비실 ===== */
SETS.pantry=(v,R_)=>{purifier=null;steamers=[];
 const Y=counterRun(R_,-.55,3.7,-2.88,{col:0xe9eef0,door:0xf7f9fa,top:0x9aa1a8});
 // upper cabinets
 R_(part(BX(2.5,.62,.34),0xf7f9fa,{ol:.012}),2.45,2.15,-3.0);{const pn_=R_(plane(.62,.42,cTex(300,204,(x,w,h)=>{x.fillStyle='#fff3a8';x.fillRect(0,0,w,h);x.textAlign='center';x.fillStyle='#c0392b';x.font='900 34px '+FONT;x.fillText('믹스커피 숨긴 분',w/2,58);x.fillText('자수하세요 ☕',w/2,104);x.fillStyle='#333';x.font='700 22px '+FONT;x.fillText('(CCTV 다 봤음)',w/2,150);x.fillText('- 총무팀 -',w/2,184)})),3.05,2.15,-2.825);pn_.rotation.z=-.05}for(let i=0;i<4;i++)at(new THREE.Mesh(BX(.02,.12,.02),toon(0x888888)),1.45+i*.62,1.95,-2.82,room);
 // coffee machine
 const cm=new THREE.Group();R_(cm,.15,Y,-2.85);
 at(part(BX(.46,.56,.42),0x2b2b2b,{ol:.012}),0,.28,0,cm);at(part(BX(.48,.05,.44),0xc9ced4,{ol:.008}),0,.58,0,cm);
 at(part(BX(.3,.08,.16),0x1b1b1b,{ol:.008}),0,.3,.25,cm);at(part(CY(.035,.035,.06,10),0xc9ced4,{ol:.005}),0,.24,.27,cm);
 at(part(BX(.34,.03,.2),0x777b80,{ol:.006}),0,.03,.24,cm);const cup=at(part(CY(.045,.035,.09,12),0xffffff,{ol:.006}),0,.09,.27,cm);
 at(plane(.26,.1,textTex(['아메리카노 ▶'],256,96,'#0f2a1c','#53f29a','800 38px '+FONT)),0,.46,.212,cm);
 [-.15,.15].forEach(px=>at(new THREE.Mesh(SP(.022,8,6),basic(0xff6a3d)),px,.37,.215,cm));
 steamers.push(()=>cm.localToWorld(new V3(0,.18,.27)));
 // capsule tower + paper cups
 const ct=new THREE.Group();R_(ct,.62,Y,-2.85);for(let i=0;i<6;i++)at(part(CY(.04,.04,.03,10),[0xc0392b,0xd4a017,0x2f6fd6,0x6b3f2a,0x8e44ad,0x16a085][i],{ol:.004}),0,.03+i*.045,0,ct);at(part(CY(.012,.012,.3,6),0x999999,{ol:0}),0,.15,-.06,ct);
 for(let k=0;k<2;k++){const st=new THREE.Group();R_(st,.85+k*.12,Y,-2.75);for(let i=0;i<5;i++)at(part(CY(.045,.036,.08,10),k?0xf3e6c4:0xffffff,{ol:.004}),0,.04+i*.03,0,st)}
 // microwave + note
 const mw=new THREE.Group();R_(mw,1.45,Y,-2.88);at(part(BX(.56,.32,.38),0xf2f2f2,{ol:.012}),0,.16,0,mw);at(part(BX(.36,.24,.02),0x1d2630,{ol:.006}),-.07,.16,.2,mw);at(part(BX(.12,.24,.02),0xd8dce0,{ol:.004}),.2,.16,.2,mw);
 for(let i=0;i<6;i++)at(new THREE.Mesh(BX(.025,.018,.01),toon(0x555555)),.17+(i%2)*.05,.24-Math.floor(i/2)*.04,.215,mw);
 const pn=at(plane(.17,.17,noteTex(['생선','데우지','마세요!!'],'#ffe066','#c0392b',160,160)),-.07,.2,.215,mw);pn.rotation.z=.12;
 // snack basket
 const sb=new THREE.Group();R_(sb,2.15,Y,-2.85);at(part(BX(.5,.14,.32),0xc99a5c,{ol:.008}),0,.07,0,sb);
 for(let i=0;i<9;i++){const p=part(BX(.09,.12,.04),[0xff6f61,0xffd23f,0x2f6fd6,0x3fcf7c,0xff9fb3,0x8e44ad][i%6],{ol:.004});at(p,-.18+(i%5)*.09,.15+Math.floor(i/5)*.05,rnd(-.08,.08),sb).rotation.set(rnd(-.4,.4),rnd(-.5,.5),rnd(-.3,.3))}
 at(plane(.3,.09,textTex(['간식 1인 1개 ♥'],256,76,'#ffffff','#e8251a','800 32px '+FONT)),0,.07,.17,sb);
 // sink + faucet + dish rack
 const sk=new THREE.Group();R_(sk,3.05,Y,-2.85);at(new THREE.Mesh(BX(.6,.012,.38),toon(0x6e767e)),0,.002,0,sk);
 const fa=part(new THREE.TorusGeometry(.09,.016,6,14,Math.PI),0xd0d5da,{ol:.004});at(fa,0,.2,-.14,sk);at(part(CY(.016,.016,.2,6),0xd0d5da,{ol:.004}),-.09,.1,-.14,sk);
 const dr=new THREE.Group();at(dr,.45,0,0,sk);at(part(BX(.3,.04,.26),0x9aa1a8,{ol:.004}),0,.02,0,dr);[0xffffff,0xff9fb3,0x7fb2e6].forEach((c,i)=>{const m=mug(c);m.rotation.x=-.5;at(m,-.09+i*.09,.06,0,dr)});
 // rules poster + fridge
 R_(plane(.5,.62,noteTex(['1. 쓴 컵은 바로 설거지','2. 간식 독점 금지','3. 원두 다 쓰면 채우기','4. 냉장고 음식 이름쓰기','- 총무팀 -'],'#ffffff','#333',300,372,['탕비실 이용수칙','#2f9e5b'])),-.25,1.85,-3.15);
 const fr=new THREE.Group();R_(fr,-1.0,0,-2.82);at(part(BX(.72,1.86,.64),0xdfe3e8,{ol:.014}),0,.93,0,fr);at(new THREE.Mesh(BX(.7,.012,.01),toon(0xaab0b6)),0,1.25,.325,fr);
 [1.55,.85].forEach(hy=>at(part(BX(.03,.3,.04),0x9aa1a8,{ol:.004}),.28,hy,.34,fr));
 const fn=at(plane(.26,.2,noteTex(['이름 없는 음식','금요일 폐기!'],'#fff','#e8251a',200,150)),-.12,1.5,.325,fr);fn.rotation.z=-.06;
 [[0xff6f61,-.2,1.05],[0xffd23f,.05,1.12],[0x3fcf7c,-.05,.95]].forEach(([c,mx,my])=>at(part(CY(.025,.025,.015,10),c,{ol:.003}),mx,my,.33,fr).rotation.x=Math.PI/2);
 // recycle bins
 const rb=new THREE.Group();R_(rb,-1.75,0,-2.2);[[0x2f6fd6,'종이'],[0xffd23f,'플라'],[0x3fcf7c,'캔']].forEach(([c,t],i)=>{at(part(BX(.26,.5,.3),c,{ol:.01}),i*.29,.25,0,rb);at(plane(.2,.08,textTex([t],128,52,'#ffffff','#1b1b1b','800 30px '+FONT)),i*.29,.38,.155,rb)});
 // round table with cup noodles
 const tb=new THREE.Group();R_(tb,-2.15,0,-.95);at(part(CY(.48,.48,.05,28),0xffffff,{ol:.012}),0,.74,0,tb).receiveShadow=true;at(part(CY(.05,.05,.7,10),0x555555,{ol:.006}),0,.37,0,tb);at(part(CY(.26,.28,.04,20),0x555555,{ol:.006}),0,.02,0,tb);
 const nd=new THREE.Group();at(nd,.12,.77,.08,tb);at(part(CY(.09,.065,.13,16),0xffffff,{ol:.006}),0,.065,0,nd);at(new THREE.Mesh(CY(.091,.08,.04,16),toon(0xe8251a)),0,.08,0,nd);const lid=at(part(CY(.095,.095,.008,16),0xf3f0e8,{ol:.004}),0,.135,-.03,nd);lid.rotation.x=-.5;
 const chs=new THREE.Mesh(CY(.006,.006,.24,5),toon(0xc99a5c));chs.rotation.z=1.2;chs.position.set(.02,.2,0);nd.add(chs);steamers.push(()=>nd.localToWorld(new V3(0,.18,0)));
 at(mug(0x2f6fd6),-.2,.77,-.1,tb);at(part(BX(.14,.02,.2),0xffd23f,{ol:.004}),-.1,.775,.18,tb).rotation.y=.6;
 [[-.62,.2],[.15,.62]].forEach(([sx,sz])=>at(stool(0xff8a3d),sx,0,sz,tb));
 // purifier (bubbles + water weapon flavour)
 purifier=new THREE.Group();R_(purifier,2.95,0,-1.9);purifier.rotation.y=-.5;at(part(BX(.42,1.0,.38),0xf4f6f8,{ol:.014}),0,.5,0,purifier);at(part(BX(.32,.03,.14),0xb9c2cc,{ol:.006}),0,.56,.18,purifier);
 [[-.07,0x3a8fe6],[.07,0xe8251a]].forEach(([tx,c])=>at(part(BX(.05,.06,.05),c,{ol:.006}),tx,.74,.22,purifier));at(part(CY(.17,.17,.42,20),0x9fd6ff,{ol:.012,mo:{transparent:true,opacity:.85}}),0,1.24,0,purifier);at(part(CY(.07,.07,.06,12),0x2f6fd6,{ol:.008}),0,1.0,0,purifier);
 // plant + coworkers chatting
 const pg=new THREE.Group();R_(pg,3.55,0,-1.05);plantBig(pg,.9);
 [[-1.25,0x2f6fd6,0x2a1a10,0,-2.05,.3,'mug'],[1.05,0xff8fb1,0x5b3a1c,1,-2.2,-.2,'cup'],[1.65,0x2f9e5b,0x1b1b1b,0,-2.1,-.4,'phone']].forEach(([x,sh,hc,f,z,ry,hold],i)=>npcs.push(mkNpc(x,sh,hc,f,i,{z,ry,legs:1,hold})));
};

/* ===== 매장 (카페) ===== */
SETS.cafe=(v,R_)=>{purifier=null;steamers=[];
 // menu board
 R_(part(BX(2.3,1.0,.06),0x5a3a22,{ol:.014,sh:false}),1.55,2.35,-3.14);
 R_(plane(2.18,.88,cTex(640,256,(x,w,h)=>{x.fillStyle='#1f2a26';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='400 46px '+FONT;x.textAlign='left';x.fillText('MENU',24,54);x.fillStyle='#ffd23f';x.font='800 24px '+FONT;x.fillText('오늘도 웃으며 ♥',170,52);
  x.font='700 27px '+FONT;[['아메리카노','4,500'],['퇴사라떼','5,000'],['바닐라라떼','5,500'],['야근 4샷','6,800'],['딸기스무디','6,300'],['월요병 처방','∞']].forEach(([n,p],i)=>{const cx=24+(i%2)*310,cy=104+Math.floor(i/2)*48;x.fillStyle='#f4efe6';x.fillText(n,cx,cy);x.fillStyle='#9fe0c8';x.textAlign='right';x.fillText(p,cx+280,cy);x.textAlign='left'})})),1.55,2.35,-3.1);
 // shelf with syrups and cups
 R_(part(BX(2.4,.05,.24),0x7a5232,{ol:.008}),1.55,1.62,-3.06);for(let i=0;i<9;i++)R_(bottle([0xc0392b,0xd4a017,0x6b3f2a,0x8e44ad,0x16a085,0xe67e22][i%6],.2,.035),.5+i*.24,1.645,-3.03);
 // order number + staff notice
 const n=R_(part(BX(.9,.36,.06),0x1b1b1b,{ol:.012,sh:false}),-.7,2.86,-3.16);at(plane(.84,.3,textTex(['딩동 047번'],256,90,'#111','#ff4b3b','800 44px '+FONT)),0,0,.035,n);
 R_(plane(.62,.42,noteTex(['직원도 누군가의','소중한 가족입니다','반말·폭언 시 응대가','중단될 수 있어요 🙂'],'#fff7e8','#5a3a22',300,204)),-.7,2.0,-3.14);
 {const sg=new THREE.Group();R_(sg,-2.72,1.83,-3.085);sg.rotation.z=.03;at(plane(.6,.83,cTex(272,376,(x,w,h)=>{x.fillStyle='#fff7e8';x.fillRect(0,0,w,h);x.fillStyle='#e8251a';x.fillRect(0,0,w,70);x.fillStyle='#fff';x.font='900 40px '+FONT;x.textAlign='center';x.fillText('알바 구함',w/2,50);
  x.fillStyle='#3a2414';x.font='800 29px '+FONT;['멘탈 강한 분','진상 응대 가능자','우대합니다','',].forEach((l,i)=>x.fillText(l,w/2,122+i*44));x.fillStyle='#e8251a';x.font='900 30px '+FONT;x.fillText('시급: 영혼 포함',w/2,300);x.fillStyle='#8a6a4a';x.font='700 20px '+FONT;x.fillText('※ 웃는 얼굴 필수 🙂',w/2,346)})),0,0,0,sg);[[-.27,.39],[.27,.39]].forEach(([tx,ty])=>{const t_=at(plane(.12,.04,null,{color:0xf3e6b0,transparent:true,opacity:.85}),tx,ty,.003,sg);t_.rotation.z=tx>0?-.6:.6})}
 R_(plane(1.3,.5,cTex(520,200,(x,w,h)=>{x.fillStyle='#1f2a26';x.fillRect(0,0,w,h);x.strokeStyle='#ffd23f';x.lineWidth=6;x.strokeRect(9,9,w-18,h-18);x.textAlign='center';x.fillStyle='#fff';x.font='900 44px '+FONT;x.fillText('카공 5시간째?',w/2,70);x.fillText('리필은 유료예요 ☕',w/2,122);x.fillStyle='#9fe0c8';x.font='700 24px '+FONT;x.fillText('와이파이 비번: 주문하면 알려줌',w/2,168)})),1.8,.6,-2.065);
 {const ab=new THREE.Group();R_(ab,2.55,0,-1.45);ab.rotation.y=-.35;[-1,1].forEach(s_=>{const l=part(BX(.04,.95,.04),0x6b4a33,{ol:0});l.rotation.x=s_*.16;at(l,-.29,.46,s_*.07,ab);const r=part(BX(.04,.95,.04),0x6b4a33,{ol:0});r.rotation.x=s_*.16;at(r,.29,.46,s_*.07,ab)});
  const bd=at(part(BX(.62,.82,.03),0x6b4a33,{ol:.01}),0,.5,.075,ab);bd.rotation.x=-.16;const bp=at(plane(.56,.76,cTex(240,326,(x,w,h)=>{x.fillStyle='#22302a';x.fillRect(0,0,w,h);x.textAlign='center';x.fillStyle='#ffd23f';x.font='900 30px '+FONT;x.fillText('오늘의 추천',w/2,46);x.fillStyle='#fff';x.font='800 30px '+FONT;['얼죽아','(영하 40도)','','사장님 기분','좋음 ☀️'].forEach((l,i)=>x.fillText(l,w/2,104+i*42));x.fillStyle='#ff8fb1';x.font='700 20px '+FONT;x.fillText('※ 내일은 모름',w/2,312)})),0,.5,.092,ab);bp.rotation.x=-.16}
 // counter
 const cz=-2.35,x0=-.35,x1=3.75,w=x1-x0,cx=(x0+x1)/2;
 R_(part(BX(w,1.0,.55),0x8a5a3a,{ol:.014}),cx,.5,cz).receiveShadow=true;for(let i=0;i<Math.round(w/.18);i++)R_(new THREE.Mesh(BX(.012,.9,.01),toon(0x6b4228)),x0+.09+i*.18,.5,cz+.28);
 const Y=1.05;R_(part(BX(w+.08,.05,.62),0xf2ede4,{ol:.01}),cx,1.025,cz);
 // POS + bells
 const pos=new THREE.Group();R_(pos,.15,Y,cz);at(part(BX(.06,.2,.06),0x333333,{ol:.004}),0,.1,0,pos);const sc=at(part(BX(.36,.24,.03),0x1b1b1b,{ol:.006}),0,.26,.02,pos);sc.rotation.x=-.3;
 at(plane(.32,.2,textTex(['주문 대기','37건'],256,160,'#0d1b2a','#ff6a5e','800 44px '+FONT)),0,.262,.04,pos).rotation.x=-.3;
 for(let i=0;i<5;i++)R_(part(CY(.05,.05,.03,12),[0xe8251a,0x2f6fd6][i%2],{ol:.004}),.55,Y+.015+i*.032,cz+.1);
 // espresso machine
 const em=new THREE.Group();R_(em,1.45,Y,cz-.05);at(part(BX(.9,.42,.42),0xd8dde2,{ol:.012}),0,.21,0,em);at(part(BX(.92,.05,.44),0xb03a2e,{ol:.008}),0,.44,0,em);
 [-.22,.22].forEach(gx=>{at(part(CY(.05,.04,.08,10),0x2b2b2b,{ol:.005}),gx,.16,.24,em);at(part(BX(.06,.03,.16),0x2b2b2b,{ol:.004}),gx,.13,.32,em);at(part(CY(.04,.032,.07,10),0xffffff,{ol:.004}),gx,.035,.24,em);steamers.push(()=>em.localToWorld(new V3(gx,.12,.25)))});
 const wand=part(CY(.01,.01,.22,6),0xc9ced4,{ol:0});wand.rotation.z=.4;at(wand,.4,.15,.22,em);
 for(let i=0;i<6;i++)at(part(CY(.04,.032,.07,10),0xffffff,{ol:.004}),-.3+i*.12,.5,0,em);
 [-.1,0,.1].forEach(bx=>at(new THREE.Mesh(SP(.018,8,6),basic(0x53f29a)),bx,.33,.215,em));
 // cake display case
 const cs=new THREE.Group();R_(cs,2.75,Y,cz);at(part(BX(.8,.05,.46),0x5a3a22,{ol:.006}),0,.025,0,cs);
 const gl=new THREE.Mesh(BX(.8,.42,.46),basic(0xdff4ff,{transparent:true,opacity:.22,depthWrite:false}));gl.position.y=.26;cs.add(gl);const eg=new THREE.LineSegments(new THREE.EdgesGeometry(BX(.8,.42,.46)),new THREE.LineBasicMaterial({color:0x5a3a22}));eg.position.y=.26;cs.add(eg);
 [[-.24,0xfff1e6,0xff6f8a],[0,0x6b3f2a,0xffffff],[.24,0xfff6d6,0xffd23f]].forEach(([kx,c,t])=>{at(part(new THREE.CylinderGeometry(.09,.09,.1,16,1,false,0,Math.PI*1.6),c,{ol:.005}),kx,.1,0,cs);at(part(SP(.025,8,6),t,{ol:.003}),kx,.17,0,cs)});
 // tip-less "thanks" + straw holder
 R_(part(CY(.05,.05,.16,10),0xc9ced4,{ol:.004}),3.45,Y+.08,cz);for(let i=0;i<6;i++){const s_=new THREE.Mesh(CY(.005,.005,.24,4),toon([0xe8251a,0xffffff,0x3fcf7c][i%3]));s_.position.set(3.45+rnd(-.03,.03),Y+.2,cz+rnd(-.03,.03));s_.rotation.z=rnd(-.2,.2);room.add(s_)}
 // pendant lights
 [.45,1.55,2.65].forEach(px=>{R_(new THREE.Mesh(CY(.004,.004,1.1,4),toon(0x222222)),px,3.75,-2.3);R_(part(new THREE.ConeGeometry(.16,.18,18,1,true),0x1f3b2c,{ol:.008}),px,3.15,-2.3);R_(new THREE.Mesh(SP(.06,10,8),basic(0xfff2b0)),px,3.06,-2.3)});
 // customer table (카공족)
 const tb=new THREE.Group();R_(tb,-2.15,0,-.95);tb.rotation.y=.3;at(part(BX(1.1,.05,.7),0xc99a5c,{ol:.012}),0,.74,0,tb).receiveShadow=true;for(const [lx,lz] of [[-.48,-.3],[.48,-.3],[-.48,.3],[.48,.3]])at(part(CY(.025,.025,.72,6),0x2b2b2b,{ol:0}),lx,.36,lz,tb);
 const lp=new THREE.Group();at(lp,-.1,.765,0,tb);at(part(BX(.42,.02,.3),0xb9c2cc,{ol:.005}),0,0,0,lp);const scr_=at(part(BX(.42,.28,.015),0xb9c2cc,{ol:.005}),0,.14,-.15,lp);scr_.rotation.x=-.2;at(plane(.38,.24,screenTex('sheet')),0,.14,-.14,lp).rotation.x=-.2;
 for(let i=0;i<4;i++)at(part(CY(.04,.03,.12,10),i===3?0xffffff:0xf3e6c4,{ol:.004}),.25+(i%2)*.09,.82,-.1+Math.floor(i/2)*.12,tb);
 at(plane(.3,.12,textTex(['카공 5시간째'],256,100,'#fffbe8','#e8251a','800 36px '+FONT)),.32,.85,.25,tb).rotation.x=-1;
 for(const [sx,sz,ry] of [[-.2,.62,Math.PI],[.75,0,-Math.PI/2]]){const c=new THREE.Group();at(c,sx,0,sz,tb);c.rotation.y=ry;at(part(BX(.38,.04,.38),0x6b4a33,{ol:.008}),0,.45,0,c);at(part(BX(.38,.42,.04),0x6b4a33,{ol:.008}),0,.68,-.17,c);for(const [lx,lz] of [[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])at(new THREE.Mesh(CY(.018,.018,.45,5),toon(0x2b2b2b)),lx,.22,lz,c)}
 const pg=new THREE.Group();R_(pg,3.5,0,-.9);plantBig(pg,.95);
 // baristas behind counter + customer in line
 [[.95,0xf2f2f2,0x2a1a10,0,'pitcher'],[2.2,0xf2f2f2,0x5b3a1c,1,'cup']].forEach(([x,sh,hc,f,hold],i)=>npcs.push(mkNpc(x,sh,hc,f,i,{z:-2.85,apron:0x1f5c3a,hold})));
 npcs.push(mkNpc(-1.3,0xff8a3d,0x1b1b1b,0,2,{z:-1.75,ry:.5,legs:1,pa:0x3a4a6a,hold:'phone'}));
};

/* ===== 회의실 ===== */
SETS.meet=(v,R_)=>{purifier=null;steamers=[];
 // big screen with slide
 R_(part(BX(2.1,1.22,.07),0x1b1b1b,{ol:.014,sh:false}),1.45,2.25,-3.13);
 R_(plane(2.0,1.12,cTex(640,360,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#2f6fd6';x.fillRect(0,0,w,66);x.fillStyle='#fff';x.font='900 40px '+FONT;x.textAlign='right';x.fillText('전략 회의 (14차)',w-22,48);
  x.fillStyle='#1b1b1b';x.font='800 38px '+FONT;x.fillText('오늘 안건:',w-22,126);x.fillStyle='#e8251a';x.font='900 44px '+FONT;x.fillText('회의를 줄이는 회의',w-22,182);
  x.fillStyle='#555';x.font='800 30px '+FONT;x.fillText('(예상 소요: 3시간)',w-22,232);x.fillStyle='#e8251a';x.font='900 34px '+FONT;x.fillText('질문 있으신 분? (없죠?)',w-22,328)})),1.45,2.25,-3.085);
 // "회의 중" sign + whiteboard wall strip
 R_(part(BX(.62,.22,.04),0xe8251a,{ol:.01,sh:false}),-.55,2.95,-3.15);R_(plane(.56,.18,textTex(['회의 중'],224,72,'#e8251a','#ffffff','800 40px '+FONT)),-.55,2.95,-3.125);
 {const rn=R_(plane(.92,1.1,cTex(300,360,(x,w,h)=>{x.fillStyle='#fffbe8';x.fillRect(0,0,w,h);x.fillStyle='#e8251a';x.fillRect(0,0,w,76);x.fillStyle='#fff';x.font='900 46px '+FONT;x.textAlign='center';x.fillText('회의 규칙',w/2,55);
  x.fillStyle='#1b1b1b';x.font='900 40px '+FONT;['결론 먼저!','1시간 이내!'].forEach((l,i)=>x.fillText(l,w/2,140+i*58));x.strokeStyle='#e8251a';x.lineWidth=6;[[128,108],[186,120]].forEach(([y,hw])=>{x.beginPath();x.moveTo(w/2-hw,y);x.lineTo(w/2+hw,y);x.stroke()});
  x.fillStyle='#e8251a';x.font='900 36px '+FONT;x.fillText('지켜진 적 없음',w/2,282);x.fillStyle='#777';x.font='800 24px '+FONT;x.fillText('- 경영지원팀 -',w/2,334)})),3.12,2.2,-3.14);rn.rotation.z=-.03}
 // long table + chairs + attendees
 const tg=new THREE.Group();R_(tg,.75,0,-2.05);const tl=at(part(BX(3.7,.06,1.0),0xf4f2ee,{ol:.014}),0,.75,0,tg);tl.receiveShadow=true;
 at(part(BX(3.5,.62,.06),0x8a6a4a,{ol:.01}),0,.42,.38,tg);[-1.7,1.7].forEach(lx=>at(part(BX(.06,.72,.9),0x8a6a4a,{ol:.008}),lx,.37,0,tg));
 const cp=at(part(new THREE.CylinderGeometry(.14,.18,.05,3),0x2b2b2b,{ol:.006}),0,.79,0,tg);
 const lap=(lx,lz,ry)=>{const g=new THREE.Group();at(g,lx,.78,lz,tg);g.rotation.y=ry;at(part(BX(.36,.015,.25),0x9aa3ad,{ol:.004}),0,0,0,g);const s_=at(part(BX(.36,.24,.012),0x9aa3ad,{ol:.004}),0,.12,-.12,g);s_.rotation.x=-.25;at(plane(.33,.21,screenTex(Math.random()<.5?'sheet':'mail')),0,.12,-.11,g).rotation.x=-.25};
 lap(-1.2,-.2,0);lap(.2,-.22,0);lap(1.25,-.2,0);
 for(let i=0;i<5;i++)at(part(CY(.035,.035,.18,10),0xbfe6ff,{ol:.004,mo:{transparent:true,opacity:.8}}),-1.5+i*.75,.87,.25,tg);
 for(let i=0;i<4;i++)at(part(BX(.21,.006,.3),0xffffff,{ol:.002}),-.9+i*.6,.785,.2,tg).rotation.y=rnd(-.4,.4);
 for(let i=0;i<4;i++){const c=chair(0x2b2b2b);at(c,-1.35+i*.9,0,-.72,tg);c.rotation.y=0}
 [[-.6,0x2f6fd6,0x2a1a10,0,'paper'],[.3,0xff8fb1,0x5b3a1c,1,'mug'],[1.2,0x2f9e5b,0x1b1b1b,0,'phone']].forEach(([x,sh,hc,f,hold],i)=>npcs.push(mkNpc(x+.75,sh,hc,f,i,{z:-2.7,hold})));
 // flipchart easel (left front)
 const fc=new THREE.Group();R_(fc,-2.2,0,-1.0);fc.rotation.y=.4;[-1,1].forEach(s_=>{const l=part(CY(.02,.02,1.8,6),0x6b4a33,{ol:0});l.rotation.z=s_*.08;l.rotation.x=-.12;at(l,s_*.32,.9,0,fc)});
 at(part(BX(.72,.9,.02),0xffffff,{ol:.008}),0,1.25,.06,fc);at(plane(.68,.86,cTex(340,430,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.textAlign='left';x.fillStyle='#e8251a';x.font='900 40px '+FONT;x.fillText('회의 결론',18,52);x.fillRect(18,64,200,5);
  x.fillStyle='#1d4fb0';x.font='800 31px '+FONT;['✔ 결론: 없음','✔ 다음 회의 잡음','✔ 회의 준비 회의'].forEach((l,i)=>x.fillText(l,18,118+i*50));
  x.fillStyle='#1b1b1b';x.font='800 29px '+FONT;x.fillText('회의하느라',22,300);x.fillText('일할 시간 없음 😇',22,340);x.strokeStyle='#e8251a';x.lineWidth=4;x.beginPath();x.ellipse(160,318,150,54,-.04,0,7);x.stroke();
  x.fillStyle='#8a8a8a';x.font='700 22px '+FONT;x.fillText('(회의 2시간째)',18,404)})),0,1.25,.072,fc);
 const pg=new THREE.Group();R_(pg,3.3,0,-.9);plantBig(pg,1.1);
};

/* ===== 편의점 ===== */
SETS.cvs=(v,R_)=>{purifier=null;steamers=[];
 // top banner
 R_(part(BX(4.2,.32,.05),0x2f6fd6,{ol:.01,sh:false}),1.55,3.05,-3.14);R_(plane(4.1,.26,cTex(1024,64,(x,w,h)=>{x.fillStyle='#2f6fd6';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='800 40px '+FONT;x.textAlign='center';x.fillText('24시간 영업 · 알바도 사람입니다 · 반말 사절',w/2,46)})),1.55,3.05,-3.11);
 {const ns=(tx,ty,rz,draw)=>{const p=R_(plane(.9,.5,cTex(320,178,draw)),tx,ty,-3.135);p.rotation.z=rz};
  {const p=R_(plane(.72,.4,cTex(320,178,(x,w,h)=>{x.fillStyle='#fffbe8';x.fillRect(0,0,w,h);x.fillStyle='#e8251a';x.fillRect(0,0,w,46);x.fillStyle='#fff';x.font='900 30px '+FONT;x.textAlign='center';x.fillText('야간 알바 구함',w/2,34);x.fillStyle='#1b1b1b';x.font='800 25px '+FONT;x.fillText('멘탈 강한 분 우대',w/2,90);x.fillText('진상 = 경력 인정 🙂',w/2,132)})),-2.72,1.62,-3.085);p.rotation.z=-.04}
  ns(2.75,2.5,.03,(x,w,h)=>{x.fillStyle='#1b1b1b';x.fillRect(0,0,w,h);x.fillStyle='#ffd23f';x.fillRect(8,8,w-16,h-16);x.fillStyle='#1b1b1b';x.font='900 32px '+FONT;x.textAlign='center';x.fillText('📹 CCTV 녹화 중',w/2,64);x.font='800 24px '+FONT;x.fillText('반말하면 반말로 응대함',w/2,118)})}
 // drink fridge wall
 const fw=new THREE.Group();R_(fw,1.9,0,-2.85);const W_=3.4;at(part(BX(W_,2.2,.06),0xdfe3e8,{ol:.012}),0,1.1,-.22,fw);[-1,1].forEach(sd=>at(part(BX(.06,2.2,.5),0xdfe3e8,{ol:.01}),sd*(W_/2-.03),1.1,0,fw));at(part(BX(W_,.12,.5),0xdfe3e8,{ol:.01}),0,2.16,0,fw);at(part(BX(W_,.12,.5),0x9aa1a8,{ol:.01}),0,.06,0,fw);
 at(new THREE.Mesh(BX(W_-.1,2.0,.02),basic(0xeaf6ff)),0,1.1,-.18,fw);
 const cols=[0xe8251a,0x2f6fd6,0x3fcf7c,0xffd23f,0xff8a3d,0xffffff,0x8e44ad,0x16a085,0x6b3f2a];
 for(let r=0;r<5;r++){at(new THREE.Mesh(BX(W_-.1,.02,.3),toon(0xb9c2cc)),0,.22+r*.4,.08,fw);for(let k=0;k<20;k++){const b=bottle(cols[(k*7+r*3)%cols.length],.2+((k+r)%3)*.03,.032);at(b,-W_/2+.15+k*.162,.23+r*.4,.12,fw)}}
 const gl=new THREE.Mesh(BX(W_-.1,2.0,.02),basic(0xdff4ff,{transparent:true,opacity:.18,depthWrite:false}));gl.position.set(0,1.1,.26);fw.add(gl);
 for(let i=1;i<5;i++)at(part(BX(.03,2.0,.03),0xc9ced4,{ol:.004}),-W_/2+i*W_/5,1.1,.27,fw);
 for(let i=0;i<5;i++)at(part(BX(.025,.5,.035),0x9aa1a8,{ol:.003}),-W_/2+(i+.85)*W_/5,1.2,.3,fw);
 [[-1.1,'1+1'],[.4,'2+1'],[1.2,'NEW']].forEach(([px,t])=>{const tg=at(plane(.26,.16,textTex([t],160,96,'#ffd23f','#e8251a','900 54px '+FONT)),px,2.08,.29,fw);tg.rotation.z=rnd(-.15,.15)});
 // counter with POS, hot bar steamer, gum rack
 const cz=-2.2;R_(part(BX(1.6,1.0,.6),0xf4f6f8,{ol:.014}),-1.05,.5,cz).receiveShadow=true;R_(part(BX(1.62,.04,.08),0x2f6fd6,{ol:0}),-1.05,.75,cz+.3);R_(part(BX(1.66,.05,.66),0x9aa1a8,{ol:.01}),-1.05,1.025,cz);
 const pos=new THREE.Group();R_(pos,-1.5,1.05,cz);at(part(BX(.34,.1,.26),0x2b2b2b,{ol:.006}),0,.05,0,pos);const sc=at(part(BX(.3,.2,.03),0x1b1b1b,{ol:.006}),0,.22,-.05,pos);sc.rotation.x=-.3;at(plane(.27,.17,textTex(['봉투 필요하세요?'],256,160,'#0d1b2a','#9fe0c8','800 30px '+FONT)),0,.222,-.03,pos).rotation.x=-.3;
 const hb=new THREE.Group();R_(hb,-.72,1.05,cz-.05);at(part(BX(.5,.32,.32),0xc9ced4,{ol:.01}),0,.16,0,hb);const hg=new THREE.Mesh(BX(.44,.24,.02),basic(0xfff2c0,{transparent:true,opacity:.5}));hg.position.set(0,.17,.165);hb.add(hg);
 for(let i=0;i<4;i++){const s_=part(CY(.025,.025,.2,8),0xc0602a,{ol:.003});s_.rotation.z=Math.PI/2;at(s_,0,.08+i*.05,.0,hb)}at(plane(.3,.07,textTex(['따끈한 핫바'],192,48,'#e8251a','#ffffff','800 28px '+FONT)),0,.36,.165,hb);steamers.push(()=>hb.localToWorld(new V3(0,.36,0)));
 const gr=new THREE.Group();R_(gr,-.4,1.05,cz+.15);for(let i=0;i<8;i++)at(part(BX(.07,.04,.1),cols[i],{ol:.003}),-.14+(i%4)*.09,.03+Math.floor(i/4)*.05,0,gr);
 // snack gondola (left front)
 const gd=new THREE.Group();R_(gd,-2.45,0,-.75);gd.rotation.y=.45;at(part(BX(1.4,1.3,.5),0xe9edf0,{ol:.012}),0,.65,-.05,gd);
 for(let r=0;r<3;r++){at(part(BX(1.42,.04,.56),0xb9c2cc,{ol:.004}),0,.3+r*.4,0,gd);for(let k=0;k<9;k++){const sn=part(r===1?CY(.06,.06,.18,10):BX(.13,.2,.06),cols[(k*5+r)%cols.length],{ol:.004});at(sn,-.6+k*.15,.42+r*.4,.18,gd).rotation.z=rnd(-.08,.08)}}
 at(plane(.75,.14,textTex(['과자 2+1 · 월급 1+0'],384,72,'#e8251a','#ffffff','800 38px '+FONT)),0,1.42,.2,gd);
 // ATM-ish delivery box + mop bucket
 const bx=R_(part(BX(.5,.4,.4),0xc99a5c,{ol:.01}),3.35,.2,-1.4);bx.rotation.y=.3;R_(plane(.36,.12,textTex(['택배 보관'],192,64,'#fff','#1b1b1b','800 30px '+FONT)),3.35,.3,-1.19).rotation.y=.3;
 const mb=new THREE.Group();R_(mb,-.35,0,-1.5);at(part(CY(.16,.13,.3,14),0xffd23f,{ol:.008}),0,.15,0,mb);const mp=part(CY(.015,.015,1.2,6),0x9aa1a8,{ol:0});mp.rotation.z=.2;at(mp,.05,.6,0,mb);
 // clerk + customers
 npcs.push(mkNpc(-1.15,0x2f6fd6,0x2a1a10,0,0,{z:-2.75,apron:0x2f6fd6,hold:'scanner'}));
 npcs.push(mkNpc(1.35,0xff8fb1,0x5b3a1c,1,1,{z:-2.1,ry:-.3,legs:1,hold:'basket'}));
 npcs.push(mkNpc(2.45,0x3a3f4a,0x1b1b1b,0,2,{z:-2.05,ry:-.6,legs:1,pa:0x223344,hold:'bottle'}));
};
const npcFace=[0,1,2].map(k=>{const c=cvs(256,128),x=c.getContext('2d');x.fillStyle='#ffd3b0';x.fillRect(0,0,256,128);x.fillStyle='rgba(255,120,120,.4)';x.beginPath();x.ellipse(40,72,9,5,0,0,7);x.ellipse(88,72,9,5,0,0,7);x.fill();x.fillStyle='#1b1b1b';x.lineWidth=4;x.strokeStyle='#1b1b1b';x.lineCap='round';
 if(k===2){x.beginPath();x.arc(52,60,6,Math.PI*1.1,Math.PI*1.9);x.stroke();x.beginPath();x.arc(76,60,6,Math.PI*1.1,Math.PI*1.9);x.stroke();x.beginPath();x.arc(64,74,11,.1,Math.PI-.1);x.fillStyle='#6b1d1d';x.fill();x.stroke()}
 else{x.beginPath();x.arc(52,60,5,0,7);x.arc(76,60,5,0,7);x.fill();x.beginPath();if(k){x.ellipse(64,80,7,9,0,0,7);x.fillStyle='#6b1d1d';x.fill();x.stroke()}else{x.arc(64,72,9,.2,Math.PI-.2);x.stroke()}}return ctex(c)});
const SIGNS=['칼퇴!','가즈아!','사이다!'];
function mkNpc(x,sh,hc,f,i,o={}){const g=new THREE.Group();at(g,x,0,o.z??-2.72,room);if(o.ry)g.rotation.y=o.ry;
 if(o.legs)for(const s_ of [-1,1]){at(part(CY(.07,.06,.42,10),o.pa||0x2e3446,{ol:.008}),s_*.09,.21,0,g);at(part(SP(.075,10,8),0x1b1b1b,{ol:.006}),s_*.09,.02,.04,g).scale.set(1,.55,1.5)}
 if(o.apron){const ap=part(BX(.3,.5,.03),o.apron,{ol:.006});at(ap,0,.68,.2,g)}
 at(part(CY(.19,.21,.7,16),sh,{ol:.012}),0,.75,0,g);
 const col=new THREE.Mesh(BX(.16,.05,.05),toon(0xffffff));col.position.set(0,1.08,.17);g.add(col);
 const hm=toon(0xffffff,npcFace[0]);const h=new THREE.Mesh(SP(.2,24,16),hm);h.position.set(0,1.3,0);h.castShadow=true;g.add(h);outline(h,.012);
 const hr=part(SP(.215,20,14),hc,{ol:.01});hr.position.set(0,.06,-.05);hr.scale.set(1.02,f?1:.8,1);h.add(hr);
 if(f){const b=part(SP(.11,12,10),hc,{ol:.008});at(b,0,.04,-.2,h)}
 const arms=[-1,1].map(s=>{const a=new THREE.Group();at(a,s*.21,1.02,0,g);at(part(CY(.055,.048,.42,8),sh,{ol:.008}),0,.21,0,a);at(part(SP(.062,10,8),0xffd3b0,{ol:.008}),0,.45,0,a);a.rotation.z=s*2.95;return a});
 if(o.hold){const hp=new THREE.Group();at(hp,0,.5,0,arms[1]);const H=o.hold;
  if(H==='mug'){const m=mug(o.holdCol||0xffffff);m.rotation.x=Math.PI;m.position.set(0,.02,.06);hp.add(m)}
  else if(H==='phone'){const p=part(BX(.07,.13,.012),0x1b1b1b,{ol:.004});p.rotation.x=Math.PI;at(p,0,.03,.05,hp);at(new THREE.Mesh(new THREE.PlaneGeometry(.06,.11),basic(0x7fd0ff)),0,.03,.058,hp).rotation.x=Math.PI}
  else if(H==='cup'){const c=part(CY(.04,.032,.1,10),o.holdCol||0xf3e6c4,{ol:.004});c.rotation.x=Math.PI;at(c,0,.04,.05,hp)}
  else if(H==='pitcher'){const c=part(CY(.045,.05,.1,10),0xd0d5da,{ol:.004});c.rotation.x=Math.PI;at(c,0,.04,.05,hp)}
  else if(H==='basket'){const b=part(BX(.22,.12,.14),0xe8251a,{ol:.006});at(b,0,.12,0,hp);for(let i=0;i<3;i++)at(part(BX(.05,.07,.04),[0xffd23f,0x2f6fd6,0x3fcf7c][i],{ol:.003}),-.06+i*.06,.06,0,hp)}
  else if(H==='bottle'){const b=part(CY(.025,.025,.14,8),0x3fcf7c,{ol:.004});b.rotation.x=Math.PI;at(b,0,.05,.04,hp)}
  else if(H==='scanner'){const b=part(BX(.05,.12,.05),0x2b2b2b,{ol:.004});b.rotation.x=Math.PI*.7;at(b,0,.04,.05,hp)}
  else if(H==='paper'){const b=part(BX(.14,.18,.008),0xffffff,{ol:.003});b.rotation.x=Math.PI*.8;at(b,0,.05,.06,hp)}
  arms[1].userData.hold=hp}
 const sg=new THREE.Group();at(sg,0,1.95,.05,g);at(part(CY(.015,.015,.5,6),0x7a5232,{ol:0}),0,-.3,0,sg);
 at(plane(.6,.3,textTex([SIGNS[i]],200,100,'#ffd23f','#1b1b1b','800 44px '+FONT),{side:THREE.DoubleSide}),0,0,0,sg);sg.visible=false;
 return {g,h,hm,arms,sg,ph:rnd(6),gasp:0,cheer:0,hold:!!o.hold}}
