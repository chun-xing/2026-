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
    if(stars>=2){p[game]=p[game]||{};p[game][mode]=true;save(p);}
    const res=document.getElementById('result');if(!res)return;
    let msg=document.getElementById('passMsg');
    if(!msg){msg=document.createElement('div');msg.id='passMsg';const st=document.getElementById('rStars');st&&st.parentNode.insertBefore(msg,st.nextSibling);}
    const c=count(p,game);
    if(stars>=2){msg.className='ok';msg.innerHTML=(was?'✅ 這一關已經闖過了，好厲害！':'✅ 這一關闖關成功！')+`<br>這個遊戲已闖過 ${c.done} / ${c.total} 關`+(c.done>=c.total?'<br>🏅 這個遊戲全部闖關完成！':'');}
    else{msg.className='no';msg.innerHTML='答對 8 題以上就能闖關成功<br>再試一次吧！💪';}
    decorate();
  };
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
