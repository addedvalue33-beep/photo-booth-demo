/* Flash Company motion layer (tiny). Reads tokens from motion.css :root.
   Transform and opacity only. Disabled on test URLs so automated tests stay deterministic. */
(function(){
'use strict';
var Q=location.search;
if(/autotest|btest|nomotion|freeze|[?&]fz=/i.test(Q))return;
var D=document,H=D.documentElement;
/* fx=2 layer is the default; ?fx=1 (or localStorage fcm_fx=1) returns to the first-spec layer */
var V2=!(/[?&]fx=1/.test(Q)||(function(){try{return localStorage.getItem('fcm_fx')==='1'}catch(e){return false}})());
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var cs=getComputedStyle(H);
function tok(n,d){var v=cs.getPropertyValue(n).trim();return v||d}
function ms(n,d){var v=parseFloat(tok(n,d));return isNaN(v)?parseFloat(d):v}
var OUT=tok('--m-out','cubic-bezier(.2,.8,.2,1)'),SPR=tok('--m-spring','cubic-bezier(.34,1.56,.64,1)'),IN=tok('--m-in','cubic-bezier(.4,0,1,1)');
var MICRO=ms('--m-micro','120'),UI=ms('--m-ui','240'),HERO=ms('--m-hero','500'),STAG=ms('--m-stagger','60'),CMAX=Math.min(24,ms('--m-confetti-max','24'));
function $(i){return D.getElementById(i)}
function an(el,kf,o){if(!el||!el.animate)return null;try{return el.animate(kf,o)}catch(e){return null}}
function fade(el){return an(el,[{opacity:0},{opacity:1}],{duration:100,easing:'linear'})}
function vib(n){try{if(navigator.vibrate)navigator.vibrate(n)}catch(e){}}
function mk(tag,cls,par){var e=D.createElement(tag);if(cls)e.className=cls;if(par)par.appendChild(e);return e}
D.addEventListener('visibilitychange',function(){H.classList.toggle('m-hidden',D.hidden)});
function onceNodes(root,sel,fn){new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&n.matches&&n.matches(sel))fn(n)})})}).observe(root,{childList:true})}

/* confetti: DOM divs, max 24, 1.2 s, transform+opacity */
function confetti(x,y){
  if(RM)return;
  var L=mk('div','m-layer',D.body),cols=['#FFD23F','#FF5C8A','#4CC9F0','#F5F1E8'];
  for(var i=0;i<CMAX;i++){
    var p=mk('i','',L),a=Math.PI*2*i/CMAX+Math.random()*.4,d=90+Math.random()*130;
    p.style.cssText='width:8px;height:12px;background:'+cols[i%4]+';left:'+x+'px;top:'+y+'px;border-radius:2px';
    an(p,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d+80)+'px) rotate('+(Math.random()*540)+'deg)',opacity:0}],{duration:1200,easing:OUT,fill:'forwards'});
  }
  setTimeout(function(){L.remove()},1300);
}
function isDE(){return /^de/i.test(H.lang||'')||/[?&]lang=de/i.test(Q)}
function lvName(n){n=(n||'').replace(/^\s*(Level|Stufe)\s*/i,'').trim();if(isDE()&&/^silver$/i.test(n))n='Silber';return n}
function lvUp(n){return (isDE()?'Level-up: ':'Level up: ')+lvName(n)}
function countUp(el,to,dur){
  if(!el)return;to=parseInt(to,10);if(isNaN(to)||RM)return;
  var t0=performance.now();el._cu=1;el.textContent='0';
  (function f(t){var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=String(Math.round(to*e));if(k<1)requestAnimationFrame(f);else el._cu=0})(t0);
}

/* ---------- booth ---------- */
function booth(){
  var st=$('stage');if(!st)return;
  var pulseT=0,fc=$('flashcut');
  window.FCM={flash:function(){var f=$('flashcut');if(!f)return;an(f,[{opacity:RM?.5:.9},{opacity:0}],{duration:RM?100:180,easing:'ease-out'})}};

  function finScreen(s){
    var fs=$('finsc');if(!fs||RM)return;
    var fin=parseInt(fs.textContent,10)||0,nm=fin>=300?'Star':fin>=200?'Gold':fin>=100?'Silver':'Bronze';
    [].forEach.call(s.querySelectorAll('.m-slices,.m-lvbar,.m-ribbon'),function(e){e.remove()});
    countUp(fs,fin,900);
    var anchor=s.querySelector('.sub'),host=anchor?anchor.parentNode:s;
    if(V2){
      var w=mk('div','m-slices');w.style.cssText='display:flex;gap:4px;height:34px;width:min(86vw,460px);margin:6px auto;border-radius:10px;overflow:hidden';
      var names=['Bronze',isDE()?'Silber':'Silver','Gold','Star'],cols=['#C58A5B','#C9CED6','#FFD23F','#FF5C8A'],lv=fin>=300?3:fin>=200?2:fin>=100?1:0;
      names.forEach(function(n,i){var d=mk('div','',w);d.textContent=n;d.style.cssText='flex:'+(i===lv?'3':'1')+' 1 0;min-width:0;background:'+cols[i]+';color:#14122B;font:700 12px/34px Arial;text-align:center;overflow:hidden;opacity:'+(i<=lv?1:.45);if(i===lv)an(d,[{flexGrow:1},{flexGrow:3}],{duration:450,easing:OUT})});
      host.insertBefore(w,anchor?anchor.nextSibling:null);
    }
    var bar=mk('div','m-lvbar'),u=mk('i','',bar);bar.style.cssText='width:min(86vw,460px);margin:6px auto';
    host.insertBefore(bar,anchor?anchor.nextSibling:null);
    var tgt=fin>=300?1:Math.max(.04,(fin%100)/100);
    an(u,[{transform:'scaleX(0)'},{transform:'scaleX('+tgt+')'}],{duration:700,easing:OUT,fill:'forwards'});
    if(nm!=='Bronze'){
      var r=mk('div','m-ribbon',s);r.textContent=lvUp(nm);r.style.top='72px';
      an(r,[{transform:'translateX(-110%)'},{transform:'none'}],{duration:UI*2,easing:OUT,fill:'backwards'});
      setTimeout(function(){r.remove()},3500);
      if(V2){var bb=fs.getBoundingClientRect();var L=mk('div','',s);L.style.cssText='position:fixed;left:0;top:0;pointer-events:none;width:100%;height:100%;overflow:hidden';ripple(bb.left+bb.width/2,bb.top+bb.height/2,L);setTimeout(function(){L.remove()},900)}
      else{var b2=fs.getBoundingClientRect();if(nm==='Gold'||nm==='Star')confetti(b2.left+b2.width/2,b2.top+b2.height/2)}
    }
  }
  var h1ob=null;
  function wrapH1(h){
    if(!h||RM)return;
    if(!h.querySelector('.m-w')&&h.children.length===0&&h.textContent.trim()){
      var w=h.textContent.split(' ');h.textContent='';
      w.forEach(function(t,i){var sp=mk('span','m-w',h);sp.style.display='inline-block';sp.textContent=t+(i<w.length-1?'\u00a0':'');
        an(sp,[{transform:'translateY(16px)',opacity:0},{transform:'none',opacity:1}],{duration:HERO,delay:i*STAG,easing:OUT,fill:'backwards'})});
    }
    if(!h1ob){h1ob=new MutationObserver(function(){if(!h.querySelector('.m-w')&&D.getElementById('s0').classList.contains('on')){h1ob.disconnect();wrapH1(h);h1ob.observe(h,{childList:true})}});h1ob.observe(h,{childList:true})}
  }
  function onScreen(s){
    var id=s.id;
    if(id==='s1'||id==='s8')return; /* consent: no motion */
    if(RM){fade(s);return}
    if(id==='s0'){
      var lg=$('logoimg_idle');if(lg&&lg.style.display!=='none')an(lg,[{transform:'translateY(-60px) scale(.8)',opacity:0},{transform:'none',opacity:1}],{duration:HERO,easing:SPR});
      wrapH1(s.querySelector('h1'));
      var b=s.querySelector('.btn.main');
      if(b){b.classList.add('m-pulse');clearTimeout(pulseT);pulseT=setTimeout(function(){b.classList.remove('m-pulse')},20000)}
    }
    if(id==='s4'||id==='s10'){streak=0;hideStreak()}
    if(id==='s10')finScreen(s);
  }
  new MutationObserver(function(ms){ms.forEach(function(m){var t=m.target;if(t.classList&&t.classList.contains('scr')&&t.classList.contains('on')&&!(m.oldValue||'').split(' ').includes('on'))onScreen(t)})}).observe(st,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
  var s0=$('s0');if(s0&&s0.classList.contains('on'))onScreen(s0);
  var s10i=$('s10');if(s10i&&s10i.classList.contains('on'))onScreen(s10i);

  /* countdown */
  var cnt=$('count');
  if(cnt&&!RM){
    var ring=null,C=2*Math.PI*54,svgNS='http://www.w3.org/2000/svg';
    var svg=D.createElementNS(svgNS,'svg');svg.setAttribute('class','m-ring');svg.setAttribute('viewBox','0 0 120 120');svg.setAttribute('aria-hidden','true');
    svg.style.cssText='width:min(52vw,320px);height:min(52vw,320px);left:50%;top:50%;margin:calc(min(52vw,320px)/-2) 0 0 calc(min(52vw,320px)/-2)';
    var c1=D.createElementNS(svgNS,'circle');c1.setAttribute('class','bg');c1.setAttribute('cx',60);c1.setAttribute('cy',60);c1.setAttribute('r',54);
    ring=D.createElementNS(svgNS,'circle');ring.setAttribute('cx',60);ring.setAttribute('cy',60);ring.setAttribute('r',54);ring.setAttribute('stroke-dasharray',C);
    svg.appendChild(c1);svg.appendChild(ring);
    var s2=$('s2');if(s2){s2.style.position=s2.style.position||'';s2.insertBefore(svg,s2.firstChild)}
    var tick=function(){
      if(V2)an(cnt,[{transform:'scaleX(1.3)',opacity:0},{transform:'scaleX(1)',opacity:1}],{duration:250,easing:OUT});else an(cnt,[{transform:'scale(1.6)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:300,easing:OUT});
      ring.setAttribute('stroke-dashoffset',0);
      an(ring,[{strokeDashoffset:C},{strokeDashoffset:0}],{duration:1000,easing:'linear'});
    };
    new MutationObserver(tick).observe(cnt,{childList:true,characterData:true,subtree:true});
  }else if(cnt){new MutationObserver(function(){fade(cnt)}).observe(cnt,{childList:true,characterData:true,subtree:true})}

  /* game */
  var f=$('field'),sc=$('sc'),streak=0,last=0,badge=null,lastPt={x:innerWidth/2,y:innerHeight/2};
  D.addEventListener('pointerdown',function(e){lastPt={x:e.clientX,y:e.clientY}},true);
  function hideStreak(){if(badge)badge.style.display='none'}
  function showStreak(n){
    if(RM)return;
    if(!badge){badge=mk('div','',f||D.body);badge.id='m-streak'}
    badge.textContent='x'+n;badge.style.display='block';
    an(badge,[{transform:'scale(.4)',opacity:0},{transform:'scale(1.25)',opacity:1},{transform:'scale(1)',opacity:1}],{duration:MICRO*2+UI/2,easing:SPR});
  }
  function pos(p){return {x:parseFloat(p.style.left)||0,y:parseFloat(p.style.top)||0}}
  if(f){
    onceNodes(f,'.fp',function(p){
      var tx=p.textContent||'',now=Date.now(),q=pos(p);
      if(RM)return;
      if(tx.charAt(0)==='+'){
        streak=(now-last<1300)?streak+1:1;last=now;
        if(streak>=3){showStreak(streak)}
        var g=mk('i','m-ghost',f);g.style.cssText='position:absolute;left:'+(q.x-30)+'px;top:'+q.y+'px;width:64px;height:64px;border-radius:50%;background:radial-gradient(circle,#FFD23F,#FF8A3D);pointer-events:none';
        an(g,[{transform:'scale(1)',opacity:1},{transform:'scale(0)',opacity:0}],{duration:UI,easing:IN,fill:'forwards'});setTimeout(function(){g.remove()},300);
        if(V2)stretch(g,q);if(tx==='+30'||parseInt(tx,10)>=30)golden(q.x-30+32,q.y+32);
      }else{
        streak=0;
        if(badge&&badge.style.display!=='none'){an(badge,[{transform:'translateY(0)',opacity:1},{transform:'translateY(40px)',opacity:0}],{duration:UI,easing:IN}).onfinish=hideStreak}
        an(f,[{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(-3px)'},{transform:'translateX(0)'}],{duration:MICRO,easing:'linear'});
      }
    });
  }
  function stretch(g,q){var fr=f.getBoundingClientRect(),tx2=(lastPt.x-fr.left)-(q.x+2),ty2=(lastPt.y-fr.top)-(q.y+32);var d=Math.max(1,Math.hypot(tx2,ty2)),k=Math.min(1,60/d);g.getAnimations().forEach(function(a){a.cancel()});an(g,[{transform:'none',opacity:1},{transform:'translate('+tx2*k+'px,'+ty2*k+'px) scaleY(1.5) skewX('+(tx2>0?-12:12)+'deg)',opacity:1,offset:.45},{transform:'scale(0)',opacity:0}],{duration:450,easing:OUT,fill:'forwards'})}
  function ripple(x,y,par){for(var i=0;i<2;i++){var r=mk('i','',par);r.style.cssText='position:absolute;left:'+(x-60)+'px;top:'+(y-60)+'px;width:120px;height:120px;border-radius:50%;border:3px solid #FFD23F;pointer-events:none';an(r,[{transform:'scale(.2)',opacity:.9},{transform:'scale(2.4)',opacity:0}],{duration:500,delay:i*120,easing:OUT,fill:'both'});(function(r){setTimeout(function(){r.remove()},800)})(r)}}
  function golden(x,y){
    if(V2){ripple(x,y,f);vib(30);var s2=mk('i','m-ghost',f);s2.textContent='\u2605';s2.style.cssText='position:absolute;left:'+(x-24)+'px;top:'+(y-24)+'px;width:48px;height:48px;font:700 44px/48px Arial;color:#FFD23F;text-align:center;pointer-events:none';an(s2,[{transform:'rotate(0) scale(.4)',opacity:1},{transform:'rotate(360deg) scale(1)',opacity:0}],{duration:450,easing:OUT,fill:'forwards'});setTimeout(function(){s2.remove()},500);return}
    var gl=mk('i','m-glow',f);gl.style.cssText='left:'+(x-60)+'px;top:'+(y-60)+'px;width:120px;height:120px';
    an(gl,[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1.2)'},{opacity:0,transform:'scale(1.4)'}],{duration:400,easing:OUT,fill:'forwards'});
    var star=mk('i','m-ghost',f);star.textContent='\u2605';star.style.cssText='position:absolute;left:'+(x-24)+'px;top:'+(y-24)+'px;width:48px;height:48px;font:700 44px/48px Arial;color:#FFD23F;text-align:center;pointer-events:none';
    an(star,[{transform:'rotate(0) scale(.4)',opacity:1},{transform:'rotate(180deg) scale(1.2)',opacity:1,offset:.6},{transform:'rotate(360deg) scale(1)',opacity:0}],{duration:UI*2+MICRO,easing:OUT,fill:'forwards'});
    for(var i=0;i<12;i++){var s=mk('i','m-spark',f),a=Math.PI*2*i/12;s.style.left=x+'px';s.style.top=y+'px';
      an(s,[{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*40+'px,'+Math.sin(a)*40+'px) scale(0)',opacity:0}],{duration:500,easing:OUT,fill:'forwards'})}
    setTimeout(function(){gl.remove();star.remove();[].forEach.call(f.querySelectorAll('.m-spark'),function(e){e.remove()})},700);
    vib(30);
  }
  /* score pop */
  if(sc&&!RM){var lastS=sc.textContent;new MutationObserver(function(){if(sc.textContent!==lastS){lastS=sc.textContent;an(sc,[{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:150,easing:OUT})}}).observe(sc,{childList:true,characterData:true,subtree:true})}

  /* result card */
  var pe=$('pe');
  window.FCM.demoResult=function(score,lang){
    var p=$('pe');if(!p)return;score=+score||250;var nm=score>=300?'Star':score>=200?'Gold':score>=100?'Silver':'Bronze';
    if(lang==='de')H.lang='de';
    p.classList.remove('show');var m=p.querySelector('.m-slices');if(m)m.remove();m=p.querySelector('.m-lvbar');if(m)m.remove();
    p._fin=score;$('pe-s').textContent='0';$('pe-lv').textContent=(lang==='de'?'Stufe ':'Level ')+(lang==='de'&&nm==='Silver'?'Silber':nm);
    p.style.transform='translate(16px,40px) scale(.62)';p.style.opacity='';
    setTimeout(function(){p.classList.add('show')},30);hold(score,lang);
  };
  function hold(sc,lang){var p=$('pe'),nm=sc>=300?'Star':sc>=200?'Gold':sc>=100?'Silver':'Bronze',lbl=(lang==='de'?'Stufe ':'Level ')+(lang==='de'&&nm==='Silver'?'Silber':nm),n=0;
    clearInterval(window.__fxhold);var iv=window.__fxhold=setInterval(function(){if(++n>150){clearInterval(iv);return}var s=$('pe-s'),b=$('pe-lv');if(s&&!s._cu&&s.textContent!==String(sc))s.textContent=String(sc);if(b&&b.textContent!==lbl)b.textContent=lbl},200)}
  var dm=/[?&]fxdemo=(\d+)/.exec(Q);if(dm)setTimeout(function(){FCM.demoResult(dm[1],/lang=de/.test(Q)?'de':'')},900);
  if(pe){
    var wasShow=false;
    new MutationObserver(function(){
      var on=pe.classList.contains('show');
      if(on&&!wasShow){wasShow=true;result(pe)}else if(!on)wasShow=false;
    }).observe(pe,{attributes:true,attributeFilter:['class']});
  }
  function result(pe){
    var kids=[].slice.call(pe.children);
    if(RM){kids.forEach(fade);return}
    kids.forEach(function(k){an(k,[{transform:'translateY(40px)',opacity:0},{transform:'none',opacity:1}],{duration:400,easing:OUT,fill:'backwards'})});
    var s=$('pe-s'),fin=s?(pe._fin!=null?pe._fin:(parseInt(s.textContent,10)||0)):0;pe._fin=null;if(s)countUp(s,fin,900);
    var row=pe.querySelector('.score');
    if(row&&!pe.querySelector('.m-lvbar')){var bar=mk('div','m-lvbar');var u=mk('i','',bar);row.parentNode.insertBefore(bar,row.nextSibling);
      var tgt=fin>=300?1:Math.max(.04,(fin%100)/100);
      an(u,[{transform:'scaleX(0)'},{transform:'scaleX('+tgt+')'}],{duration:700,easing:OUT,fill:'forwards'})}
    if(V2)slices(pe,fin);
    var b=$('pe-lv'),name=(b&&b.textContent||'').trim();
    if(b&&/gold|star/i.test(name)){
      an(b,[{transform:'rotateY(180deg)'},{transform:'rotateY(0)'}],{duration:HERO,easing:OUT});
      var r=mk('div','m-ribbon',pe);r.textContent=lvUp(name);
      an(r,[{transform:'translateX(-110%)'},{transform:'none'}],{duration:UI*2,easing:OUT,fill:'backwards'});
      setTimeout(function(){r.remove()},3500);
      var bb=pe.getBoundingClientRect();if(V2){var L=mk('div','',pe);L.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden';ripple(bb.width/2,bb.height*.3,L);setTimeout(function(){L.remove()},900)}else confetti(bb.left+bb.width/2,bb.top+bb.height*.3);
    }else if(b&&/silver|silber/i.test(name)){
      an(b,[{transform:'rotateY(180deg)'},{transform:'rotateY(0)'}],{duration:HERO,easing:OUT});
      var r2=mk('div','m-ribbon',pe);r2.textContent=lvUp(name);an(r2,[{transform:'translateX(-110%)'},{transform:'none'}],{duration:UI*2,easing:OUT,fill:'backwards'});setTimeout(function(){r2.remove()},3500);
    }
  }
}

function slices(pe,sc){
  if(pe.querySelector('.m-slices'))return;var row=pe.querySelector('.score');if(!row)return;
  var lv=sc>=300?3:sc>=200?2:sc>=100?1:0,names=['Bronze',isDE()?'Silber':'Silver','Gold','Star'],cols=['#C58A5B','#C9CED6','#FFD23F','#FF5C8A'];
  var w=mk('div','m-slices');w.style.cssText='display:flex;gap:4px;height:34px;margin:8px 0;border-radius:10px;overflow:hidden';
  names.forEach(function(n,i){var d=mk('div','',w);d.textContent=n;d.style.cssText='flex:'+(i===lv?'3':'1')+' 1 0;min-width:0;background:'+cols[i]+';color:#14122B;font:700 11px/34px Arial;text-align:center;overflow:hidden;white-space:nowrap;opacity:'+(i<=lv?1:.45);
    if(i===lv)an(d,[{flexGrow:1},{flexGrow:3}],{duration:450,easing:OUT})});
  row.parentNode.insertBefore(w,row.nextSibling);
}
/* v2: particle logo on one canvas, max 400 dots, halves on slow frames, paused when hidden */
function particles(){
  var s0=$('s0');if(!s0)return;
  var cv=mk('canvas','m-pcv',s0),W=300,Hh=110,ctx=cv.getContext('2d');cv.width=W;cv.height=Hh;
  cv.style.cssText='display:block;width:min(70vw,300px);height:auto;aspect-ratio:300/110;margin:0 auto;pointer-events:none';
  var h=s0.querySelector('h1');if(h)s0.insertBefore(cv,h);
  var o=D.createElement('canvas');o.width=W;o.height=Hh;var c2=o.getContext('2d');c2.fillStyle='#fff';c2.font='900 64px Arial,sans-serif';c2.textAlign='center';c2.textBaseline='middle';c2.fillText('FLASH',W/2,Hh/2);
  var d=c2.getImageData(0,0,W,Hh).data,pts=[];for(var y=0;y<Hh;y+=3)for(var x=0;x<W;x+=3)if(d[(y*W+x)*4+3]>128)pts.push([x,y]);
  while(pts.length>400)pts.splice(Math.floor(Math.random()*pts.length),1);
  var P=pts.map(function(p){return{tx:p[0],ty:p[1],x:Math.random()*W,y:Math.random()*Hh}});
  var n=P.length,t0=performance.now(),mode='in',slow=0,run=true;
  function scatter(){P.forEach(function(p){p.sx=p.x;p.sy=p.y;p.ox=Math.random()*W;p.oy=Math.random()*Hh});mode='out';t0=performance.now()}
  function snap(){P.forEach(function(p){p.sx=p.x;p.sy=p.y});mode='in';t0=performance.now()}
  var last=performance.now();
  function frame(t){
    if(!run)return;requestAnimationFrame(frame);
    if(D.hidden||!s0.classList.contains('on'))return;
    var dt=t-last;last=t;if(dt>28&&++slow>5&&n>50){n=Math.floor(n/2);slow=0}
    var k=Math.min(1,(t-t0)/700),e=k>=1?1:(1-Math.pow(1-k,3))*(1+.1*Math.sin(k*Math.PI));
    ctx.clearRect(0,0,W,Hh);ctx.fillStyle='#FFD23F';
    for(var i=0;i<n;i++){var p=P[i],x,y;
      if(mode==='out'){x=p.sx+(p.ox-p.sx)*e;y=p.sy+(p.oy-p.sy)*e}else{x=p.sx+(p.tx-p.sx)*e;y=p.sy+(p.ty-p.sy)*e}
      p.x=x;p.y=y;ctx.fillRect(x-1.5,y-1.5,3,3)}
  }
  if(RM){P.forEach(function(p){p.x=p.tx;p.y=p.ty});ctx.fillStyle='#FFD23F';P.forEach(function(p){ctx.fillRect(p.x-1.5,p.y-1.5,3,3)});return}
  requestAnimationFrame(frame);snap();
  var b=s0.querySelector('.btn.main');if(b)b.addEventListener('pointerdown',function(){scatter();setTimeout(snap,350)},true);
  new MutationObserver(function(){if(s0.classList.contains('on')&&mode==='out')snap()}).observe(s0,{attributes:true,attributeFilter:['class']});
  var hh=s0.querySelector('h1');if(hh)hh.style.color='#FFD23F';
}
/* v2: scramble text through characters (10 frames x 40 ms) */
function scramble(el,txt){
  if(RM||!el)return;el._b=1;var ch='#%&*+=?@01',i=0,iv=setInterval(function(){i++;if(i>=10){el.textContent=txt;el._b=0;clearInterval(iv);return}
    el.textContent=txt.replace(/\S/g,function(c,j){return j<i*txt.length/10?c:ch[(Math.random()*ch.length)|0]})},40);
}
/* v2: exploded view of the card, once */
function explode(card){
  if(RM)return;var parts=[card.querySelector('#photo'),card.querySelector('.scorerow'),card.querySelector('.reward,.challenge,#d3chal')].filter(Boolean);
  parts.forEach(function(p,i){var dy=(i-1)*12;an(p,[{transform:'translateY(0)'},{transform:'translateY('+dy+'px)',offset:.5},{transform:'translateY(0)'}],{duration:600,delay:300,easing:OUT})});
}
/* v2: two-layer drag parallax, 8 px */
function parallax(){
  var art=D.querySelector('.heroart');if(!art||RM)return;var ph=D.querySelector('.mphone'),chips=[].slice.call(D.querySelectorAll('.mchip')),dr=false,x0=0,y0=0;
  function mv(dx,dy){dx=Math.max(-1,Math.min(1,dx/60));dy=Math.max(-1,Math.min(1,dy/60));if(ph)ph.style.translate=(dx*8)+'px '+(dy*8)+'px';chips.forEach(function(c){c.style.translate=(-dx*8)+'px '+(-dy*8)+'px'})}
  art.style.touchAction='pan-y';
  art.addEventListener('pointerdown',function(e){dr=true;x0=e.clientX;y0=e.clientY});
  addEventListener('pointermove',function(e){if(dr)mv(e.clientX-x0,e.clientY-y0)});
  addEventListener('pointerup',function(){dr=false;mv(0,0)});
}
/* ---------- TV ---------- */
function tv(){
  var tm=$('tm');if(!tm)return;
  var prev={},busy=0;
  function rows(){return [].slice.call(tm.querySelectorAll('.tr'))}
  function sweep(r){if(RM)return;var s=mk('i','m-sweep',r);r.style.position=r.style.position||'relative';r.style.overflow='hidden';an(s,[{transform:'translateX(-100%)',opacity:1},{transform:'translateX(100%)',opacity:1}],{duration:700,easing:OUT}).onfinish=function(){s.remove()}}
  var first=true,top1='';
  function pass(){
    var rs=rows();if(!rs.length)return;
    rs.sort(function(a,b){return (parseInt(getComputedStyle(a).order,10)||0)-(parseInt(getComputedStyle(b).order,10)||0)});
    rs.forEach(function(r,i){
      var n=(r.querySelector('.n')||{}).textContent||String(i);
      r.classList.toggle('m-top',!RM&&i<3);r.classList.toggle('m-t2',i===1);r.classList.toggle('m-t3',i===2);
      var y=r.getBoundingClientRect().top;
      if(!r._m){r._m=1;if(!RM)an(r,[{transform:'translateX(24px)',opacity:0},{transform:'none',opacity:1}],{duration:UI*1.5,delay:i*STAG,easing:OUT,fill:'backwards'});else fade(r)}
      else if(prev[n]!==undefined&&Math.abs(prev[n]-y)>2&&!RM){an(r,[{transform:'translateY('+(prev[n]-y)+'px)'},{transform:'none'}],{duration:400,easing:OUT})}
      prev[n]=y;
      if(V2&&i<3){var nn=r.querySelector('.n'),kk=r.querySelector('.k');if(nn&&!nn._b&&r._sn!==nn.textContent){r._sn=nn.textContent;scramble(nn,nn.textContent)}if(kk&&!kk._b&&r._sk!==kk.textContent){r._sk=kk.textContent;scramble(kk,kk.textContent)}}
      if(i===0){if(top1&&top1!==n)sweep(r);top1=n}
    });
  }
  var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(pass,50)}).observe(tm,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
  setTimeout(pass,300);
}

/* ---------- viewer ---------- */
function viewer(){
  if(!$('view-card'))return;
  function setup(card){
    if(card._m)return;card._m=1;
    if(RM){fade(card);return}
    var kb=mk('div','m-kb');card.insertBefore(kb,card.firstChild);
    an(kb,[{transform:'scale(1)'},{transform:'scale(1.06)'}],{duration:8000,easing:'linear',fill:'forwards'});
    var ph=card.querySelector('img');if(ph)an(ph,[{transform:'scale(1)'},{transform:'scale(1.06)'}],{duration:8000,easing:'linear',fill:'forwards'});
    var chip=card.querySelector('.teaser,.offer,.chip')||card.querySelector('.reward');
    if(chip)an(chip,[{transform:'translateY(24px) rotate(0)',opacity:0},{transform:'translateY(0) rotate(-2deg)',opacity:1,offset:.5},{transform:'rotate(2deg)',offset:.75},{transform:'rotate(0)',opacity:1}],{duration:HERO+UI,delay:300,easing:OUT,fill:'backwards'});
    if(V2)explode(card);
    var cb=card.querySelector('.codebox');
    if(cb){var sh=mk('i','m-shine',cb);an(sh,[{transform:'translateX(-100%)',opacity:1},{transform:'translateX(100%)',opacity:1}],{duration:900,delay:700,easing:OUT}).onfinish=function(){sh.remove()}}
  }
  var cs2=['view-card','view-day3','view-day14'];
  function check(){cs2.forEach(function(i){var c=$(i);if(c&&c.style.display!=='none'&&getComputedStyle(c).display!=='none')setup(c)})}
  check();setTimeout(check,500);setTimeout(check,1500);
  new MutationObserver(check).observe(D.body,{subtree:true,attributes:true,attributeFilter:['style']});
}

/* ---------- sales ---------- */
function sales(){
  if(!D.querySelector('.heroart'))return;
  var ph=D.querySelector('.mphone');
  function intro(){
    if(!ph)return;
    if(RM){fade(ph);return}
    an(ph,[{transform:'translateY(40px) rotate(8deg)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:OUT});
    [].forEach.call(D.querySelectorAll('.mchip'),function(c,i){an(c,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:UI*1.5,delay:400+i*STAG*2,easing:OUT,fill:'backwards'})});
  }
  intro();
  var io=null;
  if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;io.unobserve(t);t.classList.remove('m-rv');if(RM)fade(t);else an(t,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:HERO,easing:OUT,fill:'backwards'})}})},{threshold:.12});
  }
  function arm(){
    if(!io)return;
    var pg=D.querySelector('section.page.on,section.page.active')||D.querySelector('section.page:not([hidden])');
    [].forEach.call(D.querySelectorAll('.pillar,.card,.pkg,h2.sec'),function(t){
      if(t._m)return;if(t.closest('.hero'))return;
      var r=t.getBoundingClientRect();if(!r.width)return;t._m=1;
      if(r.top<innerHeight*.9&&r.bottom>0)return; /* already in view: leave it */
      t.classList.add('m-rv');io.observe(t);
    });
  }
  arm();addEventListener('hashchange',function(){setTimeout(function(){intro();arm()},50)});
  setTimeout(arm,400);
}

function init(){booth();tv();viewer();sales();if(V2){particles();parallax()}}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();
})();
