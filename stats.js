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
  const LEVELS={num200:['blocks','place','money','compare','seq'],addsub:['add','sub','cmp','story','pick'],cm:['measure','shift','calc','unit'],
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
    if(stars>=2){p[game]=p[game]||{};p[game][mode]=true;save(p);if(!was){window.seatPass&&seatPass(game);window.classPass&&classPass();}}
    const res=document.getElementById('result');if(!res)return;
    let msg=document.getElementById('passMsg');
    if(!msg){msg=document.createElement('div');msg.id='passMsg';const st=document.getElementById('rStars');st&&st.parentNode.insertBefore(msg,st.nextSibling);}
    const c=count(p,game);
    if(stars>=2){msg.className='ok';msg.innerHTML=(was?'✅ 這一關已經闖過了，好厲害！':'✅ 這一關闖關成功！')+`<br>這個遊戲已闖過 ${c.done} / ${c.total} 關`+(c.done>=c.total?'<br>🏅 這個遊戲全部闖關完成！':'');}
    else{msg.className='no';msg.innerHTML='答對 8 題以上就能闖關成功<br>再試一次吧！💪';}
    window.stuckCheck&&stuckCheck(mode,stars);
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
      <div class="body">完成二年級上學期數學<br><b>11 個遊戲、${Object.values(LEVELS).reduce((s,l)=>s+l.length,0)} 關</b>全部闖關成功<br>榮獲「<b style="color:#c26f00">數學闖關王</b>」</div>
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

/* ===== 錯題本、座號、卡關提示、上課模式 ===== */
(function(){
  const game=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  const MK='math2026-mistakes',SK='math2026-seat',FK='math2026-fails',CK='math2026-class';
  const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
  const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

  /* --- 錯題本：答對兩次才拿掉，最多 60 題 --- */
  window.mistakeAdd=function(q){
    const list=get(MK,[]);const id=game+'|'+q.prompt+'|'+(q.visual||'').length+'|'+q.ans;
    const old=list.find(x=>x.id===id);
    if(old){old.ok=0;}else{list.push(Object.assign({id,game,ok:0,t:Date.now()},q));while(list.length>60)list.shift();}
    put(MK,list);
  };
  window.mistakeList=()=>get(MK,[]);
  window.mistakeHit=function(id,ok){const list=get(MK,[]);const it=list.find(x=>x.id===id);if(!it)return;
    if(ok){it.ok=(it.ok||0)+1;if(it.ok>=2)list.splice(list.indexOf(it),1);}else it.ok=0;put(MK,list);};

  /* --- 座號 --- */
  window.mathSeat=()=>get(SK,null);
  function askSeat(force){
    if(!force&&(get(SK,null)!==null||sessionStorage.getItem('seatSkip')))return;
    const o=document.createElement('div');o.className='ov';
    o.innerHTML=`<div class="ovc"><div style="font-size:44px">🙋</div><h2>你是幾號？</h2><p>選你的座號，老師才知道你闖了幾關</p>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px">${Array.from({length:35},(_,i)=>`<button data-n="${i+1}" style="border:none;border-radius:10px;padding:10px 0;font:900 18px 'Noto Sans TC',sans-serif;background:#f1f3ff;color:#2b2340;cursor:pointer">${i+1}</button>`).join('')}</div>
      <button class="ovb" id="seatSkip" style="background:#fff;color:#6b6280;box-shadow:none;border:2px solid #efe3cc;font-size:15px">我是老師或家長，先不用</button></div>`;
    document.body.appendChild(o);
    o.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;const before=get(SK,null);put(SK,n);o.remove();
      // 換座號時把這台裝置已闖過的關卡補記到新座號
      if(before!==n&&window.mathProgress){const p=mathProgress();for(const g in p)for(const m in p[g])if(p[g][m]){track2('seat'+n+'.total');track2('seat'+n+'.'+g);}}
      window.renderSeat&&renderSeat();});
    o.querySelector('#seatSkip').onclick=()=>{try{sessionStorage.setItem('seatSkip','1')}catch(e){}o.remove();};
  }
  window.askSeat=askSeat;
  function track2(k){try{const img=new Image();img.referrerPolicy='no-referrer';img.src='https://kounter.kerolloz.dev/badge/chun-xing-2026-math.'+k+'?t='+Date.now()+Math.random();}catch(e){}}
  window.seatPass=function(g){const n=get(SK,null);if(n===null)return;track2('seat'+n+'.total');track2('seat'+n+'.'+g);};

  /* --- 卡關提示 --- */
  const HINTS={
    num200:{_:'把數拆成「幾個百、幾個十、幾個一」。沒有的位要寫 0，例如 1 個百、0 個十、7 個一是 107。',
      money:'先數 100 元，再一個一個加上 50、10、5、1 元，不要只數有幾個錢幣。',compare:'先比百位，一樣再比十位，再一樣才比個位。',
      seq:'先看每次多了幾（1、2、5 或 10），再往下數。'},
    addsub:{_:'直式要對齊位數，從個位開始算。',pick:'找題目裡的關鍵字：「又、一共、合起來」用加法；「用掉、還剩、比…多幾、還要幾」用減法。',add:'個位加起來滿 10，就寫個位數字，再把 1 進到十位。',
      sub:'個位不夠減，向十位借 1 個十（10），十位記得要少 1。',cmp:'先把算式的答案算出來，再比大小。'},
    cm:{_:'量長度要從 0 開始對齊。',shift:'不是從 0 開始時，數一數中間有幾格，不能直接看尾巴的數字。',
      unit:'用一樣的東西量，數量多的比較長；量同一個東西時，用的東西越長，數量越少。'},
    relation:{_:'加法和減法是好朋友：□ + 18 = 45，□ 就是 45 − 18。',check:'減法用加法驗算：答案 + 減數 = 被減數。',
      story:'先想「原來、後來、一共」哪一個不知道，再決定用加法還是減法。'},
    capacity:{_:'比容量要用一樣的杯子；杯子一樣，水比較高的比較多。',keep:'水倒到別的杯子，沒有加也沒有倒掉，就一樣多。'},
    twostep:{_:'讀題目一句一句來：先算第一步，再用第一步的答案算第二步。',first:'第一步是題目最先發生的事：原來有多少，先加上或減掉第一次的變化。'},
    bei:{_:'一份有幾個寫在「的」前面，有幾份寫在「倍」前面：一盤 3 個、有 4 盤，是 3 的 4 倍。',
      add:'3 的 4 倍就是 4 個 3：3 + 3 + 3 + 3。',pic:'先看每一個框框有幾個，再數有幾個框框。',bar:'數一數藍紙條是由幾條紅紙條接起來的。'},
    '2548':{_:'背不起來的時候，用連加想：4 × 3 就是 4 + 4 + 4。也可以到「看乘法表」複習。'},
    '3679':{_:'背不起來的時候，用連加想：6 × 3 就是 6 + 6 + 6。也可以到「看乘法表」複習。'},
    clock:{_:'短針是時針，長針是分針。長針指著 12 時，短針指著幾就是幾時。',
      hm:'先看短針：在 3 和 4 中間就是 3 時。再看長針：一大格是 5 分鐘，5、10、15… 數過去。',
      blank:'沒有數字時，最上面是 12，右邊是 3，下面是 6，左邊是 9。',elapsed:'長針走 1 小格是 1 分鐘、1 大格是 5 分鐘；短針走 1 大格是 1 小時。',
      set:'整點時，長針指著 12，只要把短針轉到那個數字。'},
    area:{_:'比大小可以疊在一起比，或用一樣大的格子數一數，格子多的比較大。',unit:'格子大小不一樣，不能只比格數。'}
  };
  window.stuckCheck=function(mode,stars){
    // 每一輪結束都顯示這一關的小撇步（過關、沒過關都有）
    const f=get(FK,{});const k=game+':'+mode;
    if(stars>=2)delete f[k];else f[k]=(f[k]||0)+1;put(FK,f);
    const h=(HINTS[game]&&(HINTS[game][mode]||HINTS[game]._));if(!h)return;
    const msg=document.getElementById('passMsg');if(!msg)return;
    const d=document.createElement('div');d.className='stuck';
    const title=stars>=2?'小撇步（記起來，下次更快）':(f[k]>=2?'小撇步（先看這個再挑戰）':'小撇步');
    d.innerHTML=`<div style="font-size:30px">💡</div><b>${title}</b><div>${h}</div>`;
    msg.appendChild(d);
  };

  const css=document.createElement('style');css.textContent=`
  .stuck{background:#fff8d6;border:3px dashed #f2b705;border-radius:16px;padding:10px 12px;margin-top:10px;color:#5c4a00;font-size:16px;line-height:1.8;font-weight:700;text-align:left}
  .stuck b{display:block;text-align:center;font-size:18px;color:#c26f00}
  .stuck>div:first-child{text-align:center}
  #classBtn{position:absolute;top:10px;right:118px;z-index:50;border:2px solid rgba(0,0,0,.1);background:#fff;border-radius:999px;padding:6px 12px;font:900 14px "Noto Sans TC",sans-serif;color:#2b2340;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.08)}
  #classBtn.on{background:#f08c00;color:#fff}
  body.classmode .wrap{max-width:900px!important}
  body.classmode .prompt{font-size:38px!important}
  body.classmode .prompt.big{font-size:64px!important}
  body.classmode .opt{font-size:38px!important;padding:24px 6px!important}
  body.classmode .opt.sm{font-size:28px!important}
  body.classmode .q{font-size:80px!important}
  body.classmode .hint{font-size:24px!important}
  body.classmode .visual{zoom:1.35}
  body.classmode svg.clock{width:min(80vw,420px)!important}
  @media (max-width:600px){
    #classBtn{display:none!important}
    h1{font-size:clamp(22px,7vw,30px)!important}
    .sub{font-size:clamp(12px,3.6vw,15px)!important}
    .hud{gap:6px}
    .pill{white-space:nowrap;font-size:clamp(11px,3.5vw,15px)!important;padding:4px 9px!important}
    .prompt{font-size:clamp(17px,5.6vw,23px)!important}
    .prompt.big{font-size:clamp(26px,10vw,44px)!important;white-space:nowrap}
    .q{font-size:clamp(34px,12vw,56px)!important;white-space:nowrap}
    .opt{font-size:clamp(18px,6.5vw,25px)!important}
    .opts.three .opt{font-size:clamp(16px,5.2vw,22px)!important}
    .mode b{font-size:clamp(15px,4.6vw,17px)!important}
    .card{padding:clamp(12px,4vw,20px)!important}
  }
  .seatTag{text-align:center;font-size:14px;color:#6b6280;margin:-8px 0 14px}
  .seatTag button{border:none;background:none;color:#7048e8;font-weight:700;text-decoration:underline;cursor:pointer;font-size:14px}
  .mbook{display:flex;align-items:center;gap:14px;text-decoration:none;color:inherit;background:#fff;border:3px solid #f5c2c2;border-radius:22px;padding:12px 16px;box-shadow:0 5px 0 #f5c2c2;margin-bottom:14px}
  .mbook .n{margin-left:auto;background:#e74c3c;color:#fff;border-radius:999px;padding:2px 10px;font-weight:900}`;
  document.head.appendChild(css);

  /* --- 上課模式開關（遊戲頁才有） --- */
  function classToggle(){
    if(game==='index'||game==='teacher'||game==='review'&&false)return;
    if(!document.getElementById('home'))return;
    const on=get(CK,false);document.body.classList.toggle('classmode',!!on);
    const b=document.createElement('button');b.id='classBtn';
    const r=()=>{const v=document.body.classList.contains('classmode');b.textContent=v?'📺 上課模式：開':'📺 上課模式';b.classList.toggle('on',v);};
    b.onclick=()=>{const v=!document.body.classList.contains('classmode');document.body.classList.toggle('classmode',v);put(CK,v);r();};
    document.body.appendChild(b);r();
  }

  /* --- 目錄頁：座號＋錯題本入口 --- */
  window.renderSeat=function(){
    const list=document.getElementById('list');if(!list)return;
    let t=document.getElementById('seatTag');
    if(!t){t=document.createElement('div');t.id='seatTag';t.className='seatTag';const prog=document.getElementById('progLine')||list;prog.parentNode.insertBefore(t,prog);}
    const n=get(SK,null);t.innerHTML=n!==null?`我是 <b>${n}</b> 號 <button id="seatChg">更改</button>`:`<button id="seatChg">🙋 選我的座號</button>`;
    document.getElementById('seatChg').onclick=()=>askSeat(true);
    let mb=document.getElementById('mbook');const c=get(MK,[]).length;
    if(!mb){mb=document.createElement('a');mb.id='mbook';mb.className='mbook';mb.href='review.html';list.parentNode.insertBefore(mb,list);}
    mb.innerHTML=`<span style="font-size:32px">📒</span><div><b style="font-size:18px">我的錯題本</b><div style="font-size:13px;color:#6b6280">${c?'把答錯的題目再練一次，答對兩次就過關':'目前沒有錯題，好厲害！'}</div></div>${c?`<span class="n">${c} 題</span>`:''}`;
  };
  function init(){
    classToggle();
    if(game==='index'){renderSeat();setTimeout(()=>askSeat(false),600);}
    else if(game!=='teacher'&&game!=='review'&&document.getElementById('home'))setTimeout(()=>askSeat(false),600);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ===== 全班一起闖關：只算全班總數，不列名字 ===== */
(function(){
  const K='chun-xing-2026-math.class.total';
  window.classPass=function(){try{const i=new Image();i.referrerPolicy='no-referrer';i.src='https://kounter.kerolloz.dev/badge/'+K+'?t='+Date.now();}catch(e){}};
  function render(){
    const list=document.getElementById('list');if(!list)return;
    let box=document.getElementById('classBox');
    if(!box){box=document.createElement('div');box.id='classBox';
      box.style.cssText='background:linear-gradient(135deg,#e7f5ff,#f3f0ff);border:3px solid #c5d9f5;border-radius:18px;padding:12px 14px;margin-bottom:14px;text-align:center';
      const anchor=document.getElementById('album')||list;anchor.parentNode.insertBefore(box,anchor);}
    const img=`<img alt="" referrerpolicy="no-referrer" style="height:24px;vertical-align:middle" src="https://kounter.kerolloz.dev/badge/${K}?silent=true&label=&color=7048e8&style=for-the-badge&t=${Date.now()}" onerror="this.closest('#classBox').style.display='none'">`;
    box.innerHTML=`<div style="font-size:28px">🤝</div><div style="font-weight:900;font-size:17px;line-height:1.9">全班已經一起闖過 ${img} 關！</div><div style="font-size:13px;color:#6b6280">每個人闖過一關新的關卡，全班就加 1</div>`;
    // 讀得到數字時，換成大字＋下一個目標
    fetch('https://kounter.kerolloz.dev/count/'+K,{referrerPolicy:'no-referrer'}).then(r=>r.json()).then(d=>{
      const n=+d.count;if(!isFinite(n))return;
      const goals=[50,100,200,300,500,800,1000,1320,2000];const g=goals.find(x=>x>n)||n+500;const prev=[0,...goals].filter(x=>x<=n).pop();
      box.innerHTML=`<div style="font-size:28px">🤝</div><div style="font-weight:900;font-size:17px">全班已經一起闖過</div>
        <div style="font-weight:900;font-size:40px;color:#7048e8;line-height:1.1">${n} <span style="font-size:18px">關</span></div>
        <div style="height:12px;background:#dfe7f5;border-radius:99px;overflow:hidden;margin:8px 0 4px"><i style="display:block;height:100%;width:${Math.min(100,(n-prev)/(g-prev)*100)}%;background:linear-gradient(90deg,#7048e8,#4dabf7)"></i></div>
        <div style="font-size:14px;color:#6b6280">下一個目標：全班 ${g} 關，還差 ${g-n} 關！加油！</div>`;
    }).catch(()=>{});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();
