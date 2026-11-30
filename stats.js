/* 二年級數學遊戲屋 — 統計：打開次數、完成一輪、闖關成功（kounter.kerolloz.dev 免費計數） */
(function(){
  const game=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  const PREFIX='chun-xing-2026-math.';
  window.track=function(ev){
    try{const img=new Image();img.referrerPolicy='no-referrer';
      img.src='https://kounter.kerolloz.dev/badge/'+PREFIX+game+'.'+ev+'?t='+Date.now();}catch(e){}
  };
  track('open');
})();

/* ===== 闖關進度：存在這台裝置的瀏覽器裡 ===== */
(function(){
  const LEVELS={num200:['blocks','place','money','compare','seq'],addsub:['add','sub','cmp','story'],cm:['measure','shift','calc','unit'],
    relation:['family','box','check','story'],capacity:['direct','units','keep'],twostep:['add','sub','mix','first'],
    bei:['say','many','add','pic','bar','story'],'2548':['practice','box'],clock:['read','set','quiz','hm','blank','elapsed'],
    '3679':['practice','box'],area:['overlap','count','compare','unit']};
  const KEY='math2026-progress';
  const game=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
  function save(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
  function count(p,g){const L=LEVELS[g]||[];return {done:L.filter(m=>p[g]&&p[g][m]).length,total:L.length};}
  window.mathLevels=LEVELS;window.mathProgress=load;window.mathProgressCount=count;
  window.mathProgressReset=function(){try{localStorage.removeItem(KEY)}catch(e){}};

  const css=document.createElement('style');css.textContent=`
  .lvl-ok{display:inline-block;margin-left:auto;font-size:22px;flex:none}
  .lvl-try{display:inline-block;margin-left:auto;font-size:12px;color:#9a91ad;flex:none;border:2px dashed #d9d2e8;border-radius:999px;padding:2px 8px}
  .prog{background:#fff;border:3px solid #efe3cc;border-radius:16px;padding:10px 14px;margin-bottom:14px;font-weight:900;font-size:16px}
  .prog .pb{height:12px;background:#efe3cc;border-radius:99px;overflow:hidden;margin-top:6px}
  .prog .pb i{display:block;height:100%;background:linear-gradient(90deg,#27ae60,#8ce99a);border-radius:99px;transition:width .4s}
  .prog.all{background:#fff8d6;border-color:#f2b705}
  #passMsg{text-align:center;font-weight:900;font-size:18px;margin:6px 0;line-height:1.6}
  #passMsg.ok{color:#1e8449}#passMsg.no{color:#b35c00}`;
  document.head.appendChild(css);

  function bar(done,total,label){const all=done>=total&&total>0;
    return `<div class="prog${all?' all':''}">${all?'🏅 '+label+'全部闖關完成！':`🎯 ${label}已闖過 ${done} / ${total} 關`}<div class="pb"><i style="width:${total?done/total*100:0}%"></i></div></div>`;}

  // 遊戲頁：選單打勾＋進度條
  function decorate(){
    if(!LEVELS[game])return;const home=document.getElementById('home');if(!home)return;
    const p=load();const L=LEVELS[game];
    home.querySelectorAll('.mode[data-mode]').forEach(b=>{
      const m=b.dataset.mode;b.querySelectorAll('.lvl-ok,.lvl-try').forEach(x=>x.remove());
      if(!L.includes(m))return;
      const t=document.createElement('span');
      if(p[game]&&p[game][m]){t.className='lvl-ok';t.textContent='✅';}else{t.className='lvl-try';t.textContent='未闖關';}
      b.appendChild(t);});
    let box=document.getElementById('progLine');
    if(!box){box=document.createElement('div');box.id='progLine';home.insertBefore(box,home.firstChild);}
    const c=count(p,game);box.innerHTML=bar(c.done,c.total,'這個遊戲');
  }
  // 結算：記錄＋鼓勵
  window.progressDone=function(mode,stars){
    if(!LEVELS[game]||!LEVELS[game].includes(mode))return;
    const p=load();const was=!!(p[game]&&p[game][mode]);
    const before=count(p,game),beforeAll=allCount(p);
    if(stars>=2){p[game]=p[game]||{};p[game][mode]=true;save(p);}
    const res=document.getElementById('result');if(!res)return;
    let msg=document.getElementById('passMsg');
    if(!msg){msg=document.createElement('div');msg.id='passMsg';const st=document.getElementById('rStars');st&&st.parentNode.insertBefore(msg,st.nextSibling);}
    const c=count(p,game);
    if(stars>=2){msg.className='ok';msg.innerHTML=(was?'✅ 這一關已經闖過了，好厲害！':'✅ 這一關闖關成功！')+`<br>這個遊戲已闖過 ${c.done} / ${c.total} 關`+(c.done>=c.total?'<br>🏅 這個遊戲全部闖關完成！':'');}
    else{msg.className='no';msg.innerHTML='答對 8 題以上就能闖關成功<br>再試一次吧！💪';}
    decorate();
    if(stars>=2){
      const after=count(p,game),afterAll=allCount(p);
      if(after.done>=after.total&&before.done<before.total){
        setTimeout(()=>showSticker(game,()=>{if(afterAll.done>=afterAll.total&&beforeAll.done<beforeAll.total)showCertificate(true);}),700);
      }else setTimeout(()=>confetti(90),300);
    }
  };
  function allCount(p){let d=0,t=0;for(const g in LEVELS){const c=count(p,g);d+=c.done;t+=c.total;}return {done:d,total:t};}
  const STICKERS={num200:['🐶','小狗'],addsub:['🐱','小貓'],cm:['🦒','長頸鹿'],relation:['🐰','兔子'],capacity:['🐳','鯨魚'],
    twostep:['🐻','小熊'],bei:['🐼','貓熊'],'2548':['🦊','狐狸'],clock:['🦉','貓頭鷹'],'3679':['🐯','老虎'],area:['🐸','青蛙']};
  const NAMES={num200:'200 以內的數',addsub:'二位數的加減法',cm:'認識公分',relation:'加減應用',capacity:'容量',twostep:'加減兩步驟',
    bei:'幾的幾倍','2548':'2548 乘法',clock:'時間','3679':'3679 乘法',area:'面的大小比較'};
  window.mathStickers=STICKERS;
  const ORDER=['num200','addsub','cm','relation','capacity','twostep','bei','2548','clock','3679','area'];
  const css2=document.createElement('style');css2.textContent=`
  .ov{position:fixed;inset:0;z-index:100;background:rgba(43,35,64,.55);display:flex;align-items:center;justify-content:center;padding:16px;animation:fadeIn .25s}
  @keyframes fadeIn{from{opacity:0}}
  .ovc{background:#fff;border-radius:26px;padding:24px 20px;max-width:360px;width:100%;text-align:center;box-shadow:0 10px 0 rgba(0,0,0,.15)}
  .stk{font-size:110px;line-height:1.1;animation:popIn .8s cubic-bezier(.2,1.6,.4,1)}
  @keyframes popIn{0%{transform:scale(0) rotate(-40deg)}100%{transform:scale(1) rotate(0)}}
  .ovc h2{margin:6px 0;font-size:24px}.ovc p{margin:6px 0;color:#6b6280;font-size:16px;line-height:1.6}
  .ovb{display:block;width:100%;margin-top:14px;border:none;border-radius:14px;padding:13px;font:900 18px "Noto Sans TC",sans-serif;background:#f08c00;color:#fff;cursor:pointer;box-shadow:0 5px 0 #c26f00}
  .cert{background:#fffdf3;border:8px double #f2b705;border-radius:18px;padding:22px 16px;max-width:380px;width:100%;text-align:center;position:relative}
  .cert h1{font-size:34px;margin:4px 0;color:#c26f00;letter-spacing:6px}
  .cert .who{font-size:20px;font-weight:900;margin:14px 0 6px;white-space:nowrap}
  .cert input{font:900 22px "Noto Sans TC",sans-serif;border:none;border-bottom:3px solid #f2b705;background:transparent;text-align:center;width:120px;color:#2b2340;outline:none}
  .cert .body{font-size:17px;line-height:1.9;margin:8px 0}
  .cert .row{font-size:28px;letter-spacing:2px;margin:6px 0}
  .cert .date{color:#6b6280;font-size:14px;margin-top:8px}
  .album{background:#fff;border:3px solid #efe3cc;border-radius:18px;padding:12px;margin-bottom:14px}
  .album h3{margin:0 0 8px;font-size:17px;text-align:center}
  .album .g{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
  .album .s{aspect-ratio:1;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:30px;background:#f6f1e6}
  .album .s.no{color:#cfc6b4;font-size:20px;font-weight:900}
  .album .cb{display:block;margin:10px auto 0;border:none;border-radius:999px;padding:8px 18px;font:900 15px "Noto Sans TC",sans-serif;background:#f2b705;color:#fff;cursor:pointer}`;
  document.head.appendChild(css2);
  // 彩色紙花
  function confetti(n){
    try{const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:200';
      document.body.appendChild(c);const W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext('2d');
      const col=['#ff6b6b','#ffd43b','#51cf66','#4dabf7','#cc5de8','#ff922b'];
      const ps=Array.from({length:n},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,c:col[Math.floor(Math.random()*6)],a:Math.random()*6,va:(Math.random()-.5)*.3}));
      let t=0;(function f(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore();});
        if(++t<150)requestAnimationFrame(f);else c.remove();})();}catch(e){}
  }
  window.mathConfetti=confetti;
  let ac2;
  function fanfare(){try{ac2=ac2||new (window.AudioContext||window.webkitAudioContext)();if(ac2.state==='suspended')ac2.resume();const t0=ac2.currentTime;
    [[523,0,.15],[659,.15,.15],[784,.3,.15],[1047,.45,.35],[784,.85,.12],[1047,1.0,.6]].forEach(([f,t,d])=>{const o=ac2.createOscillator(),g=ac2.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+t);g.gain.exponentialRampToValueAtTime(.22,t0+t+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+t+d);o.connect(g);g.connect(ac2.destination);o.start(t0+t);o.stop(t0+t+d+.05);});}catch(e){}}
  function overlay(html){const o=document.createElement('div');o.className='ov';o.innerHTML=html;document.body.appendChild(o);return o;}
  function showSticker(g,next){
    const [e,n]=STICKERS[g]||['⭐','星星'];fanfare();confetti(180);
    const o=overlay(`<div class="ovc"><div style="font-weight:900;color:#f08c00;font-size:18px">🎉 你得到新貼紙！🎉</div>
      <div class="stk">${e}</div><h2>${n}貼紙</h2><p>「${NAMES[g]||''}」全部闖關完成！<br>到目錄的貼紙收藏冊看看吧</p>
      <button class="ovb">收下貼紙 ✨</button></div>`);
    o.querySelector('.ovb').onclick=()=>{o.remove();next&&next();};
  }
  function today(){const d=new Date();return `${d.getFullYear()} 年 ${d.getMonth()+1} 月 ${d.getDate()} 日`;}
  function showCertificate(celebrate){
    let name='';try{name=localStorage.getItem('math2026-name')||''}catch(e){}
    if(celebrate){fanfare();confetti(260);setTimeout(()=>confetti(200),900);}
    const o=overlay(`<div class="cert"><div style="font-size:40px">🏆</div><h1>獎　狀</h1>
      <div class="who">恭喜 <input id="certName" maxlength="8" placeholder="寫上名字" value="${name.replace(/"/g,'')}"> 同學</div>
      <div class="body">完成二年級上學期數學<br><b>11 個遊戲、44 關</b>全部闖關成功<br>榮獲「<b style="color:#c26f00">數學闖關王</b>」</div>
      <div class="row">${ORDER.map(g=>STICKERS[g][0]).join('')}</div>
      <div class="date">${today()}</div>
      <p style="font-size:14px;color:#6b6280;margin:10px 0 0">📸 可以截圖給老師看喔！</p>
      <button class="ovb">關閉</button></div>`);
    const inp=o.querySelector('#certName');inp.oninput=()=>{try{localStorage.setItem('math2026-name',inp.value)}catch(e){}};
    o.querySelector('.ovb').onclick=()=>o.remove();
  }
  window.mathCertificate=showCertificate;
  // 目錄頁
  function decorateIndex(){
    const list=document.getElementById('list');if(!list)return;const p=load();let D=0,T=0;
    list.querySelectorAll('a.game').forEach(a=>{
      const g=(a.getAttribute('href')||'').replace('.html','');if(!LEVELS[g])return;
      const c=count(p,g);D+=c.done;T+=c.total;
      a.querySelectorAll('.lvl-ok,.lvl-try').forEach(x=>x.remove());
      const t=document.createElement('span');
      if(c.done>=c.total){t.className='lvl-ok';t.textContent='🏅';}
      else{t.className='lvl-try';t.textContent=`${c.done} / ${c.total} 關`;}
      const go=a.querySelector('.go');a.insertBefore(t,go);});
    let box=document.getElementById('progLine');
    if(!box){box=document.createElement('div');box.id='progLine';list.parentNode.insertBefore(box,list);}
    const all=D>=T&&T>0;
    let alb=document.getElementById('album');
    if(!alb){alb=document.createElement('div');alb.id='album';alb.className='album';list.parentNode.insertBefore(alb,list);}
    alb.innerHTML='<h3>🎁 我的貼紙收藏冊</h3><div class="g">'+ORDER.map(g=>{const c=count(p,g);const ok=c.done>=c.total;
      return `<div class="s${ok?'':' no'}" title="${NAMES[g]}">${ok?STICKERS[g][0]:'?'}</div>`;}).join('')+'</div>'+
      (all?'<button class="cb" id="certBtn">🏆 看我的獎狀</button>':'<p style="text-align:center;font-size:13px;color:#9a91ad;margin:8px 0 0">一個遊戲全部闖完，就能得到一張貼紙</p>');
    const cb=document.getElementById('certBtn');if(cb)cb.onclick=()=>showCertificate(false);
    box.innerHTML=bar(D,T,'二上數學 '+T+' 關，')+(D>=T&&T>0?'<div class="prog all" style="text-align:center;font-size:20px">🎉 恭喜你！二上數學全部闖關成功！🎉</div>':'');
    if(!document.getElementById('resetProg')){
      const r=document.createElement('p');r.style.cssText='text-align:center;margin-top:10px';
      r.innerHTML='<button id="resetProg" style="border:none;background:none;color:#9a91ad;font-size:13px;text-decoration:underline;cursor:pointer">清除這台裝置的闖關紀錄</button>';
      document.querySelector('.wrap').appendChild(r);
      const b=r.firstChild;let armed=false;
      b.onclick=()=>{if(!armed){armed=true;b.textContent='確定要清除嗎？再按一次';setTimeout(()=>{armed=false;b.textContent='清除這台裝置的闖關紀錄';},4000);return;}
        window.mathProgressReset();armed=false;b.textContent='已清除';decorateIndex();};
    }
  }
  function init(){decorate();decorateIndex();
    const home=document.getElementById('home');
    if(home)new MutationObserver(()=>{if(!home.classList.contains('hidden'))decorate();}).observe(home,{attributes:true,attributeFilter:['class']});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
