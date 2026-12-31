/* Happy New Year 2027 poster: 1 and 2 January only, goes away by itself (Jay, 1 Jan 2027). Shown once per visit; any tap closes it. */
(function(){try{
  var END=Date.UTC(2027,0,2,20,0,0),K='ny2027',done=false,box=null,n=0;
  if(Date.now()>=END||window.top!==window.self)return;
  if(/^\/(admin|portal|connect|api)/i.test(location.pathname)||/pay|foloosi|status|order/i.test(location.search+location.hash))return;
  try{if(sessionStorage.getItem(K))return;}catch(e){}
  var me=document.currentScript&&document.currentScript.src||'/ny2027.js',img=new Image();
  function close(){done=true;try{sessionStorage.setItem(K,'1');}catch(e){}if(box){box.style.opacity='0';setTimeout(function(){if(box&&box.parentNode)box.parentNode.removeChild(box);},260);}document.removeEventListener('keydown',key,true);}
  function key(e){if(e.key==='Escape')close();}
  function show(){
    if(done)return;
    if(!box){
      box=document.createElement('div');box.id='ny2027';box.setAttribute('role','dialog');box.setAttribute('aria-label','Happy New Year 2027 from OWN.CAR');
      box.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:rgba(3,4,12,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px calc(env(safe-area-inset-bottom,0px) + 14px);opacity:0;transition:opacity .25s;box-sizing:border-box;cursor:pointer';
      img.alt='Happy New Year 2027. OWN.CAR wishes you and your family a healthy, happy and prosperous year. WhatsApp 058 996 6706';
      img.style.cssText='display:block;width:auto;height:auto;max-width:100%;max-height:calc(100% - 62px);min-height:0;border-radius:18px;box-shadow:0 20px 70px rgba(0,0,0,.7),0 0 0 1px rgba(224,180,60,.45)';
      var b=document.createElement('button');b.type='button';b.textContent='Continue';
      b.style.cssText='flex:none;border:0;border-radius:999px;padding:0 44px;height:48px;font:700 16px/48px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#171102;background:linear-gradient(170deg,#ffeaa8,#e2b440 45%,#c08d1c);cursor:pointer';
      box.appendChild(img);box.appendChild(b);box.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();close();},true);
      document.addEventListener('keydown',key,true);
    }
    if(!box.isConnected&&document.body){document.body.appendChild(box);setTimeout(function(){if(!done)box.style.opacity='1';},30);}
  }
  /* The page is unpacked after loading and its first content is replaced: put the poster back if that happens. */
  img.onload=function(){show();var t=setInterval(function(){if(done||++n>60){clearInterval(t);return;}show();},300);};
  img.src=me.replace(/ny2027\.js.*$/,'ny2027.jpg');
}catch(e){}})();
