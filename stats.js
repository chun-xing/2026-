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
