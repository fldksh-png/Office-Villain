
/* ================= face scheduler ================= */
function updFace(){if(!B)return;const e=B.expr;
 if(state==='play'||state==='skill'){let m=null;
  if(flinch>0&&fv)m=fv;else if(stunT>0)m=lureT>0?'happy':'stun';else if(chg.on)m='scared';else if(counter&&counter.phase==='warn')m='smug';else if(counter)m=fv;else if(recOn)m='polite';
  e.mode=m;e.ko=false}
 else if(state==='setup'){e.mode=null;e.st=0}
 e.taped=tapedT>0?1:0;paintFace(B.F,e);faceDirty=false}

/* ================= setup UI ================= */
const chip=(id,label,on,extra='')=>`<button class="cb" data-id="${id}" aria-pressed="${on}"${extra}>${label}</button>`;
function renderSetup(){
 $('#ranks').innerHTML=RANKS.filter(r=>!(isDn()&&r.id==='ad')).map(r=>(r.id==='mg'?'<span class="rsep">또는 호칭 · 외부 사람 (위 직급 대신 하나)</span>':'')+chip(r.id,esc(r.n),r.id===cfg.rank,r.id==='ad'?' data-ad="1"':'')).join('');
 $$('#rel button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===(cfg.rel||'up')));$('#trL').textContent=isDn()?'성향 · 아랫사람':'성향';
 $('#traits').innerHTML=trList().map(x=>chip(x.id,esc(x.n),cfg.traits.includes(x.id))).join('');
 $('#bodies').innerHTML=BODY.map(([k,n])=>chip(k,n,k===cfg.body)).join('');
 $('#glasses').innerHTML=GLS.map(([k,n])=>chip(k,n,k===cfg.gl)).join('');
 $('#hairs').innerHTML=HAIR[cfg.g].map(([k,n])=>chip(k,n,k===cfg.hair)).join('');
 $$('#gen button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===cfg.g));
 $('#vibes').innerHTML=Object.entries(VIB).map(([k,v])=>`<button class="vb" data-v="${k}" aria-pressed="${k===cfg.vibe}">${v.n}<small>${v.s}</small></button>`).join('');
 $('#sido').innerHTML=Object.keys(REG).map(s=>`<option>${s}</option>`).join('');$('#sido').value=cfg.sido;fillArea();
 $('#cl').placeholder=isDn()?'예: 그거 제 일이에요?':'예: 그건 니 생각이고';$('#cl2').placeholder=isDn()?'예: 저 먼저 가볼게요~':'예: 내가 해봐서 아는데';
 $('#nm').value=cfg.name;$('#cl').value=cfg.catch;$('#cl2').value=cfg.catch2||'';renderQC();updQuote()}
/* ---- 윗사람/아랫사람 ---- */
let UPL=null;
const SLAPW=W[0];
function applyRel(){UPL=UPL||{LOW,REGEN,CHG,INTRO,PH2,PH3,CWIN,CLOSE,FUNNY,CALLS,HITS};W[0]=isAd()?GAJIL:SLAPW;const P=isDn()?DN:isAd()?Object.assign({},UPL,AD):UPL;({LOW,REGEN,CHG,INTRO,PH2,PH3,CWIN,CLOSE,FUNNY,CALLS,HITS}=P)}
const qpre=()=>isDn()?DN_QPRE[tierOf(cfg.rank)]:QPRE;
const allPre=()=>[QPRE,...DN_QPRE].flat();
$('#rel').onclick=e=>{const b=e.target.closest('button');if(!b)return;const r=b.dataset.r;if(r===(cfg.rel||'up'))return;au();sfx('pop');
 cfg.trSave=cfg.trSave||{};cfg.trSave[cfg.rel||'up']=cfg.traits.slice();cfg.rel=r;applyRel();
 const T=trList();cfg.traits=(cfg.trSave[r]||[]).filter(id=>T.some(x=>x.id===id));if(!cfg.traits.length)cfg.traits=[T[0].id];
 if(r==='dn'&&(tierOf(cfg.rank)===2||cfg.rank==='ad')){cfg.rkSave=cfg.rank;cfg.rank='s'}else if(r==='up'&&cfg.rkSave&&cfg.rank==='s'){cfg.rank=cfg.rkSave}cfg.rkSave=r==='dn'?cfg.rkSave:null;applyRel();
 const pre=allPre();if(pre.includes(cfg.catch))cfg.catch='';if(pre.includes(cfg.catch2||''))cfg.catch2='';if(!cfg.catch&&cfg.catch2){cfg.catch=cfg.catch2;cfg.catch2=''}
 renderSetup();preview();toast(r==='dn'?'⬇️ 아랫사람 모드! 성향·말버릇이 바뀌었어요':'⬆️ 윗사람 모드로 돌아왔어요')};
function renderQC(){const on=catches();$('#qchips').innerHTML=qpre().map(q=>`<button type="button" class="qc" aria-pressed="${on.includes(q)}">${esc(q)}</button>`).join('')}
$('#qchips').onclick=e=>{const b=e.target.closest('.qc');if(!b)return;au();sfx('pop');const q=b.textContent;
 if(cfg.catch===q)cfg.catch='';else if((cfg.catch2||'')===q)cfg.catch2='';else if(!cfg.catch)cfg.catch=q;else if(!cfg.catch2)cfg.catch2=q;else cfg.catch2=q;
 $('#cl').value=cfg.catch;$('#cl2').value=cfg.catch2||'';renderQC();updQuote();preview()};
function fillArea(){const l=REG[cfg.sido]||REG['그 외'];if(!l.find(a=>a[0]===cfg.area))cfg.area=l[0][0];$('#area').innerHTML=l.map(a=>`<option>${a[0]}</option>`).join('');$('#area').value=cfg.area}
function updQuote(){const tr=traitsOf(),rk=rankOf(),wk=[...new Set(tr.flatMap(x=>x.wk))].map(id=>(W.find(w=>w.id===id)||{}).n);
 $('#vq').innerHTML=`<b>${esc(rk.n)} · ${tr.map(x=>esc(x.n)).join(' + ')}</b>“${esc(catches().join(' / ')||(isAd()?rk.l[0]:tr[0].q))}”<em>약점 무기: ${esc(wk.join(', '))} · 맞히면 2배</em>`;$('#trN').textContent=`최대 2개 · ${cfg.traits.length}개 선택`;$('#rkN').textContent=`하나만 선택 · ${rk.n}`}
let pvT=0,pkT=0;function preview(){clearTimeout(pvT);clearTimeout(pkT);pvT=setTimeout(()=>{const pk=adPeek&&isAd();adPeek=false;const g0=cfg.gl;if(pk)cfg.gl='sun';buildVillain();cfg.gl=g0;updFace();updQuote();
 if(pk){B.expr.mode='smug';faceDirty=true;say('저희가 갑인 거 아시죠?^^',2.6);pkT=setTimeout(()=>{if(state==='setup'&&isAd()){buildVillain();updFace()}},2700)}else say(cq()||(isAd()?pick(rankOf().l):traitsOf()[0].q),2.6);tick()},60)}
function chipGroup(sel,fn){$(sel).onclick=e=>{const b=e.target.closest('.cb');if(!b)return;au();sfx('tap');fn(b.dataset.id);preview()}}
let adPeek=false;
chipGroup('#ranks',id=>{const t0=tierOf(cfg.rank);cfg.rank=id;applyRel();if(id==='ad'&&!isDn()){adPeek=true;sfx('ding');buzz([15,40,15])}if(isDn()&&tierOf(id)!==t0)renderQC();$$('#ranks .cb').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))});
chipGroup('#traits',id=>{const i=cfg.traits.indexOf(id);if(i>=0){if(cfg.traits.length>1)cfg.traits.splice(i,1)}else{cfg.traits.push(id);if(cfg.traits.length>2)cfg.traits.shift()}$$('#traits .cb').forEach(b=>b.setAttribute('aria-pressed',cfg.traits.includes(b.dataset.id)))});
chipGroup('#bodies',id=>{cfg.body=id;$$('#bodies .cb').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))});
chipGroup('#glasses',id=>{cfg.gl=id;$$('#glasses .cb').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))});
chipGroup('#hairs',id=>{cfg.hair=id;$$('#hairs .cb').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))});
$('#gen').onclick=e=>{const b=e.target.closest('button');if(!b)return;cfg.g=b.dataset.g;if(!HAIR[cfg.g].find(h=>h[0]===cfg.hair))cfg.hair=HAIR[cfg.g][0][0];renderSetup();preview()};
$('#rand').onclick=()=>{au();sfx('pop');{const dc=$('#rand .dc');if(dc&&dc.animate)dc.animate([{transform:'rotate(0) scale(1)'},{transform:'rotate(720deg) scale(1.4)'},{transform:'rotate(720deg) scale(1)'}],{duration:550,easing:'ease-out'})}cfg.rank=pick(RANKS.filter(r=>!(isDn()&&r.id==='ad'))).id;applyRel();cfg.g=Math.random()<.5?'m':'f';cfg.body=pick(BODY)[0];cfg.gl=pick(GLS)[0];cfg.hair=pick(HAIR[cfg.g])[0];const T=trList(),a=pick(T).id;cfg.traits=Math.random()<.5?[a]:[a,pick(T.filter(x=>x.id!==a)).id];renderSetup();preview()};
$('#vibes').onclick=e=>{const b=e.target.closest('.vb');if(!b)return;cfg.vibe=b.dataset.v;$$('.vb').forEach(x=>x.setAttribute('aria-pressed',x===b));buildRoom();drawWB();mood()};
$('#sido').onchange=e=>{cfg.sido=e.target.value;fillArea();drawSky();drawWB();tick()};
$('#area').onchange=e=>{cfg.area=e.target.value;drawSky();drawWB();tick()};
$('#nm').oninput=e=>{const v=e.target.value.trim();if(!e.isComposing&&[...v].length>4)e.target.value=[...v].slice(0,4).join('');cfg.name=[...e.target.value.trim()].slice(0,4).join('')};
$('#nm').onchange=()=>{cfg.name=[...$('#nm').value.trim()].slice(0,4).join('');$('#nm').value=cfg.name;preview()};
$('#cl').oninput=e=>{cfg.catch=e.target.value.trim();updQuote();renderQC()};
$('#cl').onchange=()=>preview();
$('#cl2').oninput=e=>{cfg.catch2=e.target.value.trim();updQuote();renderQC()};
$('#cl2').onchange=()=>preview();

/* ================= weapon tray ================= */
function trayFit(){const n=$('#tray'),ws=n.querySelectorAll('.wb');if(!ws.length||!n.clientWidth)return;n.classList.remove('fit');
 const w0=ws[0].getBoundingClientRect().width,g=parseFloat(getComputedStyle(n).columnGap)||8,x0=ws[0].getBoundingClientRect().left-n.getBoundingClientRect().left+n.scrollLeft,av=n.clientWidth-x0;
 const c=(av+g)/(w0+g),fr=c%1;if(c>=7||(fr>=.3&&fr<=.72))return;
 let w=(av+g)/(Math.floor(c)+.45)-g;if(fr>.72){const w2=(av+g)/(Math.floor(c)+.45)-g;w=Math.min(w0*1.1,w2)}
 w=Math.max(73,Math.min(w0*1.1,w));n.style.setProperty('--wbw',w.toFixed(1)+'px');n.classList.add('fit');trayEnd()}
function trayEnd(){const n=$('#tray');n.classList.toggle('peek',n.scrollLeft+n.clientWidth<n.scrollWidth-6)}
let trayAuto=false;
function trayHint(){const k=LS.get('trayHint',0);if(k>=2)return;setTimeout(()=>{const n=$('#tray');if(state!=='play'||n.scrollLeft>10||n.scrollWidth<=n.clientWidth+20)return;
 trayAuto=true;n.scrollTo({left:Math.min(190,n.scrollWidth-n.clientWidth),behavior:'smooth'});toast(`무기 ${W.length}개! 옆으로 넘겨봐 👉`);
 setTimeout(()=>{n.scrollTo({left:0,behavior:'smooth'});setTimeout(()=>trayAuto=false,700)},1000);LS.set('trayHint',k+1)},1600)}
function renderTray(){const wk=B?new Set(B.tr.flatMap(x=>x.wk)):new Set();let n=0;
 const btn=w=>{const i=W.indexOf(w);n++;return `<button class="wb${w.cat==='p'?' pr':w.cat==='a'?' ad':''}${w.id==='gajil'?' hid':''}" id="w-${w.id}" aria-pressed="${i===wi}" aria-label="${esc(w.n)}${wk.has(w.id)?' (약점)':''}"><kbd>${n<10?n:''}</kbd>${w.ic}<span>${esc(w.n)}</span><small>${w.z?ZN[w.z]+' 전용':'아무 데나'}</small>${wk.has(w.id)?'<i class="wkm">약점</i>':''}${w.id==='gajil'?'<i class="lk hidb">히든</i>':''}${w.cat==='a'?(freeA.includes(w.id)?'<i class="lk free">오늘 무료</i>':unlocked(w)?'<i class="lk ok">오늘 무제한</i>':((adsOn||rwOn())?'<i class="lk">광고</i>':'<i class="lk">보너스</i>')):''}<b class="cd"></b></button>`};
 $('#tray').innerHTML=['b','a'].map(c=>`<span class="sep ${c}">${CATN[c]}</span>`+W.filter(w=>w.cat===c).sort((a,b)=>c==='a'?freeA.includes(b.id)-freeA.includes(a.id):0).map(btn).join('')).join('');
 W.forEach((w,i)=>{const b=$('#w-'+w.id);b.onclick=()=>pickW(i)});requestAnimationFrame(trayFit)}
const FINE=matchMedia('(pointer:fine)').matches;
function curSvg(w,dn){const inner=(w.ic||'').replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');const r=dn?-18:0,k=dn?.62:.7;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="${dn?'#ff4fa3':'#ffd23f'}" stroke="#1b1b1b" stroke-width="3"/><g transform="translate(24 24) rotate(${r}) scale(${k}) translate(-24 -24)" fill="none" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`}
function updCur(){if(!FINE||!cv)return;const w=W[wi];if(!w||!w.ic)return;const u=d=>`url("data:image/svg+xml,${encodeURIComponent(curSvg(w,d))}") 22 22, crosshair`;cv.style.setProperty('--cur',u(0));cv.style.setProperty('--curD',u(1))}
if(FINE&&cv){cv.addEventListener('pointerdown',()=>cv.classList.add('down'));addEventListener('pointerup',()=>cv.classList.remove('down'));addEventListener('blur',()=>cv.classList.remove('down'))}
function pickW(i){const w=W[i];if(!w)return;pickT=t;if(!unlocked(w)){openAd(w);return}wi=i;updCur();$$('#tray .wb').forEach(b=>b.setAttribute('aria-pressed',b.id==='w-'+w.id));sfx('tap');const b=$('#w-'+w.id);if(b&&b.scrollIntoView)b.scrollIntoView({block:'nearest',inline:'nearest'})}
$('#tray').addEventListener('pointerenter',()=>{pickT=t});$('#tray').addEventListener('scroll',()=>{pickT=t;trayEnd();if(!trayAuto&&$('#tray').scrollLeft>40&&LS.get('trayHint',0)<2)LS.set('trayHint',2)},{passive:true});
function updCool(){}

/* ================= ad gate (demo) ================= */
let adTimer=0,adW=null,adCb=null;
/* 플랫폼 보상형 광고(원스토어 등): window.PLAT.ads 가 있으면 사용. rewarded() → 'ok'|'none'|'skip'|'fail' (보상은 'ok'일 때만) */
function rwOn(){return !!(window.PLAT&&PLAT.ads&&PLAT.ads.rw&&PLAT.ads.rw())}
let rwBusy=false,dopBoost=0;
async function rwAd(){if(rwBusy)return false;rwBusy=true;endCharge(true);try{const r=await PLAT.ads.rewarded(()=>toast('보상 확인 중… 잠시만요'));
 if(r==='ok')return true;if(r==='none'){toast('지금은 보여 줄 광고가 없어요. 잠시 후 다시 해 주세요');return false}
 toast(r==='skip'?'광고를 끝까지 봐야 받을 수 있어요':'보상을 확인하지 못했어요. 잠시 후 다시 해 주세요');return false}catch(e){return false}finally{rwBusy=false}}
function adGrant(w,cb){if(adU.d!==today())adU={d:today(),ids:[]};if(!adU.ids.includes(w.id))adU.ids.push(w.id);LS.set('vp-ad',adU);if(cb){cb();return}wi=W.indexOf(w);renderTray();updCur();toast(w.n+' 오늘 자정까지 무제한!');sfx('up')}
function openAd(w,cb){if(rwOn()){rwAd().then(ok=>{if(ok)adGrant(w,cb)});return}if(!adsOn){adGrant(w,cb);return}
 adW=w;adCb=cb||null;$('#adh').textContent=cb?w.n+' 미리보기':w.n+' 획득';$('#adp').textContent=cb?'광고 한 편을 보면 오늘 자정까지 이 도파민 기술을 몇 번이든 미리볼 수 있어요. 데모라서 실제 광고 대신 3초만 기다리면 돼요.':'광고 한 편을 보면 오늘 자정까지 이 무기를 마음껏 쓸 수 있어요. 데모라서 실제 광고 대신 3초만 기다리면 돼요.';$('#adgo').textContent=cb?'광고 보고 미리보기':'광고 보고 획득하기';$('#ad').classList.add('on');$('#adb').style.width='0';$('#adt').textContent='광고 재생 대기 중';$('#adgo').disabled=false;endCharge(true)}
$('#adgo').onclick=()=>{$('#adgo').disabled=true;let s=0;clearInterval(adTimer);adTimer=setInterval(()=>{s+=.1;$('#adb').style.width=Math.min(100,s/3*100)+'%';$('#adt').textContent=`광고 재생 중… ${Math.max(0,Math.ceil(3-s))}초`;
 if(s>=3&&adCb){clearInterval(adTimer);if(adU.d!==today())adU={d:today(),ids:[]};if(!adU.ids.includes(adW.id))adU.ids.push(adW.id);LS.set('vp-ad',adU);$('#ad').classList.remove('on');const f=adCb;adCb=null;f();return}
 if(s>=3){clearInterval(adTimer);if(adU.d!==today())adU={d:today(),ids:[]};if(!adU.ids.includes(adW.id))adU.ids.push(adW.id);LS.set('vp-ad',adU);wi=W.indexOf(adW);renderTray();$('#ad').classList.remove('on');toast(adW.n+' 오늘 자정까지 무제한!');sfx('up')}},100)};
$('#adx').onclick=()=>{clearInterval(adTimer);$('#ad').classList.remove('on')};

/* ================= pause ================= */
let prevState='play';
function pause(){if(state!=='play'&&state!=='skill')return;prevState=state;state='pause';endCharge(true);$('#pause').classList.add('on');if(AC&&AC.state==='running')AC.suspend()}
function resume(){if(state!=='pause')return;$('#pause').classList.remove('on');state=prevState;lastHit=Math.max(lastHit,t-1);if(AC)AC.resume()}
$('#pauseB').onclick=e=>{e.stopPropagation();pause()};
$('#pzGo').onclick=resume;
$('#pzRe').onclick=()=>{$('#pause').classList.remove('on');if(AC)AC.resume();begin()};
$('#pzSel').onclick=()=>{$('#pause').classList.remove('on');if(AC)AC.resume();toSetup()};

/* ================= result & share ================= */
/* ---------- ads ----------
 AD_CFG.client: AdSense publisher id (ca-pub-...). slots: AdSense ad-unit ids per banner slot.
 Interstitial uses the AdSense H5 games Ad Placement API (adBreak) when a client id is set; otherwise a demo overlay. */
const AD_CFG={client:'',every:2,slots:{setup:'',pause:'',res1:'',res2:'',dex:'',inter:''}};
let adsOn=false;
function adsInit(){if(!AD_CFG.client||adsOn)return;adsOn=true;document.body.classList.add('ads');try{const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+AD_CFG.client;s.setAttribute('data-ad-frequency-hint','60s');document.head.appendChild(s);
 window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){adsbygoogle.push(o)};adConfig({preloadAdBreaks:'on',sound:'on'});
 $$('.adslot[data-slot]').forEach(el=>{const id=AD_CFG.slots[el.dataset.slot];if(!id||el.dataset.done)return;el.dataset.done=1;el.innerHTML=`<ins class="adsbygoogle" style="display:block" data-ad-client="${AD_CFG.client}" data-ad-slot="${id}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;try{adsbygoogle.push({})}catch(e){}})}catch(e){}}
let iaTimer=0;
let itN=0;
function afterGame(next){if(window.PLAT&&PLAT.ads&&PLAT.ads.it&&PLAT.ads.it()){itN++;const lt=LS.get('vp-iat',0);if(itN%AD_CFG.every!==0||Date.now()-lt<60000){next();return}
  LS.set('vp-iat',Date.now());stopBGM();toast('잠깐 광고가 나와요');let done=false;const go=()=>{if(done)return;done=true;next()};setTimeout(()=>PLAT.ads.inter().then(go,go),900);return}
 if(!adsOn){next();return}const n=LS.get('vp-plays',0)+1;LS.set('vp-plays',n);if(n%AD_CFG.every!==0){next();return}
 stopBGM();if(adsOn&&window.adBreak){let done=false;const go=()=>{if(done)return;done=true;next()};try{adBreak({type:'next',name:'game-end',afterAd:go,adBreakDone:go})}catch(e){go()}setTimeout(go,9000);return}
 const x=$('#iaX');let s=5;x.disabled=true;x.textContent=s+'초';$('#ia').classList.add('on');clearInterval(iaTimer);
 iaTimer=setInterval(()=>{s--;if(s>0){x.textContent=s+'초';return}clearInterval(iaTimer);x.disabled=false;x.textContent='닫기 ✕'},1000);
 x.onclick=()=>{if(x.disabled)return;$('#ia').classList.remove('on');next()}}
function gaEv(n,p){try{if(window.gtag)gtag('event',n,p||{})}catch(e){}}
function showRes(){
 const e=endPick||EN[0],fav=Object.entries(use).sort((a,b)=>b[1]-a[1])[0]||['slap',0],fw=W.find(w=>w.id===fav[0])||W[0];
 const title=`${cfg.area}의 ${ADJ[fw.id]||'참교육 장인'}`,sec=Math.max(1,Math.round(t-t0)),mm=Math.floor(sec/60),ss=sec%60;
 $('#enN').textContent=e.n;const rr=$('#enR');rr.textContent=e.r;gaEv('game_end',{ending:e.n,rarity:e.r,rank:cfg.rank});rr.className='rr'+(e.r==='희귀'?' rare':e.r==='히든'?' hidden':'');$('#enNew').style.display=e.isNew?'inline':'none';if(e.ad){const n=EN_AD.filter(x=>dexE.includes(x.id)).length;$('#enP').innerHTML=(e.isNew?'📖 광고주 전용 히든 엔딩 등록 ':'📖 광고주 전용 히든 엔딩 ')+`<b>${n}</b> / ${EN_AD.length}`}else{const n=dexE.filter(id=>EN.some(x=>x.id===id)).length,T=EN.length,left=T-n;$('#enP').innerHTML=(e.isNew?'📖 엔딩 도감 등록 ':'📖 엔딩 도감 ')+`<b>${n}</b> / ${T}`+(left>0?` · 아직 못 본 엔딩 ${left}개`:' · 전부 모았어요! 🏆')}
 $('#enD').textContent=withName(e.d);$('#ttl').textContent=title;
 $('#stats').innerHTML=[['총 타격',hits+'번'],['최대 연타',maxCombo+'연타'],['약점 공략',weakHits+'번'],['반격 막기',cWon+' / '+cMarks.length],['필살기 · 도파민',specials+' · '+skills+'회'],['참교육 시간',(mm?mm+'분 ':'')+ss+'초']].map(([a,b])=>`<div>${a}<b>${esc(b)}</b></div>`).join('');
 invV={ad:isAd(),R:B.rk.n,W:fw.n,C:maxCombo,E:e.sh,N:e.n,Rr:e.r+' 엔딩',A:cfg.area,V:VIB[cfg.vibe].n};invI=-1;invMode='res';cardURL='';cardBlob=null;baseURL='';baseBlob=null;renderInv();makeCard(e,title).then(()=>{renderInv();makeBase().then(()=>{if(invMode==='base')renderInv()})});
 $('#kakao').querySelector('span').textContent='카톡으로 참교육 알리기';$('#res').classList.add('on');$('#res .card').scrollTop=0;$('#cap').classList.remove('on');$('#letter').classList.remove('on')}
/* ---- share: Kakao SDK when a key is configured, otherwise the phone's share sheet (KakaoTalk is in it), otherwise copy ---- */
const SHARE_CFG={kakaoKey:'',url:'',img:''};/* 배포할 때 카카오 JavaScript 키 · 정식 주소 · 썸네일 넣기 */
let shareData=null,invI=-1,invV=null;
const INV=[
 v=>`🚨 [참교육 속보]\n${v.A}의 ${v.R} 그분, 방금 참교육 완료 ✅\n같이 참교육할 사람 손! 🙋`,
 v=>`📮 [참교육 초대장]\n대상: 우리 회사 그분 (누군지 다 알죠?)\n준비물: 쌓인 분노 · 입장료: 무료`,
 v=>`📢 [직장인 긴급 공지]\n오늘 ${v.R} 그분 참교육 완료 ✅\n다음은 여러분 회사 빌런 차례입니다`,
 v=>`⚠️ [빌런 출몰 주의보]\n${v.A} 일대 ${v.R} 그분 출몰 → 참교육 완료\n참교육 동참자 모집 중 🙋`,
 v=>`🏆 [오늘의 참교육 기록]\n${v.R} 그분 · ${v.W} · 최대 ${v.C}연타\n도전자 모집 중 ⚔️`,
 v=>`🎬 [참교육 엔딩 공개]\n${v.R} 그분 → ‘${v.E}’ (${v.Rr})\n숨은 엔딩 총 ${EN.length}종 · 같이 모아요`,
 v=>`☕ [오늘의 스트레스 처방]\n${v.V}에서 ${v.R} 그분 참교육 1회 완료\n같이 할 사람 손! 🙋`];
const INV_AD=[
 v=>`🫡 [광고주 참교육 완료]\n갑질 면역 완료 🛡️\n같이 참교육할 분 손! 🙋`,
 v=>`📢 [갑을 관계 긴급 공지]\n광고주 그분 참교육 완료 ✅\n오늘부로 갑을 관계 리셋 🫡`,
 v=>`🎬 [히든 엔딩 공개]\n광고주 그분 → ‘${v.E}’\n광고주 참교육 완료 · 갑질 반사 성공 🫡`];
/* share card image (800x800): 3D snapshot + ending + record. Real name tag is hidden while capturing. */
let cardURL='',cardBlob=null,baseURL='',baseBlob=null,koSnap=null,bestSnap=null,startSnap=null,midSnap=null,snapT=-9,invMode='res';
/* snapshots: canvas frame + where the villain's head is (0..1), name tag hidden */
function grabSnap(){try{const tg=B.tag,vis=tg?tg.visible:false;if(tg&&cfg.name)tg.visible=false;R.render(S,C);const d=cv.toDataURL('image/jpeg',.9);if(tg)tg.visible=vis;
 const r=stage.getBoundingClientRect(),[hx,hy]=scr(B.headG.localToWorld(new V3(0,0,0)));return {url:d,hx:hx/r.width,hy:hy/r.height}}catch(e){return null}}
/* keep the funniest moment: big charged hits, skill hits, fever, KO */
/* is the villain's face clearly visible right now? (on screen, facing camera, nothing in front of it) */
const _rc=new THREE.Raycaster();
function visChain(o){while(o){if(!o.visible)return false;o=o.parent}return true}
function faceOK(th=.6){try{if(!B||!B.g.visible||B.g.scale.z<.6||Math.abs(B.g.rotation.x)>.3)return false;const hp_=B.headG.getWorldPosition(new V3());const r=stage.getBoundingClientRect(),[x,y]=scr(hp_);
 if(x<r.width*.15||x>r.width*.85||y<r.height*.1||y>r.height*.75)return false;
 const f=new V3(0,0,1).applyQuaternion(B.headG.getWorldQuaternion(new THREE.Quaternion())),cp=C.getWorldPosition(new V3()),toC=cp.clone().sub(hp_).normalize();if(f.dot(toC)<th)return false;
 const face=B.headG.localToWorld(new V3(0,0,B.R0*.9));const d=face.clone().sub(cp),dist=d.length();_rc.set(cp,d.normalize());_rc.far=dist-.05;
 for(const h of _rc.intersectObjects(S.children,true)){const o=h.object;if(!visChain(o)||!o.isMesh)continue;const m=o.material;if(m&&(m.transparent&&m.opacity<.7))continue;if(m&&m.side===THREE.BackSide)continue;let p=o,mine=false;while(p){if(p===B.g){mine=true;break}p=p.parent}if(mine&&o!==B.tag&&!(B.boxHat&&(o===B.boxHat||o.parent===B.boxHat)))continue;return false}
 return true}catch(e){return false}}
/* 공유 카드용: 얼굴을 알아볼 수 있는 중간 단계(붕대·혹 정도)에서 맞는 순간 */
let midT=-9;function midCand(){}
function midTick(){if(state!=='play'||stg<1||stg>2||(midSnap&&midSnap.stg>=stg)||t-lastHit<.35||t-midT<.4||chg.on||counter)return;midT=t;if(!faceOK(.8)||Math.abs(B.headG.rotation.z)>.25)return;const g=grabSnap();if(g){g.stg=stg;midSnap=g}}
function snapCand(score,delay=130){if(state!=='play'&&state!=='skill'&&state!=='ko')return;if(bestSnap&&score<bestSnap.score)return;if(t-snapT<2.5&&bestSnap&&score<=bestSnap.score)return;
 setTimeout(()=>{if(!B||!faceOK())return;const g=grabSnap();if(g){g.score=score;bestSnap=g;snapT=t}},delay)}
let FUNNY=['살려줘…','반려라니…','산재 처리 해줘…','다신 안 그럴게요…','엄마…','인사팀 불러…!','퇴근하고 싶다…','칼퇴 시켜줄게…','연차 쓰고 싶을 때 써…','주말엔 연락 안 할게…','회식 취소할게…','결재 바로 해줄게…','라떼는… 이제 그만…','나도 퇴사하고 싶어…'];
function rr(x,a,b,w,h,r){x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)}
function drawSnap(x,im,sn,X,Y,W_,H_,zoom,ay=.5){const sw=im.width,sh=im.height;let cw=sw/zoom,chh=cw*H_/W_;if(chh>sh){chh=sh;cw=chh*W_/H_}
 let sx=(sn&&sn.hx!=null?sn.hx*sw:sw/2)-cw/2,sy=(sn&&sn.hy!=null?sn.hy*sh:sh*.4)-chh*ay;sx=Math.max(0,Math.min(sw-cw,sx));sy=Math.max(0,Math.min(sh-chh,sy));
 x.save();rr(x,X,Y,W_,H_,26);x.clip();x.drawImage(im,sx,sy,cw,chh,X,Y,W_,H_);x.restore();x.lineWidth=8;x.strokeStyle='#1b1b1b';rr(x,X,Y,W_,H_,26);x.stroke()}
function loadIm(u){return new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=u})}
function bubble(x,txt,bx,by){x.font='800 34px '+FONT;const w=x.measureText(txt).width+44;x.fillStyle='#fff';x.strokeStyle='#1b1b1b';x.lineWidth=6;rr(x,bx-w/2,by-40,w,62,28);x.fill();x.stroke();
 x.beginPath();x.moveTo(bx-14,by+20);x.lineTo(bx-32,by+48);x.lineTo(bx+6,by+21);x.closePath();x.fill();x.stroke();x.fillStyle='#fff';x.fillRect(bx-16,by+14,24,8);x.fillStyle='#1b1b1b';x.textAlign='center';x.fillText(txt,bx,by+3)}
async function makeCard(e,title){try{const sn=midSnap||((koSnap&&koSnap.ok)?koSnap:bestSnap||koSnap||startSnap||grabSnap());const im=sn&&await loadIm(sn.url);if(!im)return false;
 const c=cvs(800,800),x=c.getContext('2d');x.fillStyle='#FFD23F';x.fillRect(0,0,800,800);
 x.fillStyle='#e8251a';x.fillRect(0,0,800,118);x.fillStyle='#fff';x.font='900 62px '+FONT;x.textAlign='center';x.fillText('직장 빌런 참교육 완료',400,82);
 drawSnap(x,im,sn,24,138,752,456,1.25,.36);
 {const txt=pick(FUNNY),fs=44;x.font='900 '+fs+'px '+FONT;const w=x.measureText(txt).width+56,h=fs*1.75,bx=48,by=160;x.fillStyle='#fff';x.strokeStyle='#1b1b1b';x.lineWidth=7;rr(x,bx,by,w,h,h/2);x.fill();x.stroke();
  x.beginPath();x.moveTo(bx+w*.62,by+h-2);x.lineTo(bx+w*.66+26,by+h+40);x.lineTo(bx+w*.62+44,by+h-2);x.closePath();x.fill();x.stroke();x.fillStyle='#fff';x.fillRect(bx+w*.62+4,by+h-10,36,12);
  x.fillStyle='#1b1b1b';x.textAlign='left';x.fillText(txt,bx+28,by+h*.66)}
 x.fillStyle='#1b1b1b';rr(x,24,614,752,162,26);x.fill();
 {const t0=e.sh;let fs=60,ls=[t0];x.font='900 '+fs+'px '+FONT;if(x.measureText(t0).width>700){const w=t0.split(' ');let best=null;for(let k=1;k<w.length;k++){const a=w.slice(0,k).join(' '),b=w.slice(k).join(' '),m=Math.max(x.measureText(a).width,x.measureText(b).width);if(!best||m<best[0])best=[m,[a,b]]}if(best)ls=best[1];
  while(ls.some(l=>x.measureText(l).width>700)&&fs>30){fs-=2;x.font='900 '+fs+'px '+FONT}}
  x.fillStyle='#FFD23F';x.textAlign='center';const lh=fs*1.18,top=614+81-(ls.length-1)*lh/2+fs*.36;ls.forEach((l,k)=>x.fillText(l,400,top+k*lh))}
 cardURL=c.toDataURL('image/jpeg',.88);await new Promise(r=>c.toBlob(b=>{cardBlob=b;r()},'image/jpeg',.88));return true}catch(err){console.error(err);return false}}
/* official invite card: "참교육 대상 수배" poster with the smug villain from the start of the game */
async function makeBase(){try{const sn=startSnap||grabSnap();const im=sn&&await loadIm(sn.url);
 const c=cvs(800,800),x=c.getContext('2d');x.fillStyle='#FFD23F';x.fillRect(0,0,800,800);
 x.fillStyle='#1b1b1b';x.font='900 64px '+FONT;x.textAlign='center';x.fillText('직장 빌런 퇴치소',400,92);
 x.font='700 30px '+FONT;x.fillText('우리 회사 그분, 여기서 참교육해 드립니다',400,140);
 if(im)drawSnap(x,im,sn,110,170,580,430,2.4);
 x.save();x.translate(560,520);x.rotate(-.16);x.strokeStyle='#e8251a';x.lineWidth=7;rr(x,-150,-44,300,88,14);x.stroke();x.fillStyle='#e8251a';x.font='900 42px '+FONT;x.fillText('참교육 대상',0,15);x.restore();
 x.fillStyle='#1b1b1b';rr(x,60,628,680,130,24);x.fill();x.fillStyle='#FFD23F';x.font='800 38px '+FONT;x.fillText('무기 25종 · 엔딩 '+EN.length+'종 · 무료',400,684);x.fillStyle='#fff';x.font='700 28px '+FONT;x.fillText('▶ 지금 바로 참교육하기',400,730);
 baseURL=c.toDataURL('image/jpeg',.88);await new Promise(r=>c.toBlob(b=>{baseBlob=b;r()},'image/jpeg',.88));return true}catch(err){console.error(err);return false}}
const INVB=[
 ()=>`📢 [직장 빌런 퇴치소]\n우리 회사 그분, 여기서 참교육해 드립니다.\n직장인이라면 지금 바로 입장 🙋`,
 ()=>`📢 [직장 빌런 퇴치소 오픈]\n쌓인 스트레스, 그분께 돌려드립니다.\n무료 · 설치 없이 바로 참교육 가능`,
 ()=>`📢 [직장인 스트레스 해소 안내]\n라떼·월급루팡·회의중독 그분들 참교육 중\n같이 하실 분 입장해 주세요 🙋`];
function renderInv(next){if(!invV)return;const L=invMode==='base'?INVB:invV.ad?INV_AD:INV;if(next||invI<0||invI>=L.length){let k;do{k=Math.floor(Math.random()*L.length)}while(L.length>1&&k===invI);invI=k}
 const t=L[invI](invV),u=invMode==='base'?baseURL:cardURL;shareData={title:invMode==='base'?'직장 빌런 퇴치소 · 우리 회사 그분 참교육':'같이 직장 빌런 참교육 할래?',text:t,url:shareUrl(),base:invMode==='base',
  kt:invMode==='base'?'직장 빌런 퇴치소 🔥':invV.ad?'광고주 참교육 완료 · 갑질 반사 성공 🫡':`${invV.R} 그분 참교육 완료! 같이 할 사람 손 🙋`,kd:invMode==='base'?'우리 회사 그분, 여기서 참교육해 드립니다':`‘${invV.N.replace(/\s*엔딩$/,'')}’ 엔딩 · ${invV.C}연타 기록`};
 $$('#invTab button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===invMode));
 $('#invT').innerHTML=(u?`<img src="${u}" alt="공유 이미지">`:'')+esc(t)+'<i>▶ 나도 참교육하러 가기</i>'}
$('#invR').onclick=()=>{sfx('pop');renderInv(true)};
$('#invTab').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.m===invMode)return;sfx('pop');invMode=b.dataset.m;invI=-1;renderInv()};
function shareUrl(){if(SHARE_CFG.url)return SHARE_CFG.url;try{if(window.top===window)return location.href.split('?')[0]}catch(e){}return 'https://claude.ai/artifact/73eLDxbDcYoKhAvD1uDZRm'}
function kakaoReady(){return new Promise(res=>{if(!SHARE_CFG.kakaoKey)return res(false);if(window.Kakao){if(!Kakao.isInitialized())Kakao.init(SHARE_CFG.kakaoKey);return res(true)}
 const sc=document.createElement('script');sc.src='https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js';sc.onload=()=>{try{Kakao.init(SHARE_CFG.kakaoKey);res(true)}catch(e){res(false)}};sc.onerror=()=>res(false);document.head.appendChild(sc)})}
async function doShare(){const d=shareData;if(!d)return;gaEv('share',{method:'kakao_or_native',rank:cfg.rank});sfx('pop');const btn=$('#kakao').querySelector('span');
 if(window.PLAT&&PLAT.share){try{await PLAT.share(d);return}catch(e){}}
 const blob=d.base?baseBlob:cardBlob,file=blob?new File([blob],'chamgyoyuk.jpg',{type:'image/jpeg'}):null;
 if(await kakaoReady()){try{let img=SHARE_CFG.img||'';if(file){try{const up=await Kakao.Share.uploadImage({file:[file]});img=up.infos.original.url}catch(_){}}Kakao.Share.sendDefault({objectType:'feed',content:{title:d.kt,description:d.kd,imageUrl:img,imageWidth:800,imageHeight:800,link:{mobileWebUrl:d.url,webUrl:d.url}},buttons:[{title:'나도 참교육하러 가기',link:{mobileWebUrl:d.url,webUrl:d.url}}]});return}catch(e){}}
 if(navigator.share){try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:d.title,text:d.text+'\n'+d.url});return}await navigator.share(d);return}catch(e){if(e&&e.name==='AbortError')return}}
 const all=d.text+'\n'+d.url;try{await navigator.clipboard.writeText(all);btn.textContent='복사 완료! 카톡에 붙여넣기';toast('복사됐어요! 카톡에 붙여넣어 보세요')}catch(e){const ta=$('#shareTxt');ta.value=all;ta.style.display='block';ta.select();btn.textContent='아래 글 복사해서 카톡에!'}}
$('#kakao').onclick=doShare;
$('#again').onclick=()=>{$('#res').classList.remove('on');begin()};
$('#other').onclick=()=>{$('#res').classList.remove('on');toSetup()};

/* ================= dex ================= */
let dexTab='sk';
const adSec=(items,any)=>`<div class="dsec">${any?'🕶️ 광고주 참교육 전용':'🔒 숨겨진 칸 · ???'}</div>`+items.join('');
function renderDex(){$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===dexTab));
 if(dexTab==='end'){$('#dexc').textContent=`모은 엔딩 ${dexE.filter(id=>EN.some(x=>x.id===id)).length} / ${EN.length} · 히든 엔딩은 조건을 맞춰야 나와요`;
  $('#dexg').innerHTML=EN.map(e=>{const on=dexE.includes(e.id),c=e.r==='희귀'?'rare':e.r==='히든'?'hidden':'';const hk=adU.ids.includes('en:'+e.id),ht=e.hint||e.sh;return `<div class="${on?'':'no'} ${c}">${on?esc(e.n):'???'}<small>${e.r}${!on&&(e.hint||hk)?' · '+esc(ht):''}</small>${!on&&!e.hint&&!hk&&rwOn()?`<button class="skp ad enh" data-en="${e.id}">💡 광고 보고 힌트</button>`:''}</div>`}).join('')+adSec(EN_AD.map(e=>{const on=dexE.includes(e.id);return `<div class="${on?'':'no'} hidden">${on?esc(e.n):'???'}<small>히든</small></div>`}),EN_AD.some(e=>dexE.includes(e.id)))}
 else{$('#dexc').textContent=`모은 스킬 ${dexS.filter(id=>SK.some(s=>s.id===id)).length} / ${SK.length} · 도파민 게이지를 채우면 랜덤으로 터져요. 전설은 아주 가끔!`;
  $('#dexg').innerHTML=SK.map(s=>{const on=dexS.includes(s.id),c=s.r==='희귀'?'rare':s.r==='전설'?'hidden':'',ok=on||adU.ids.includes('sk:'+s.id);return `<div class="${on?'':'no'} ${c}">${s.ic}${on?esc(s.n):'???'}<small>${s.r}</small><button class="skp${ok?'':' ad'}" data-sk="${s.id}">${on?'▶ 다시보기':ok?'▶ 미리보기':'▶ 광고 보고 미리보기'}</button></div>`}).join('')+adSec(SK_AD.map(s=>{const on=dexS.includes(s.id),c=s.r==='전설'?'hidden':'rare';return `<div class="${on?'':'no'} ${c}">${on?s.ic+esc(s.n):'???'}<small>${s.r}</small>${on?`<button class="skp" data-sk="${s.id}">▶ 다시보기</button>`:''}</div>`}),SK_AD.some(s=>dexS.includes(s.id)));
  $$('#dexg .skp').forEach(b=>b.onclick=()=>prevSk(b.dataset.sk))}}
function prevSk(id){const s=SK.concat(SK_AD).find(x=>x.id===id);const run=()=>{$('#dexo').classList.remove('on');const go=()=>{if(state!=='play'||counter){toast('반격 중엔 미리보기를 못 해요');return}useDop(id,true)};
  if(state==='pause'){resume();setTimeout(go,250)}else if(state==='play')go();else{$('#res').classList.remove('on');begin();setTimeout(go,1600)}};
 if(dexS.includes(id)||adU.ids.includes('sk:'+id))run();else{$('#dexo').classList.remove('on');openAd({id:'sk:'+id,n:dexS.includes(id)?s.n:'??? ('+s.r+')'},run)}}
$$('.tabs button').forEach(b=>b.onclick=()=>{dexTab=b.dataset.t;renderDex()});
$('#dexg').addEventListener('click',e=>{const b=e.target.closest('.enh');if(!b)return;rwAd().then(ok=>{if(!ok)return;if(adU.d!==today())adU={d:today(),ids:[]};adU.ids.push('en:'+b.dataset.en);LS.set('vp-ad',adU);renderDex()})});
$('#dexB').onclick=()=>{dexTab='sk';renderDex();$('#dexo').classList.add('on');if(state==='play')pause()};
$('#dexx').onclick=()=>$('#dexo').classList.remove('on');

/* ================= header buttons / ticker ================= */
function setBtns(){$('#bgmB').setAttribute('aria-pressed',opt.bgm);$('#sfxB').setAttribute('aria-pressed',!opt.mute)}
$('#bgmB').onclick=()=>{au();opt.bgm=!opt.bgm;LS.set('vp-set',opt);setBtns();if(mGain)mGain.gain.value=opt.bgm?.42:0;if(opt.bgm&&(state==='play'||state==='skill')&&!mTimer)startBGM(phase)};
$('#sfxB').onclick=()=>{opt.mute=!opt.mute;LS.set('vp-set',opt);setBtns();if(opt.mute)chgSound(false)};
$('#dopB').onclick=e=>{e.stopPropagation();au();useDop()};
let crowd=Math.round(rnd(900,3800));
function tick(){$('#tick').innerHTML='지금 <em></em>에서 <em></em>명이 <span></span> 참교육 중<small>데모 수치</small>';
 const em=$('#tick').querySelectorAll('em');em[0].textContent=cfg.area;em[1].textContent=crowd.toLocaleString('ko-KR');$('#tick span').textContent=rankOf().n}
setInterval(()=>{crowd=Math.max(300,crowd+Math.round(rnd(-15,40)));tick()},1500);

/* ================= flow ================= */
function resetGame(){skPose=null;skCam=null;document.querySelectorAll('.skdom').forEach(e=>e.remove());endCharge(true);if(counter)endCounter(null);cleanEnding();clearDebris();covers.forEach(c=>c.remove());covers=[];$('#alerts').innerHTML='';
 koSnap=null;bestSnap=null;startSnap=null;midSnap=null;midT=-9;snapT=-9;hp=HPM;phase=1;combo=0;maxCombo=0;hits=0;specials=0;skills=0;weakHits=0;use={};lastHit=-9;dop=0;regen=false;regenSaid=false;pendKO=false;first=true;
 stunT=0;flinch=0;fv=null;recOn=false;finisher=null;awake=false;usedMom=false;usedEnl=false;enlDone=false;cWon=0;cLost=0;cNext=0;koT=0;resShown=false;endPick=null;hairPull=0;stg=0;
 zd={};zl={};kickT=0;pokeT=0;earT=0;frozen=0;wetT=0;tapedT=0;lureT=0;lure=null;Object.keys(sp).forEach(k=>sp[k]=0);spinT=spinC=twT=twC=hopY=hopV=0;ts=1;slowT=0;
 if(ride){S.remove(ride.c);ride=null}if(chairIn){S.remove(chairIn);chairIn=null}S.children.filter(o=>o.userData.chair).forEach(o=>S.remove(o));if(B&&B.ice){S.remove(B.ice);B.ice=null}iceT=0;boxT=0;handsUpT=0;healT=0;healPend=0;sameN=0;sameW=null;$('#frost').style.opacity=0;$('#frost').classList.remove('blow');if(B)B.g.position.x=0;
 setFever(false);fevG=0;fevT=0;fevHud();setDark(0);tint();stage.classList.remove('awake','warn','charging');$('#dopB').classList.remove('on');$('#cut').className='';$('#combo').style.display='none';
 buildVillain();buildRoom();drawWB();mood();hudInit();renderTray();updFace();tick()}
function begin(){au();gaEv('game_start',{rank:cfg.rank,vibe:cfg.vibe});applyRel();resetGame();if(dopBoost){addDop(dopBoost);dopBoost=0}state='play';trayHint();if(LS.get('vp-freeT','')!==today()){LS.set('vp-freeT',today());setTimeout(()=>{if(state==='play'&&!counter)toast('🎁 오늘 무료 무기: '+freeA.map(id=>W.find(w=>w.id===id).n).join(' · '))},4200)}t0=t;$('#setup').classList.remove('on');stage.classList.remove('hidehud');$('#hint').style.opacity=1;
 const AM=isAd(),D0=AM?2900:0;if(AM)adIntro();setTimeout(()=>{if(state==='play')shout(pick(INTRO),2.2)},D0);catchN=0;quoteT=-99;setTimeout(()=>{if(state!=='play')return;const q=cqv(1,0);if(q){shout(q,2.6);setTimeout(()=>{if(state==='play')npcSay(pick([0,1,2]),pick(['아 또 시작이다…','저 말 진짜 듣기 싫다…','(한숨)…']),1.6)},1500)}else if(t-lastHit>1)say(AM?pick(B.pool):B.tr[0].q,2.4)},2300+D0);const ss=()=>{if(state!=='play'||startSnap)return;if(faceOK())startSnap=grabSnap();else setTimeout(ss,300)};setTimeout(ss,1300);startBGM(1);sfx('up')}
$('#go').onclick=()=>{if(rwOn()&&isAd()&&!adU.ids.includes('mode:ad')){rwAd().then(ok=>{if(!ok)return;if(adU.d!==today())adU={d:today(),ids:[]};adU.ids.push('mode:ad');LS.set('vp-ad',adU);toast('광고주 모드 오늘 자정까지 무제한!');begin()});return}begin()};
(function(){const f=$('#setup .foot');if(!f||!rwOn())return;const b=document.createElement('button');b.id='goAd';b.innerHTML='📺 광고 보고 <b>도파민 100%</b>로 시작';f.appendChild(b);
 b.onclick=()=>{au();rwAd().then(ok=>{if(!ok)return;dopBoost=100;$('#go').onclick()})};
 const upd=()=>{$('#go').textContent=isAd()&&!adU.ids.includes('mode:ad')?'📺 광고 보고 광고주 모드 시작':'참교육 시작'};upd();$('#ranks').addEventListener('click',()=>setTimeout(upd,0))})();
function adIntro(){talkUntil=0;bub.classList.remove('on');const d=document.createElement('div');d.className='adbn';d.innerHTML='<i></i><div><b>⚠️ 히든 모드 발동</b><strong>광고주 참교육</strong><small>지금까지 받은 수정 요청,<br>오늘 다 돌려드립니다</small></div>';stage.appendChild(d);sfx('warn');buzz([80,60,80,60,120]);shake=.25;setTimeout(()=>sfx('warn'),900);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),450)},2600)}
function toSetup(){stopBGM();state='setup';resetGame();renderSetup();$('#setup').classList.add('on');stage.classList.add('hidehud');say(cq()||(isAd()?pick(B.pool):B.tr[0].q),2.6)}

/* ================= input ================= */
function press(x,y){if(state!=='play')return;
 if(counter){counterTap(x,y);return}
 const w=W[wi];if(!unlocked(w)){openAd(w);return}
 const tg=target(x,y,w);attack(x,y,tg);
 Object.assign(chg,{down:true,on:false,t0:t,x,y,tg,lvl:0,buzzT:0})}
function release(){if(!chg.down)return;if(chg.on&&state==='play')endCharge(false);else endCharge(true)}
cv.addEventListener('pointerdown',e=>{e.preventDefault();au();if(chg.down)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}chg.pid=e.pointerId;press(e.clientX,e.clientY)});
cv.addEventListener('pointermove',e=>{if(chg.down&&e.pointerId===chg.pid){chg.x=e.clientX;chg.y=e.clientY}});
cv.addEventListener('pointerup',e=>{if(e.pointerId===chg.pid)release()});
cv.addEventListener('pointercancel',e=>{if(e.pointerId===chg.pid)endCharge(true)});
cv.addEventListener('contextmenu',e=>e.preventDefault());
let keyDown=false;
addEventListener('keydown',e=>{const tn=e.target.tagName;if(tn==='INPUT'||tn==='SELECT'||tn==='TEXTAREA')return;
 if(e.key==='Escape'){if(state==='pause')resume();else pause();return}
 if(/^[1-9]$/.test(e.key)&&state==='play'){const l=[...W.filter(w=>w.cat==='b'),...W.filter(w=>w.cat==='a')];pickW(W.indexOf(l[+e.key-1]))}
 if((e.key==='d'||e.key==='D'||e.key==='ㅇ')&&state==='play'){au();useDop()}
 if((e.code==='Space'||e.key==='Enter')&&state==='play'&&!(e.target.closest&&e.target.closest('button'))){e.preventDefault();if(e.repeat||keyDown)return;keyDown=true;au();
  let p=B.headG.localToWorld(new V3(rnd(-.15,.15),rnd(-.3,.4),.3));if(counter&&counter.type==='barrage'){const it=counter.items.find(i=>!i.dead);if(it)p=it.m.position.clone()}
  if(counter&&counter.type==='alerts'){const c=counter.cards[0];if(c){c.dispatchEvent(new Event('pointerdown'));return}}
  const [x,y]=scr(p);const r=cv.getBoundingClientRect();press(r.left+x,r.top+y)}});
addEventListener('keyup',e=>{if(e.code==='Space'||e.key==='Enter'){keyDown=false;release()}});
addEventListener('blur',()=>{keyDown=false;endCharge(true)});
window.VP_HOOK={pause(){pause();if(AC&&AC.state==='running')AC.suspend()},resume(){if(AC&&AC.state==='suspended')AC.resume()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(AC&&AC.state==='running')AC.suspend()}else if(AC&&AC.state==='suspended')AC.resume()});

/* ================= world ambience ================= */
let bubT=0;
function npcUpd(dt){const happy=fever||state==='skill'||state==='ko'||state==='end'&&endPick&&['promo','robot','kaltoe','sorry'].includes(endPick.id);
 npcs.forEach((n,i)=>{n.cheer=Math.max(0,n.cheer-dt);n.gasp=Math.max(0,n.gasp-dt);const ch=(happy||n.cheer>0)&&n.gasp<=0;
  n.g.position.y=ch?Math.abs(Math.sin(t*9+n.ph))*.25:n.gasp>0?.12:Math.sin(t*2+n.ph)*.03;
  n.arms.forEach((a,j)=>{const s=j?1:-1;a.visible=true;const hp=a.userData.hold;if(hp)hp.visible=!ch;
   if(ch){a.rotation.set(0,0,s*(.5+Math.sin(t*10+j)*.3))}else if(n.gasp>0){a.rotation.set(0,0,s*.25)}else if(hp){a.rotation.set(-1.25+Math.sin(t*1.5+n.ph)*.08,0,s*2.85)}else{a.rotation.set(0,0,s*(2.95+Math.sin(t*1.7+n.ph+j)*.04))}});n.sg.visible=ch;
  const want=n.gasp>0?1:ch?2:0;if(n.hm.map!==npcFace[want]){n.hm.map=npcFace[want];n.hm.needsUpdate=true}})}
function ambience(dt){if(fan)fan.userData.bl.rotation.z+=dt*18;if(steamers.length&&Math.random()<dt*3)steamPuff(pick(steamers)());if(cctv)cctv.rotation.y=Math.sin(t*.6)*.5;
 const alert=(phase===3&&state==='play')||(counter&&counter.phase==='warn');if(lamp){lamp.rotation.y+=alert?dt*12:0;lamp.material.color.setHex(alert?(Math.sin(t*14)>0?0xff2020:0xaa1515):0x992222)}
 alarm.intensity=alert?(.55+Math.sin(t*10)*.45)*(opt.low?.4:1):0;
 if(blinds)blinds.rotation.x=Math.sin(t*.8)*.02;
 if(purifier&&Math.random()<dt*.5){const p=purifier.localToWorld(new V3(rnd(-.08,.08),1.08,rnd(-.08,.08)));let a=0;const b=new THREE.Mesh(SP(.018,6,4),basic(0xffffff,{transparent:true,opacity:.8}));b.position.copy(p);S.add(b);addFx(b,d=>{a+=d;b.position.y+=d*.25;b.position.x+=Math.sin(a*8)*.002;if(a<1.3)return true;S.remove(b);return false})}}

/* ================= loop ================= */
let prev=performance.now(),hudT=0,clockT=0;
const camCur=new V3(0,1.6,5),lookCur=new V3(0,1.42,0),camT=new V3(),lookT=new V3();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let afB=null,afH=2;
function autoFrame(r,asp){if(asp>=1.2||state==='setup'||state==='end'||state==='done'||state==='skill'||!B||stage.classList.contains('hidehud'))return;
 if(afB!==B){afB=B;B.g.updateMatrixWorld(true);afH=B.headG.localToWorld(new V3(0,B.R0*1.2,0)).y-B.g.position.y}
 const hud=$('#hud');const hb=hud.offsetTop+hud.offsetHeight;const T=Math.tan(20*Math.PI/180),H=r.height;
 const a=(hb+34)/H,b=1-54/H;if(b-a<.4)return;
 let z=afH/(2*T*(b-a));z=Math.min(camBase.z,Math.max(z,camBase.z*.82,1.05/(T*asp),4.2));const c=(b-.5)*2*z*T;
 camT.z=z;camT.y=c+(camBase.y-look.y);lookT.y=c}
function camTarget(){const r=stage.getBoundingClientRect(),asp=r.width/Math.max(1,r.height);camT.copy(camBase);lookT.copy(look);autoFrame(r,asp);
 if(state==='setup'&&$('#setup').classList.contains('on')){if(r.width>760){const pan=Math.min(.42,(482/r.width))*Math.tan(20*Math.PI/180)*camBase.z*asp;camT.x-=pan;lookT.x-=pan}
  else{camT.set(0,1.62,4.5);lookT.set(0,1.2,0)}}
 if(state==='end'||state==='done'){camT.z+=1.3;camT.y-=.05;lookT.y-=.3}if(skCam&&state==='skill'){const o=skCam();camT.add(o.p);lookT.add(o.l)}}
function koPose(dt){koT+=dt;const L=(a,b,k)=>a+(b-a)*Math.min(1,dt*k),e=Math.min(1,koT/.6);
 B.hips.position.y=L(B.hips.position.y,.42,6);B.legG.forEach(g=>{g.rotation.x=L(g.rotation.x,-1.45,6);g.rotation.z=0});B.body.rotation.x=L(B.body.rotation.x,-.2,5);B.body.rotation.z=L(B.body.rotation.z,0,5);
 B.headG.rotation.x=L(B.headG.rotation.x,.35,5);B.headG.rotation.y=L(B.headG.rotation.y,0,5);B.headG.rotation.z=L(B.headG.rotation.z,.15,5);B.head.scale.set(1,1,1);
 B.flag.visible=true;setArm(B,1,L(B.sh[1].rotation.x,-2.8,5),.15,-.1);B.flag.rotation.z=Math.sin(t*12)*.25*e;setArm(B,0,L(B.sh[0].rotation.x,-.4,5),-.5,-.3);B.g.rotation.y=L(B.g.rotation.y,0,4);
 if(koT>.9&&!koSnap&&(faceOK()||koT>2.15)){const g=grabSnap();if(g){g.ok=koT<=2.15;koSnap=g}}if(koT>2.3&&!resShown){resShown=true;B.flag.visible=false;startEnding()}}
let pfN=0,pfS=0,pfPR=Math.min(devicePixelRatio||1,2);function perfTick(ms){if(document.hidden||!(ms>0)||ms>250)return;pfN++;pfS+=ms;if(pfN>=150){const avg=pfS/pfN;pfN=0;pfS=0;if(avg>30&&pfPR>1){pfPR=Math.max(1,pfPR-.25);R.setPixelRatio(pfPR)}}}
function loop(now){requestAnimationFrame(loop);perfTick(now-prev);const rdt=Math.min(.05,Math.max(0,(now-prev)/1000));prev=now;
 if(state==='pause'){R.render(S,C);return}
 if(slowT>0){slowT-=rdt;if(slowT<=0)ts=1}
 midTick();
 const dt=rdt*ts;t+=dt;
 if(hs>0)hs-=rdt;else{phys(dt);upd(dt)}
 updCharge(dt);gameUpd(dt);if(counter)counterUpd(dt);npcUpd(dt);ambience(dt);
 kickT=Math.max(0,kickT-dt);if(pokeT>0)pokeT-=dt;
 if(flinch>0){flinch-=dt;if(flinch<=0){fv=null;faceDirty=true}}
 if(state==='ko')koPose(dt);else pose(dt);
 if(faceDirty&&t-faceT>.05){faceT=t;updFace()}
 if(t>talkUntil)bub.classList.remove('on');if(t>bub2T)bub2.classList.remove('on');
 hudT-=rdt;if(hudT<=0){hudT=.1;if(state==='play'||state==='skill'){hud();updCool()}}
 clockT-=rdt;if(clockT<=0){clockT=20;if(!clockOverride)drawClock()}
 shake*=Math.pow(.004,rdt);const sk=reduce?0:shake;
 fovK*=Math.pow(.0005,rdt);C.fov=40-(reduce?0:fovK);C.updateProjectionMatrix();
 camTarget();const ck=Math.min(1,rdt*4);camCur.lerp(camT,ck);lookCur.lerp(lookT,ck);
 C.position.set(camCur.x+rnd(-sk,sk)+Math.sin(t*.4)*.05,camCur.y+rnd(-sk,sk),camCur.z);C.lookAt(lookCur);
 const r=stage.getBoundingClientRect();
 if(bub.classList.contains('on')&&B){const hc=B.headG.localToWorld(new V3(0,.1,0)),[hx,hy]=scr(hc),[ex]=scr(hc.clone().add(new V3(B.R0*1.12,0,0)));const rp=Math.abs(ex-hx),w=bub.offsetWidth,h=bub.offsetHeight;
  let bx=hx+rp*.7,by=hy-rp*1.15-h;const top=state==='end'?r.height*.1+6:stage.classList.contains('hidehud')?8:122;if(by<top){by=top;bx=hx+rp*1.05}if(bx+w>r.width-8)bx=Math.max(8,hx-rp*1.05-w);
  const lx=(state==='end'||stage.classList.contains('hidehud'))?8:54;bx=clamp(bx,Math.min(lx,r.width-w-8),r.width-w-8);by=clamp(by,8,r.height-80);tailTo(bub,bx,by,w,h,hx,hy+rp*.25);bub.style.transform=`translate(${bx}px,${by}px)`;bubR={x:bx,y:by,w,h}}else bubR=null;
 if(bub2.classList.contains('on')&&bub2P){const ng=bub2P.g,gy=ng?ng.position.y:0;if(ng){ng.position.y=0;ng.updateMatrixWorld(true)}const ap=bub2P.h.getWorldPosition(new V3()).add(new V3(0,.35,0));if(ng){ng.position.y=gy;ng.updateMatrixWorld(true)}const [bx,by]=scr(ap);const w=bub2.offsetWidth,h2=bub2.offsetHeight;const lx2=(state==='end'||stage.classList.contains('hidehud'))?8:54;const cx2=v=>clamp(v,Math.min(lx2,r.width-w-8),r.width-w-8);let x2=cx2(bx-w/2),y2=Math.max(8,by-h2-8);const cands=[[x2,y2]];let ovH=()=>false;
  if(B&&(state==='play'||state==='end')){const hc=B.headG.localToWorld(new V3(0,.05,0)),[hx,hy]=scr(hc),[ex]=scr(hc.clone().add(new V3(B.R0*1.3,0,0))),rp=Math.abs(ex-hx)+14;ovH=(x,y,m)=>Math.hypot(clamp(hx,x,x+w)-hx,clamp(hy,y,y+h2)-hy)<rp+m;
   const top2=stage.classList.contains('hidehud')?8:122;cands.push([cx2(bx<hx?hx-rp-w:hx+rp),y2],[cx2(bx<hx?hx+rp:hx-rp-w),y2],[x2,Math.max(top2,hy-rp-h2)],[x2,hy+rp])}
  const ovB=(x,y,m)=>bubR&&x<bubR.x+bubR.w+m&&x+w>bubR.x-m&&y<bubR.y+bubR.h+m&&y+h2>bubR.y-m;
  const skE=$('#skipB');let ovS=()=>false;if(skE.classList.contains('on')){const q=skE.getBoundingClientRect(),sx=q.left-r.left,sy=q.top-r.top;ovS=(x,y,m)=>x<sx+q.width+m&&x+w>sx-m&&y<sy+q.height+m&&y+h2>sy-m;cands.push([x2,sy+q.height+10],[cx2(sx-w-10),y2])}
  const bad=(i,m)=>{const[x,y]=cands[i];return ovH(x,y,m)||ovB(x,y,m)||ovS(x,y,m+4)||(i>0&&y+h2>=r.height-60)};
  let sl=b2s&&b2s.n===bub2P?b2s.slot:-1;if(sl<0||sl>=cands.length||bad(sl,-12)){sl=cands.findIndex((c,i)=>!bad(i,0));if(sl<0)sl=0}
  const[tx2,ty2]=cands[sl];if(!b2s||b2s.n!==bub2P){b2s={n:bub2P,slot:sl,x:tx2,y:ty2}}else{const kk=Math.min(1,rdt*12);b2s.slot=sl;b2s.x=lerp(b2s.x,tx2,kk);b2s.y=lerp(b2s.y,ty2,kk)}x2=b2s.x;y2=b2s.y;
  tailTo(bub2,x2,y2,w,h2,bx,by+14,24);bub2.style.transform=`translate(${x2}px,${y2}px)`}
 R.render(S,C)}
function upd(dt){
 for(let i=fx.length-1;i>=0;i--){let keep=false;try{keep=fx[i](dt)}catch(e){console.error(e)}if(!keep)fx.splice(i,1)}
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.v.y-=p.g*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.y+=p.av*dt;p.m.rotation.x+=p.av*dt*.5;p.l-=dt;const sc=p.grow?p.sc*(1+(p.l0-p.l)*p.grow):p.sc*Math.max(.01,Math.min(1,p.l*3));p.m.scale.setScalar(sc);if(p.l<=0||p.m.position.y<0){S.remove(p.m);parts.splice(i,1)}}
 for(let i=debris.length-1;i>=0;i--){const d=debris[i];if(d.life){d.life-=dt;if(d.life<=0){S.remove(d.m);debris.splice(i,1);continue}}if(d.rest)continue;d.v.y-=9.8*dt*(d.fl?.12:1);if(d.fl){d.v.y=Math.max(d.v.y,-.9);d.m.position.x+=Math.sin(t*5+d.s)*dt*.5}
  d.m.position.addScaledVector(d.v,dt);d.m.rotation.x+=d.av.x*dt*(d.fl?.3:1);d.m.rotation.y+=d.av.y*dt;d.m.rotation.z+=d.av.z*dt;
  if(d.m.position.z<-2.35&&d.m.position.y<1.1){d.m.position.z=-2.35;d.v.z*=-.4}
  if(d.m.position.y<=d.h){d.m.position.y=d.h;if(!d.fl&&Math.abs(d.v.y)>1.6){d.v.y*=-.35;d.v.x*=.6;d.v.z*=.6;d.av.multiplyScalar(.5)}
   else{d.rest=true;if(d.lay==='flat')d.m.rotation.set(-Math.PI/2,0,rnd(6));else if(d.lay==='side'){d.m.rotation.set(0,rnd(6),Math.PI/2)}}}}}
function dopPlace(r){const d=$('#dopB'),cb=$('#combo'),vw=innerWidth,vh=innerHeight;if(!(vw>=1000&&vh>=560&&r.width/r.height>1.3)){d.style.zoom=d.style.right=d.style.bottom='';cb.style.zoom=cb.style.right=cb.style.top='';return}
 const k=vw>=1280&&vh>=760?Math.min(2.1,Math.max(1,Math.min(vw/1100,vh/655))):1,k2=1+(k-1)*.6,z=1.55*k2,sz=92*z,hw=$('#hint').getBoundingClientRect().width,cx=Math.min(Math.max(r.width/2+r.height*.5,r.width/2+hw/2+sz/2+14),r.width-16-sz/2),rs=r.width-cx-sz/2;
 d.style.zoom=z;d.style.right=(rs/z)+'px';d.style.bottom=(Math.max(14,r.height*.05)/z)+'px';const zc=1.3*k2;cb.style.zoom=zc;cb.style.right=(Math.max(16,rs-20)/zc)+'px';cb.style.top=(r.height*.3/zc)+'px'}
function fit(){trayFit();{const vw=innerWidth,vh=innerHeight,k=vw>=1280&&vh>=760?Math.min(2.1,Math.max(1,Math.min(vw/1100,vh/655))):1,ds=document.documentElement.style;ds.setProperty('--k',k.toFixed(3));ds.setProperty('--k2',(1+(k-1)*.6).toFixed(3));ds.setProperty('--k3',(1+(k-1)*.7).toFixed(3))}const r=stage.getBoundingClientRect();if(!r.width||!r.height)return;R.setSize(r.width,r.height,false);C.aspect=r.width/r.height;dopPlace(r);
 const pk=Math.max(0,1.2-C.aspect);camBase.z=4.75+pk*2.55;camBase.y=1.74+pk*.62;look.y=1.64+pk*.42;C.updateProjectionMatrix()}
new ResizeObserver(fit).observe(stage);

function start(d){if(d&&d.cfg)Object.assign(cfg,d.cfg);
 if(!RANKS.find(r=>r.id===cfg.rank))cfg.rank='b';if(cfg.rel!=='dn')cfg.rel='up';applyRel();if(!Array.isArray(cfg.traits)||!cfg.traits.filter(id=>trList().some(x=>x.id===id)).length)cfg.traits=[trList()[0].id];if(!VIB[cfg.vibe])cfg.vibe='big';if(!REG[cfg.sido])cfg.sido='경기';if(!HAIR[cfg.g])cfg.g='m';
 drawClock();setBtns();state='setup';resetGame();renderSetup();fit();updCur();camCur.copy(camBase);say(cq()||B.tr[0].q,3);requestAnimationFrame(loop);adsInit();
 if(document.fonts)document.fonts.ready.then(()=>{drawWB();drawClock();faceDirty=true;buildRoom();mood()})}
if(/[?&]debug/.test(location.search))window.__vp={ev(s){return eval(s)},slow(v){ts=v;slowT=v<1?999:0},unlockAll(){adU.ids.push(...W.map(w=>w.id))},get s(){return {state,hp:Math.round(hp),HPM,phase,cNext,cWon,counter:counter&&counter.type+':'+counter.phase,dop:Math.round(dop),stg}},setW(id){pickW(W.findIndex(w=>w.id===id))},hp(v){hp=v*HPM;hud()},dop(){dop=99.9;addDop(1)},skill(id){dop=100;useDop(id)},end(id){forceEnd=id;hp=1;doHit(W[0],forced('face',0))},counter(){queueCounter()},cfg(c){Object.assign(cfg,c)},begin(){begin()},head(){const [x,y]=scr(B.headG.localToWorld(new V3(0,0,.3)));const r=cv.getBoundingClientRect();return [r.left+x,r.top+y]},body(){const [x,y]=scr(B.body.localToWorld(new V3(0,.4,.3)));const r=cv.getBoundingClientRect();return [r.left+x,r.top+y]},win(){if(counter){counter.phase='play';endCounter(true)}},t(){return t}};
const HOT=window.claude&&window.claude.hot;
if(HOT&&HOT.snapshot)HOT.snapshot(()=>({cfg}));
if(HOT&&HOT.ready)HOT.ready(start);else start((HOT&&HOT.data)||{});
