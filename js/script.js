/* ---- CURSOR ---- */
var cursor = document.getElementById('cursor');
var ring   = document.getElementById('cursorRing');
var mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove', function(e){
  mx=e.clientX; my=e.clientY;
  cursor.style.left = (mx-6)+'px';
  cursor.style.top  = (my-6)+'px';
});
setInterval(function(){
  rx += (mx-rx)*0.15; ry += (my-ry)*0.15;
  ring.style.left = rx+'px'; ring.style.top = ry+'px';
}, 16);
document.addEventListener('click', function(e){
  var r = document.createElement('div');
  r.className = 'ripple';
  r.style.cssText = 'left:'+(e.clientX-30)+'px;top:'+(e.clientY-30)+'px;width:60px;height:60px;';
  document.body.appendChild(r);
  setTimeout(function(){ r.remove(); }, 700);
});

/* ---- LOADER ---- */
var lc = document.getElementById('loaderCanvas');
var lctx = lc.getContext('2d');
lc.width = window.innerWidth; lc.height = window.innerHeight;
var lp = [];
for(var i=0;i<80;i++) lp.push({x:Math.random()*lc.width,y:Math.random()*lc.height,r:Math.random()*2+0.5,sp:Math.random()*0.5+0.2,a:Math.random()*6.28,h:Math.random()>0.5?40:200});
(function animL(){
  lctx.clearRect(0,0,lc.width,lc.height);
  lp.forEach(function(p){ p.x+=Math.cos(p.a)*p.sp; p.y+=Math.sin(p.a)*p.sp; if(p.x<0||p.x>lc.width)p.a=Math.PI-p.a; if(p.y<0||p.y>lc.height)p.a=-p.a; lctx.beginPath();lctx.arc(p.x,p.y,p.r,0,6.28);lctx.fillStyle='hsla('+p.h+',70%,60%,0.4)';lctx.fill(); });
  requestAnimationFrame(animL);
})();
var pctEl = document.getElementById('loaderPct'), pv=0;
var pi = setInterval(function(){ pv=Math.min(100,pv+Math.random()*4+1); pctEl.textContent=Math.floor(pv)+'%'; if(pv>=100)clearInterval(pi); }, 80);
setTimeout(function(){ var l=document.getElementById('loader'); l.style.transition='opacity 0.8s'; l.style.opacity='0'; setTimeout(function(){l.style.display='none';},800); }, 3800);

/* ---- HERO CANVAS ---- */
var hc = document.getElementById('heroBgCanvas');
var hctx = hc.getContext('2d');
function resizeHero(){ hc.width=window.innerWidth; hc.height=window.innerHeight; }
resizeHero(); window.addEventListener('resize', resizeHero);
var hp=[];
for(var i=0;i<80;i++) hp.push({x:Math.random()*hc.width,y:Math.random()*hc.height,r:Math.random()*1.5+0.3,vx:(Math.random()-0.5)*0.3,vy:(Math.random()-0.5)*0.3,h:Math.random()>0.5?42:280,a:Math.random()*0.4+0.1});
var hmx=800,hmy=400;
document.addEventListener('mousemove',function(e){hmx=e.clientX;hmy=e.clientY;});
(function animH(){
  hctx.clearRect(0,0,hc.width,hc.height);
  hp.forEach(function(p){
    p.x+=p.vx; p.y+=p.vy;
    var dx=hmx-p.x,dy=hmy-p.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<150){p.x-=dx/d*0.4;p.y-=dy/d*0.4;}
    if(p.x<0)p.x=hc.width; if(p.x>hc.width)p.x=0; if(p.y<0)p.y=hc.height; if(p.y>hc.height)p.y=0;
    hctx.beginPath();hctx.arc(p.x,p.y,p.r,0,6.28);hctx.fillStyle='hsla('+p.h+',70%,60%,'+p.a+')';hctx.fill();
  });
  requestAnimationFrame(animH);
})();

/* ---- SCROLL OBSERVER ---- */
var obs = new IntersectionObserver(function(entries){ entries.forEach(function(e){ if(e.isIntersecting) e.target.classList.add('visible'); }); },{threshold:0.15});
document.querySelectorAll('.section-label,.section-title,.order-card,.gallery-item,.about-art,.about-text,.game-wrapper').forEach(function(el){obs.observe(el);});

/* ---- SIZE SELECT ---- */
var selectedSize = 'A4 – 21x30cm';
function selectSize(btn, size){
  document.querySelectorAll('.size-btn').forEach(function(b){b.classList.remove('active');});
  btn.classList.add('active'); selectedSize = size;
}

/* ---- WHATSAPP ORDER ---- */
function sendToWhatsApp(){
  var type = document.getElementById('sketchType').value || 'Not specified';
  var med  = document.getElementById('medium').value || 'Not specified';
  var desc = document.getElementById('description').value || 'No description';
  var name = document.getElementById('clientName').value || 'Anonymous';
  var phone= document.getElementById('clientPhone').value || 'Not provided';
  var msg  = 'New ArtVerse Order!\n\nName: '+name+'\nContact: '+phone+'\n\nSketch Type: '+type+'\nMedium: '+med+'\nPage Size: '+selectedSize+'\n\nDescription:\n'+desc+'\n\nSent via ArtVerse Portfolio';
  window.open('https://wa.me/919770999623?text='+encodeURIComponent(msg),'_blank');
}

/* ======================================================
   GAME ENGINE — Ultra Advanced Art Ninja
   ====================================================== */
(function(){
  var canvas = document.getElementById('game-canvas');
  var ctx    = canvas.getContext('2d');
  var W = 840, H = 520;
  canvas.width = W; canvas.height = H;

  /* ---- responsive scale ---- */
  function fitCanvas(){
    var wrap = document.getElementById('game-canvas-wrap');
    var maxW = wrap.clientWidth || W;
    var s = Math.min(1, maxW / W);
    canvas.style.width  = Math.round(W*s) + 'px';
    canvas.style.height = Math.round(H*s) + 'px';
  }
  fitCanvas();
  window.addEventListener('resize', fitCanvas);

  /* ---- data ---- */
  var ARTS   = ['✏️','🖌️','🎨','🖊️','✂️','📏','🖍️','📐','🗑️','🪣','🎭','🖋️'];
  var COLORS = ['#FFD700','#FF6B35','#CC55FF','#00D4AA','#FF5555','#5599FF','#FF88BB','#FF9933','#AAAAAA','#44CC88','#00FFCC','#FF77AA'];
  var POWERUPS = [
    {em:'⚡',label:'SPEED SLOW',col:'#00D4AA', type:'slow'},
    {em:'🛡️',label:'SHIELD',    col:'#5599FF', type:'shield'},
    {em:'💥',label:'BOMB CLEAR', col:'#FF5555', type:'clear'},
    {em:'✨',label:'DOUBLE SCORE',col:'#FFD700',type:'double'},
  ];

  /* ---- state ---- */
  var running=false, score=0, lives=5, combo=1, lastHit=0;
  var bestScore = parseInt(localStorage.getItem('artninja_best')||'0',10);
  var level=1, levelTimer=0;
  var shield=false, shieldTimer=0;
  var slow=false, slowTimer=0;
  var double=false, doubleTimer=0;
  var objs=[], sparks=[], texts=[], trail=[];
  var bgParticles=[];
  var spawnTimer=0, spawnDelay=130;
  var shakeAmt=0;
  var slicing=false, sx=0, sy=0;
  var raf=null;
  var frame=0;
  document.getElementById('g-best').textContent = bestScore;
  document.getElementById('ov-best').textContent = bestScore;

  /* ---- bg particles ---- */
  for(var i=0;i<60;i++){
    bgParticles.push({
      x:Math.random()*W, y:Math.random()*H,
      r:Math.random()*1.2+0.3,
      vx:(Math.random()-0.5)*0.4, vy:(Math.random()-0.5)*0.4,
      h: Math.random()>0.5 ? 42 : 270,
      a: Math.random()*0.25+0.05
    });
  }

  /* ---- helpers ---- */
  function getPos(e, touch){
    var rect = canvas.getBoundingClientRect();
    var src  = touch || e;
    var sx2  = W / rect.width;
    var sy2  = H / rect.height;
    return { x:(src.clientX-rect.left)*sx2, y:(src.clientY-rect.top)*sy2 };
  }

  function updateHUD(){
    document.getElementById('g-score').textContent = score;
    var h=''; for(var i=0;i<5;i++) h+=(i<lives?'❤️':'🖤');
    document.getElementById('g-lives').textContent = h;
    var cv = document.getElementById('g-combo');
    cv.textContent = 'x'+combo;
    cv.style.color = combo>=5?'#ff3333':combo>=3?'#ff9933':'#FF6B35';
    cv.style.textShadow = combo>=3?'0 0 20px currentColor':'none';
    document.getElementById('g-level').textContent = 'LVL '+level;
    if(score>bestScore){
      bestScore=score;
      localStorage.setItem('artninja_best',bestScore);
      document.getElementById('g-best').textContent=bestScore;
      document.getElementById('ov-best').textContent=bestScore;
    }
  }

  function popCombo(){
    var cv = document.getElementById('g-combo');
    cv.classList.add('combo-pop');
    setTimeout(function(){ cv.classList.remove('combo-pop'); }, 150);
  }

  function showToast(label, col){
    var t = document.getElementById('powerup-toast');
    t.textContent = '⚡ '+label+' ACTIVATED';
    t.style.background = col+'33';
    t.style.border = '1px solid '+col+'88';
    t.style.color = col;
    t.classList.add('show');
    setTimeout(function(){ t.classList.remove('show'); }, 1800);
  }

  function shake(amt){ shakeAmt = amt; }

  /* ---- spawn ---- */
  function spawnObj(){
    var roll = Math.random();
    var isPower = roll < 0.06;
    var isBomb  = !isPower && roll < 0.17;
    var idx = Math.floor(Math.random()*ARTS.length);
    var pw  = isPower ? POWERUPS[Math.floor(Math.random()*POWERUPS.length)] : null;
    var spd = slow ? 0.55 : 1.0;
    objs.push({
      x    : 90 + Math.random()*(W-180),
      y    : H + 35,
      vx   : (Math.random()-0.5)*2.4*spd,
      vy   : -(6.5+Math.random()*2.0)*spd,
      rot  : Math.random()*6.28,
      rv   : (Math.random()-0.5)*0.18,
      em   : isPower ? pw.em : (isBomb?'💣':ARTS[idx]),
      col  : isPower ? pw.col : (isBomb?'#FF3333':COLORS[idx]),
      bomb : isBomb,
      power: isPower,
      pwData: pw,
      gone : false,
      alpha: 1.0,
      scale: 1.0,
      glow : 0
    });
  }

  /* ---- burst ---- */
  function burst(x,y,col,count){
    count = count||14;
    for(var i=0;i<count;i++){
      var a=Math.random()*6.28, s=2+Math.random()*6;
      sparks.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2.5,
        r:2+Math.random()*3.5, al:1, col:col, decay:0.03+Math.random()*0.02});
    }
  }

  function floatText(x,y,txt,col){
    texts.push({x:x,y:y,txt:txt,col:col,al:1,vy:-1.8,life:60});
  }

  /* ---- slice ---- */
  function trySlice(ax,ay,bx,by){
    if(!running) return;
    for(var i=0;i<objs.length;i++){
      var o=objs[i];
      if(o.gone) continue;
      var dx=bx-ax, dy=by-ay, lenSq=dx*dx+dy*dy;
      var t=0;
      if(lenSq>0){ t=((o.x-ax)*dx+(o.y-ay)*dy)/lenSq; t=t<0?0:t>1?1:t; }
      var cx=ax+t*dx, cy=ay+t*dy;
      var dist=Math.sqrt((o.x-cx)*(o.x-cx)+(o.y-cy)*(o.y-cy));
      if(dist<34){
        o.gone=true; o.scale=1.4;
        if(o.bomb){
          if(shield){ shield=false; shieldTimer=0; floatText(o.x,o.y-20,'BLOCKED!','#5599FF'); burst(o.x,o.y,'#5599FF',10); }
          else{ burst(o.x,o.y,'#FF3333',18); shake(12); lives=lives>0?lives-1:0; updateHUD(); floatText(o.x,o.y-20,'-1 LIFE','#FF3333'); if(lives===0){endGame();return;} }
        } else if(o.power){
          burst(o.x,o.y,o.col,20);
          var pw=o.pwData;
          showToast(pw.label, o.col);
          floatText(o.x,o.y-20,pw.label,o.col);
          if(pw.type==='slow'){  slow=true;  slowTimer=300; }
          if(pw.type==='shield'){shield=true;shieldTimer=400;}
          if(pw.type==='clear'){ for(var b=0;b<objs.length;b++){if(objs[b].bomb&&!objs[b].gone){objs[b].gone=true;burst(objs[b].x,objs[b].y,'#FF5555',10);}} }
          if(pw.type==='double'){double=true;doubleTimer=500;}
        } else {
          burst(o.x,o.y,o.col,12);
          var now=Date.now();
          combo=(now-lastHit<700)?Math.min(combo+1,10):1;
          lastHit=now;
          var pts=10*combo*(double?2:1);
          score+=pts;
          if(combo>=3) popCombo();
          updateHUD();
          var label = double?'x'+combo+' ×2!':'x'+combo;
          floatText(o.x,o.y-20,'+'+pts+(combo>1?' '+label:''),o.col);
        }
      }
    }
  }

  /* ---- input ---- */
  canvas.addEventListener('mousedown',function(e){ if(!running)return; slicing=true; var p=getPos(e); sx=p.x;sy=p.y; trail=[{x:p.x,y:p.y}]; });
  window.addEventListener('mouseup',function(){ slicing=false; trail=[]; });
  canvas.addEventListener('mousemove',function(e){ if(!slicing||!running)return; var p=getPos(e); trySlice(sx,sy,p.x,p.y); trail.push({x:p.x,y:p.y}); if(trail.length>20)trail.shift(); sx=p.x;sy=p.y; });
  canvas.addEventListener('touchstart',function(e){ e.preventDefault(); if(!running)return; slicing=true; var p=getPos(e,e.touches[0]); sx=p.x;sy=p.y; trail=[{x:p.x,y:p.y}]; },{passive:false});
  canvas.addEventListener('touchmove',function(e){ e.preventDefault(); if(!running)return; var p=getPos(e,e.touches[0]); trySlice(sx,sy,p.x,p.y); trail.push({x:p.x,y:p.y}); if(trail.length>20)trail.shift(); sx=p.x;sy=p.y; },{passive:false});
  canvas.addEventListener('touchend',function(e){ e.preventDefault(); slicing=false; trail=[]; },{passive:false});

  /* ---- draw trail ---- */
  function drawTrail(){
    if(!slicing||trail.length<2) return;
    ctx.save();
    ctx.lineCap='round'; ctx.lineJoin='round';
    for(var i=1;i<trail.length;i++){
      var t=i/trail.length;
      ctx.beginPath();
      ctx.moveTo(trail[i-1].x,trail[i-1].y);
      ctx.lineTo(trail[i].x,trail[i].y);
      /* wide glow */
      ctx.strokeStyle='rgba(255,220,120,'+(t*0.15)+')';
      ctx.lineWidth=20*t; ctx.stroke();
      /* mid glow */
      ctx.strokeStyle='rgba(232,184,109,'+(t*0.45)+')';
      ctx.lineWidth=6*t; ctx.stroke();
      /* sharp core */
      ctx.strokeStyle='rgba(255,240,180,'+(t*0.95)+')';
      ctx.lineWidth=2*t; ctx.stroke();
    }
    /* tip spark */
    if(trail.length>0){
      var tip=trail[trail.length-1];
      ctx.beginPath(); ctx.arc(tip.x,tip.y,4,0,6.28);
      ctx.fillStyle='rgba(255,255,200,0.9)'; ctx.fill();
    }
    ctx.restore();
  }

  /* ---- draw object ---- */
  function drawObj(o){
    ctx.save();
    ctx.globalAlpha=o.alpha;
    ctx.translate(o.x,o.y);
    ctx.rotate(o.rot);
    ctx.scale(o.scale,o.scale);

    if(!o.gone){
      /* outer glow ring */
      var grad=ctx.createRadialGradient(0,0,10,0,0,32);
      grad.addColorStop(0, o.col+'55');
      grad.addColorStop(1, o.col+'00');
      ctx.beginPath(); ctx.arc(0,0,32,0,6.28);
      ctx.fillStyle=grad; ctx.fill();
    }

    ctx.font='38px serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(o.em,0,0);

    /* power-up extra ring */
    if(o.power&&!o.gone){
      ctx.beginPath(); ctx.arc(0,0,26,0,6.28);
      ctx.strokeStyle=o.col+'cc'; ctx.lineWidth=2;
      ctx.setLineDash([4,4]); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.restore();
  }

  /* ---- draw bg ---- */
  function drawBg(){
    /* deep space bg */
    var bg=ctx.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,'#050510');
    bg.addColorStop(0.5,'#080818');
    bg.addColorStop(1,'#060612');
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);

    /* slow power-up tint */
    if(slow){
      ctx.fillStyle='rgba(0,212,170,0.04)';
      ctx.fillRect(0,0,W,H);
    }
    /* double tint */
    if(double){
      ctx.fillStyle='rgba(255,215,0,0.04)';
      ctx.fillRect(0,0,W,H);
    }

    /* bg particles */
    bgParticles.forEach(function(p){
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.28);
      ctx.fillStyle='hsla('+p.h+',60%,70%,'+p.a+')'; ctx.fill();
    });

    /* subtle grid lines */
    ctx.strokeStyle='rgba(80,60,180,0.06)'; ctx.lineWidth=1;
    for(var gx=0;gx<W;gx+=52){ ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,H);ctx.stroke(); }
    for(var gy=0;gy<H;gy+=52){ ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(W,gy);ctx.stroke(); }

    /* shield arc */
    if(shield){
      ctx.save();
      ctx.strokeStyle='rgba(85,153,255,0.3)';
      ctx.lineWidth=3;
      var sw=Math.sin(frame*0.05)*0.3+0.7;
      ctx.globalAlpha=sw;
      ctx.beginPath(); ctx.arc(W/2,H/2,Math.min(W,H)*0.45,0,6.28);
      ctx.stroke(); ctx.restore();
    }
  }

  /* ---- level ramp ---- */
  function tickLevel(){
    levelTimer++;
    if(levelTimer>900){ levelTimer=0; level++; spawnDelay=Math.max(55,spawnDelay-5); }
    /* power-up timers */
    if(slow){ slowTimer--; if(slowTimer<=0){slow=false;} }
    if(shield){ shieldTimer--; if(shieldTimer<=0){shield=false;} }
    if(double){ doubleTimer--; if(doubleTimer<=0){double=false;} }
    /* shake decay */
    if(shakeAmt>0) shakeAmt*=0.75;
  }

  /* ---- main loop ---- */
  function loop(){
    if(!running){ raf=null; return; }
    raf=requestAnimationFrame(loop);
    frame++;
    tickLevel();

    /* screen shake */
    ctx.save();
    if(shakeAmt>0.5){
      ctx.translate((Math.random()-0.5)*shakeAmt,(Math.random()-0.5)*shakeAmt);
    }

    drawBg();

    /* spawn */
    spawnTimer++;
    if(spawnTimer>=spawnDelay){
      spawnTimer=0;
      spawnObj();
      if(Math.random()<0.20+level*0.015) spawnObj();
    }

    drawTrail();

    /* objects */
    var alive=[];
    for(var i=0;i<objs.length;i++){
      var o=objs[i];
      var spd = slow&&!o.gone ? 0.55 : 1.0;
      o.x+=o.vx*spd; o.y+=o.vy*spd; o.vy+=0.11*spd;
      o.rot+=o.rv*spd;
      /* scale pop decay */
      if(o.scale>1){ o.scale-=0.05; if(o.scale<1)o.scale=1; }

      if(o.gone){
        o.alpha-=0.08;
        if(o.alpha>0){ drawObj(o); alive.push(o); }
      } else if(o.y>H+55){
        if(!o.bomb&&!o.power){
          lives=lives>0?lives-1:0; updateHUD();
          floatText(o.x,H-40,'MISS!','#FF5555');
          shake(5);
          if(lives===0){endGame();return;}
        }
      } else {
        drawObj(o); alive.push(o);
      }
    }
    objs=alive;

    /* sparks */
    var aliveSp=[];
    for(var k=0;k<sparks.length;k++){
      var sp=sparks[k];
      sp.x+=sp.vx; sp.y+=sp.vy; sp.vy+=0.18; sp.al-=sp.decay;
      if(sp.al>0){
        ctx.beginPath(); ctx.arc(sp.x,sp.y,sp.r*sp.al,0,6.28);
        ctx.fillStyle=sp.col; ctx.globalAlpha=sp.al; ctx.fill(); ctx.globalAlpha=1;
        aliveSp.push(sp);
      }
    }
    sparks=aliveSp;

    /* float texts */
    var aliveT=[];
    for(var q=0;q<texts.length;q++){
      var tx=texts[q];
      tx.y+=tx.vy; tx.al-=0.018; tx.life--;
      if(tx.al>0&&tx.life>0){
        ctx.save();
        ctx.globalAlpha=tx.al;
        ctx.font='bold 20px Orbitron,sans-serif';
        ctx.textAlign='center';
        ctx.fillStyle=tx.col;
        ctx.shadowColor=tx.col; ctx.shadowBlur=10;
        ctx.fillText(tx.txt,tx.x,tx.y);
        ctx.restore();
        aliveT.push(tx);
      }
    }
    texts=aliveT;

    ctx.restore(); /* end shake */
  }

  /* ---- public ---- */
  window.startGame=function(){
    if(raf){cancelAnimationFrame(raf);raf=null;}
    /* save last score */
    var ov=document.getElementById('ov-last');
    var ovS=document.getElementById('ov-last-score');
    if(score>0){ ovS.textContent=score; ov.style.display='block'; }
    objs=[];sparks=[];texts=[];trail=[];
    score=0;lives=5;combo=1;lastHit=0;
    level=1;levelTimer=0;spawnTimer=0;spawnDelay=130;
    shield=false;slow=false;double=false;
    shakeAmt=0;frame=0;
    updateHUD();
    document.getElementById('game-overlay').style.display='none';
    running=true;
    raf=requestAnimationFrame(loop);
  };

  window.endGame=function(){
    running=false;
    if(raf){cancelAnimationFrame(raf);raf=null;}
    document.getElementById('game-overlay').style.display='flex';
    document.getElementById('ov-best').textContent=bestScore;
    document.getElementById('startBtn').textContent='▶ PLAY AGAIN';
  };

  window.toggleFullscreen=function(){
    var wrap=document.getElementById('game-canvas-wrap');
    if(!document.fullscreenElement){ wrap.requestFullscreen&&wrap.requestFullscreen(); }
    else { document.exitFullscreen&&document.exitFullscreen(); }
  };

})(); /* end game IIFE */

/* ====== MULTILINGUAL ENGINE ====== */
var LANGS = (function(){
var t = {
  nav_home:'Home', nav_about:'About', nav_gallery:'Gallery', nav_order:'Order', nav_game:'Mini Game',
  loader_sub:'WHERE ART MEETS UNIVERSE',
  hero_eyebrow:'✦ PREMIUM SKETCH ART STUDIO ✦',
  hero_sub:'Where Your Stories Become Timeless Sketches',
  hero_cta:'ORDER YOUR SKETCH',
  about_label:'◆ OUR STORY', about_title:'Crafted With Passion',
  gallery_label:'◆ PORTFOLIO', gallery_title:'Our Masterpieces',
  order_label:'◆ COMMISSION YOUR ART', order_title:'Order a Sketch',
  order_btn:'SEND ORDER VIA WHATSAPP',
  game_label:'◆ ART NINJA MINI GAME', game_title:'Slice the Art Supplies!',
  footer_copy:'© 2025 ArtVerse. Crafted with ♥ | All Rights Reserved.'
};
return {
en: Object.assign({code:'en',label:'EN',dir:'ltr'},t),
hi:{code:'hi',label:'HI',dir:'ltr',loader_sub:'जहाँ कला ब्रह्मांड से मिलती है',nav_home:'होम',nav_about:'हमारे बारे में',nav_gallery:'गैलरी',nav_order:'ऑर्डर',nav_game:'मिनी गेम',hero_eyebrow:'✦ प्रीमियम स्केच आर्ट स्टूडियो ✦',hero_sub:'जहाँ आपकी कहानियाँ अमर स्केच बन जाती हैं',hero_cta:'स्केच ऑर्डर करें',about_label:'◆ हमारी कहानी',about_title:'जुनून के साथ बनाया',gallery_label:'◆ पोर्टफोलियो',gallery_title:'हमारी उत्कृष्ट कृतियाँ',order_label:'◆ अपनी कला का ऑर्डर दें',order_title:'स्केच ऑर्डर करें',order_btn:'व्हाट्सएप पर ऑर्डर भेजें',game_label:'◆ आर्ट निंजा मिनी गेम',game_title:'आर्ट सामग्री काटें!',footer_copy:'© 2025 ArtVerse. प्यार ♥ से बनाया | सर्वाधिकार सुरक्षित।'},
bn:{code:'bn',label:'BN',dir:'ltr',loader_sub:'যেখানে শিল্প মহাবিশ্বের সাথে মিলিত হয়',nav_home:'হোম',nav_about:'আমাদের সম্পর্কে',nav_gallery:'গ্যালারি',nav_order:'অর্ডার',nav_game:'মিনি গেম',hero_eyebrow:'✦ প্রিমিয়াম স্কেচ আর্ট স্টুডিও ✦',hero_sub:'যেখানে আপনার গল্প চিরন্তন স্কেচ হয়ে ওঠে',hero_cta:'স্কেচ অর্ডার করুন',about_label:'◆ আমাদের গল্প',about_title:'আবেগ দিয়ে তৈরি',gallery_label:'◆ পোর্টফোলিও',gallery_title:'আমাদের মাস্টারপিস',order_label:'◆ আপনার শিল্প কমিশন করুন',order_title:'স্কেচ অর্ডার করুন',order_btn:'WhatsApp এ অর্ডার পাঠান',game_label:'◆ আর্ট নিনজা মিনি গেম',game_title:'আর্ট সামগ্রী কাটুন!',footer_copy:'© 2025 ArtVerse. ♥ দিয়ে তৈরি | সর্বস্বত্ব সংরক্ষিত।'},
te:{code:'te',label:'TE',dir:'ltr',loader_sub:'కళ విశ్వాన్ని కలిసే చోట',nav_home:'హోమ్',nav_about:'మా గురించి',nav_gallery:'గ్యాలరీ',nav_order:'ఆర్డర్',nav_game:'మినీ గేమ్',hero_eyebrow:'✦ ప్రీమియం స్కెచ్ ఆర్ట్ స్టూడియో ✦',hero_sub:'మీ కథలు శాశ్వత స్కెచ్‌లు అయ్యే చోట',hero_cta:'మీ స్కెచ్ ఆర్డర్ చేయండి',about_label:'◆ మా కథ',about_title:'అభిరుచితో తయారు',gallery_label:'◆ పోర్ట్‌ఫోలియో',gallery_title:'మా మాస్టర్‌పీస్‌లు',order_label:'◆ మీ కళను కమీషన్ చేయండి',order_title:'స్కెచ్ ఆర్డర్ చేయండి',order_btn:'WhatsApp ద్వారా ఆర్డర్ పంపండి',game_label:'◆ ఆర్ట్ నింజా మినీ గేమ్',game_title:'ఆర్ట్ సామాగ్రిని కత్తిరించండి!',footer_copy:'© 2025 ArtVerse. ♥ తో తయారు | సర్వహక్కులు సురక్షితం.'},
mr:{code:'mr',label:'MR',dir:'ltr',loader_sub:'जिथे कला विश्वाशी भेटते',nav_home:'मुख्यपृष्ठ',nav_about:'आमच्याबद्दल',nav_gallery:'गॅलरी',nav_order:'ऑर्डर',nav_game:'मिनी गेम',hero_eyebrow:'✦ प्रीमियम स्केच आर्ट स्टुडिओ ✦',hero_sub:'जिथे तुमच्या कथा चिरस्थायी स्केचेस बनतात',hero_cta:'तुमचा स्केच ऑर्डर करा',about_label:'◆ आमची कथा',about_title:'आवडीने बनवले',gallery_label:'◆ पोर्टफोलिओ',gallery_title:'आमची उत्कृष्ट कामे',order_label:'◆ तुमची कला कमिशन करा',order_title:'स्केच ऑर्डर करा',order_btn:'WhatsApp वर ऑर्डर पाठवा',game_label:'◆ आर्ट निंजा मिनी गेम',game_title:'आर्ट साहित्य कापा!',footer_copy:'© 2025 ArtVerse. ♥ ने बनवले | सर्व हक्क राखीव.'},
ta:{code:'ta',label:'TA',dir:'ltr',loader_sub:'கலை பிரபஞ்சத்தை சந்திக்கும் இடம்',nav_home:'முகப்பு',nav_about:'எங்களைப்பற்றி',nav_gallery:'தொகுப்பு',nav_order:'ஆர்டர்',nav_game:'மினி கேம்',hero_eyebrow:'✦ பிரீமியம் ஸ்கெட்ச் ஆர்ட் ஸ்டூடியோ ✦',hero_sub:'உங்கள் கதைகள் நித்திய ஓவியங்களாக மாறும் இடம்',hero_cta:'உங்கள் ஸ்கெட்ச் ஆர்டர் செய்யுங்கள்',about_label:'◆ எங்கள் கதை',about_title:'ஆர்வத்துடன் உருவாக்கப்பட்டது',gallery_label:'◆ போர்ட்ஃபோலியோ',gallery_title:'எங்கள் சிறந்த படைப்புகள்',order_label:'◆ உங்கள் கலையை கமிஷன் செய்யுங்கள்',order_title:'ஸ்கெட்ச் ஆர்டர் செய்யுங்கள்',order_btn:'WhatsApp மூலம் ஆர்டர் அனுப்பவும்',game_label:'◆ ஆர்ட் நிஞ்சா மினி கேம்',game_title:'கலை பொருட்களை வெட்டுங்கள்!',footer_copy:'© 2025 ArtVerse. ♥ உடன் உருவாக்கப்பட்டது | அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'},
gu:{code:'gu',label:'GU',dir:'ltr',loader_sub:'જ્યાં કળા બ્રહ્માંડ સાથે મળે છે',nav_home:'હોમ',nav_about:'અમારા વિશે',nav_gallery:'ગેલેરી',nav_order:'ઓર્ડર',nav_game:'મિની ગેમ',hero_eyebrow:'✦ પ્રીમિયમ સ્કેચ આર્ટ સ્ટુડિઓ ✦',hero_sub:'જ્યાં તમારી વાર્તાઓ ચિરકાળ સ્કેચ બને છે',hero_cta:'તમારો સ્કેચ ઓર્ડર કરો',about_label:'◆ અમારી વાર્તા',about_title:'જુસ્સા સાથે બનાવ્યું',gallery_label:'◆ પોર્ટફોલિઓ',gallery_title:'અમારી શ્રેષ્ઠ કૃતિઓ',order_label:'◆ તમારી કળા ઓર્ડર કરો',order_title:'સ્કેચ ઓર્ડર કરો',order_btn:'WhatsApp પર ઓર્ડર મોકલો',game_label:'◆ આર્ટ નિન્જા મિની ગેમ',game_title:'આર્ટ સામગ્રી કાપો!',footer_copy:'© 2025 ArtVerse. ♥ સાથે બનાવ્યું | સર્વ હક્ક સુરક્ષિત.'},
kn:{code:'kn',label:'KN',dir:'ltr',loader_sub:'ಕಲೆ ವಿಶ್ವವನ್ನು ಭೇಟಿಯಾಗುವ ಸ್ಥಳ',nav_home:'ಮನೆ',nav_about:'ನಮ್ಮ ಬಗ್ಗೆ',nav_gallery:'ಗ್ಯಾಲರಿ',nav_order:'ಆರ್ಡರ್',nav_game:'ಮಿನಿ ಗೇಮ್',hero_eyebrow:'✦ ಪ್ರೀಮಿಯಂ ಸ್ಕೆಚ್ ಆರ್ಟ್ ಸ್ಟುಡಿಯೊ ✦',hero_sub:'ನಿಮ್ಮ ಕಥೆಗಳು ಶಾಶ್ವತ ಚಿತ್ರಗಳಾಗುವ ಸ್ಥಳ',hero_cta:'ನಿಮ್ಮ ಸ್ಕೆಚ್ ಆರ್ಡರ್ ಮಾಡಿ',about_label:'◆ ನಮ್ಮ ಕಥೆ',about_title:'ಉತ್ಸಾಹದಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ',gallery_label:'◆ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ',gallery_title:'ನಮ್ಮ ಮೇರುಕೃತಿಗಳು',order_label:'◆ ನಿಮ್ಮ ಕಲೆಯನ್ನು ಕಮಿಷನ್ ಮಾಡಿ',order_title:'ಸ್ಕೆಚ್ ಆರ್ಡರ್ ಮಾಡಿ',order_btn:'WhatsApp ಮೂಲಕ ಆರ್ಡರ್ ಕಳುಹಿಸಿ',game_label:'◆ ಆರ್ಟ್ ನಿಂಜಾ ಮಿನಿ ಗೇಮ್',game_title:'ಆರ್ಟ್ ಸಾಮಗ್ರಿಗಳನ್ನು ಕತ್ತರಿಸಿ!',footer_copy:'© 2025 ArtVerse. ♥ ನಿಂದ ತಯಾರಿಸಲಾಗಿದೆ | ಎಲ್ಲ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'},
ml:{code:'ml',label:'ML',dir:'ltr',loader_sub:'കല പ്രപഞ്ചത്തെ കണ്ടുമുട്ടുന്നിടം',nav_home:'ഹോം',nav_about:'ഞങ്ങളെക്കുറിച്ച്',nav_gallery:'ഗ്യാലറി',nav_order:'ഓർഡർ',nav_game:'മിനി ഗെയിം',hero_eyebrow:'✦ പ്രീമിയം സ്കെച്ച് ആർട്ട് സ്റ്റുഡിയോ ✦',hero_sub:'നിങ്ങളുടെ കഥകൾ ശാശ്വത സ്കെച്ചുകളാകുന്നിടം',hero_cta:'നിങ്ങളുടെ സ്കെച്ച് ഓർഡർ ചെയ്യുക',about_label:'◆ ഞങ്ങളുടെ കഥ',about_title:'അഭിനിവേശത്തോടെ നിർമ്മിച്ചത്',gallery_label:'◆ പോർട്ട്ഫോളിയോ',gallery_title:'ഞങ്ങളുടെ മൃദൂർഥ്വ്ഹ',order_label:'◆ നിങ്ങളുടെ കല ഓർഡർ ചെയ്യുക',order_title:'സ്കെച്ച് ഓർഡർ ചെയ്യുക',order_btn:'WhatsApp വഴി ഓർഡർ അയക്കുക',game_label:'◆ ആർട്ട് നിൻജ മിനി ഗെയിം',game_title:'ആർട്ട് സാമഗ്രികൾ മുറിക്കൂ!',footer_copy:'© 2025 ArtVerse. ♥ കൊണ്ട് നിർമ്മിച്ചത് | എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.'},
pa:{code:'pa',label:'PA',dir:'ltr',loader_sub:'ਜਿੱਥੇ ਕਲਾ ਬ੍ਰਹਿਮੰਡ ਨੂੰ ਮਿਲਦੀ ਹੈ',nav_home:'ਹੋਮ',nav_about:'ਸਾਡੇ ਬਾਰੇ',nav_gallery:'ਗੈਲਰੀ',nav_order:'ਆਰਡਰ',nav_game:'ਮਿਨੀ ਗੇਮ',hero_eyebrow:'✦ ਪ੍ਰੀਮੀਅਮ ਸਕੈਚ ਆਰਟ ਸਟੂਡੀਓ ✦',hero_sub:'ਜਿੱਥੇ ਤੁਹਾਡੀਆਂ ਕਹਾਣੀਆਂ ਸਦੀਵੀ ਸਕੈਚ ਬਣਦੀਆਂ ਹਨ',hero_cta:'ਆਪਣਾ ਸਕੈਚ ਆਰਡਰ ਕਰੋ',about_label:'◆ ਸਾਡੀ ਕਹਾਣੀ',about_title:'ਜੋਸ਼ ਨਾਲ ਬਣਾਇਆ',gallery_label:'◆ ਪੋਰਟਫੋਲੀਓ',gallery_title:'ਸਾਡੀਆਂ ਸ਼੍ਰੇਸ਼ਠ ਰਚਨਾਵਾਂ',order_label:'◆ ਆਪਣੀ ਕਲਾ ਕਮਿਸ਼ਨ ਕਰੋ',order_title:'ਸਕੈਚ ਆਰਡਰ ਕਰੋ',order_btn:'WhatsApp ਰਾਹੀਂ ਆਰਡਰ ਭੇਜੋ',game_label:'◆ ਆਰਟ ਨਿੰਜਾ ਮਿਨੀ ਗੇਮ',game_title:'ਆਰਟ ਸਮੱਗਰੀ ਕੱਟੋ!',footer_copy:'© 2025 ArtVerse. ♥ ਨਾਲ ਬਣਾਇਆ | ਸਾਰੇ ਅਧਿਕਾਰ ਸੁਰੱਖਿਅਤ।'},
or:{code:'or',label:'OR',dir:'ltr',loader_sub:'ଯେଉଁଠି କଳା ବ୍ରହ୍ମାଣ୍ଡ ସହ ମିଳିତ ହୁଏ',nav_home:'ହୋମ',nav_about:'ଆମ ବିଷୟରେ',nav_gallery:'ଗ୍ୟାଲେରୀ',nav_order:'ଅର୍ଡର',nav_game:'ମିନି ଗେମ',hero_eyebrow:'✦ ପ୍ରିମିୟମ ସ୍କେଚ ଆର୍ଟ ଷ୍ଟୁଡିଓ ✦',hero_sub:'ଯେଉଁଠି ଆପଣଙ୍କ କାହାଣୀ ଚିରସ୍ଥାୟୀ ସ୍କେଚ ହୁଏ',hero_cta:'ଆପଣଙ୍କ ସ୍କେଚ ଅର୍ଡର କରନ୍ତୁ',about_label:'◆ ଆମ କାହାଣୀ',about_title:'ଉତ୍ସାହ ସହ ନିର୍ମିତ',gallery_label:'◆ ପୋର୍ଟଫୋଲିଓ',gallery_title:'ଆମ ଶ୍ରେଷ୍ଠ ରଚନା',order_label:'◆ ଆପଣଙ୍କ କଳା ଅର୍ଡର',order_title:'ସ୍କେଚ ଅର୍ଡର',order_btn:'WhatsApp ଦ୍ୱାରା ଅର୍ଡର ପଠାନ୍ତୁ',game_label:'◆ ଆର୍ଟ ନିଞ୍ଜା ମିନି ଗେମ',game_title:'ଆର୍ଟ ସାମଗ୍ରୀ କାଟନ୍ତୁ!',footer_copy:'© 2025 ArtVerse. ♥ ସହ ନିର୍ମିତ | ସର୍ବ ଅଧିକାର ସଂରକ୍ଷିତ।'},
ur:{code:'ur',label:'UR',dir:'rtl',loader_sub:'جہاں آرٹ کائنات سے ملتا ہے',nav_home:'ہوم',nav_about:'ہمارے بارے میں',nav_gallery:'گیلری',nav_order:'آرڈر',nav_game:'منی گیم',hero_eyebrow:'✦ پریمیم اسکیچ آرٹ اسٹوڈیو ✦',hero_sub:'جہاں آپ کی کہانیاں لازوال خاکے بنتی ہیں',hero_cta:'اپنا اسکیچ آرڈر کریں',about_label:'◆ ہماری کہانی',about_title:'جذبے سے بنایا',gallery_label:'◆ پورٹ فولیو',gallery_title:'ہمارے شاہکار',order_label:'◆ اپنا آرٹ کمیشن کریں',order_title:'اسکیچ آرڈر کریں',order_btn:'WhatsApp سے آرڈر بھیجیں',game_label:'◆ آرٹ نینجا منی گیم',game_title:'آرٹ کا سامان کاٹیں!',footer_copy:'© 2025 ArtVerse. ♥ سے بنایا | جملہ حقوق محفوظ ہیں۔'},
si:{code:'si',label:'SI',dir:'ltr',loader_sub:'කලාව විශ්වය හමුවන තැන',nav_home:'මුල් පිටුව',nav_about:'අප ගැන',nav_gallery:'ගැලරිය',nav_order:'ඇණවුම',nav_game:'මිනි ක්‍රීඩාව',hero_eyebrow:'✦ ප්‍රිමියම් සිතුවම් කලා ශාලාව ✦',hero_sub:'ඔබේ කතා සදාකාලික සිතුවම් බවට පත්වන තැන',hero_cta:'ඔබේ සිතුවම ඇණවුම් කරන්න',about_label:'◆ අපේ කතාව',about_title:'දැඩි කැපවීමකින් නිර්මිත',gallery_label:'◆ පෝට්ෆොලියෝව',gallery_title:'අපේ මාස්ටර්පීස්',order_label:'◆ ඔබේ කලාව ඇණවුම් කරන්න',order_title:'සිතුවම ඇණවුම් කරන්න',order_btn:'WhatsApp හරහා ඇණවුම යවන්න',game_label:'◆ ආර්ට් නින්ජා මිනි ක්‍රීඩාව',game_title:'කලා ද්‍රව්‍ය කපන්න!',footer_copy:'© 2025 ArtVerse. ♥ සිදිකොට | සියලු හිමිකම් ඇවිරිණි.'},
ne:{code:'ne',label:'NE',dir:'ltr',loader_sub:'जहाँ कला ब्रह्माण्डसँग भेट्छ',nav_home:'होमपेज',nav_about:'हाम्रोबारे',nav_gallery:'ग्यालरी',nav_order:'अर्डर',nav_game:'मिनी गेम',hero_eyebrow:'✦ प्रिमियम स्केच आर्ट स्टुडियो ✦',hero_sub:'जहाँ तपाईंका कथाहरू शाश्वत स्केचमा परिणत हुन्छन्',hero_cta:'आफ्नो स्केच अर्डर गर्नुहोस्',about_label:'◆ हाम्रो कथा',about_title:'जोशका साथ निर्मित',gallery_label:'◆ पोर्टफोलियो',gallery_title:'हाम्रा उत्कृष्ट कृतिहरू',order_label:'◆ आफ्नो कला कमिसन गर्नुहोस्',order_title:'स्केच अर्डर गर्नुहोस्',order_btn:'WhatsApp मार्फत अर्डर पठाउनुहोस्',game_label:'◆ आर्ट निन्जा मिनी गेम',game_title:'आर्ट सामग्री काट्नुहोस्!',footer_copy:'© 2025 ArtVerse. ♥ ले बनाइएको | सर्वाधिकार सुरक्षित।'},
es:{code:'es',label:'ES',dir:'ltr',loader_sub:'DONDE EL ARTE SE ENCUENTRA CON EL UNIVERSO',nav_home:'Inicio',nav_about:'Acerca de',nav_gallery:'Galería',nav_order:'Pedir',nav_game:'Mini Juego',hero_eyebrow:'✦ ESTUDIO DE ARTE PREMIUM ✦',hero_sub:'Donde tus historias se convierten en bocetos eternos',hero_cta:'PEDIR TU BOCETO',about_label:'◆ NUESTRA HISTORIA',about_title:'Creado con Pasión',gallery_label:'◆ PORTAFOLIO',gallery_title:'Nuestras Obras Maestras',order_label:'◆ ENCARGA TU ARTE',order_title:'Pedir un Boceto',order_btn:'ENVIAR PEDIDO POR WHATSAPP',game_label:'◆ MINI JUEGO ART NINJA',game_title:'¡Corta los materiales!',footer_copy:'© 2025 ArtVerse. Hecho con ♥ | Todos los derechos reservados.'},
fr:{code:'fr',label:'FR',dir:'ltr',loader_sub:"OÙ L'ART RENCONTRE L'UNIVERS",nav_home:'Accueil',nav_about:'À propos',nav_gallery:'Galerie',nav_order:'Commander',nav_game:'Mini Jeu',hero_eyebrow:"✦ STUDIO D'ART PREMIUM ✦",hero_sub:'Où vos histoires deviennent des croquis intemporels',hero_cta:'COMMANDER VOTRE CROQUIS',about_label:'◆ NOTRE HISTOIRE',about_title:"Créé avec Passion",gallery_label:'◆ PORTFOLIO',gallery_title:"Nos Chefs-d'œuvre",order_label:'◆ COMMANDEZ VOTRE ART',order_title:'Commander un Croquis',order_btn:'ENVOYER LA COMMANDE VIA WHATSAPP',game_label:'◆ MINI JEU ART NINJA',game_title:'Tranchez les fournitures!',footer_copy:'© 2025 ArtVerse. Fait avec ♥ | Tous droits réservés.'},
de:{code:'de',label:'DE',dir:'ltr',loader_sub:'WO KUNST AUF DAS UNIVERSUM TRIFFT',nav_home:'Startseite',nav_about:'Über uns',nav_gallery:'Galerie',nav_order:'Bestellen',nav_game:'Mini-Spiel',hero_eyebrow:'✦ PREMIUM SKETCH ART STUDIO ✦',hero_sub:'Wo Ihre Geschichten zu zeitlosen Skizzen werden',hero_cta:'SKIZZE BESTELLEN',about_label:'◆ UNSERE GESCHICHTE',about_title:'Mit Leidenschaft erschaffen',gallery_label:'◆ PORTFOLIO',gallery_title:'Unsere Meisterwerke',order_label:'◆ BESTELLEN SIE IHRE KUNST',order_title:'Skizze bestellen',order_btn:'BESTELLUNG PER WHATSAPP SENDEN',game_label:'◆ ART NINJA MINI-SPIEL',game_title:'Schneide die Kunstmaterialien!',footer_copy:'© 2025 ArtVerse. Mit ♥ gemacht | Alle Rechte vorbehalten.'},
it:{code:'it',label:'IT',dir:'ltr',loader_sub:"DOVE L'ARTE INCONTRA L'UNIVERSO",nav_home:'Home',nav_about:'Chi siamo',nav_gallery:'Galleria',nav_order:'Ordina',nav_game:'Mini Gioco',hero_eyebrow:"✦ STUDIO D'ARTE PREMIUM ✦",hero_sub:'Dove le tue storie diventano schizzi senza tempo',hero_cta:'ORDINA IL TUO SCHIZZO',about_label:'◆ LA NOSTRA STORIA',about_title:'Creato con Passione',gallery_label:'◆ PORTFOLIO',gallery_title:'I Nostri Capolavori',order_label:'◆ COMMISSIONA LA TUA ARTE',order_title:'Ordina uno Schizzo',order_btn:'INVIA ORDINE VIA WHATSAPP',game_label:'◆ MINI GIOCO ART NINJA',game_title:'Taglia i materiali artistici!',footer_copy:'© 2025 ArtVerse. Fatto con ♥ | Tutti i diritti riservati.'},
pt:{code:'pt',label:'PT',dir:'ltr',loader_sub:'ONDE A ARTE ENCONTRA O UNIVERSO',nav_home:'Início',nav_about:'Sobre',nav_gallery:'Galeria',nav_order:'Pedir',nav_game:'Mini Jogo',hero_eyebrow:'✦ ESTÚDIO DE ARTE PREMIUM ✦',hero_sub:'Onde suas histórias se tornam esboços eternos',hero_cta:'PEDIR SEU ESBOÇO',about_label:'◆ NOSSA HISTÓRIA',about_title:'Criado com Paixão',gallery_label:'◆ PORTFÓLIO',gallery_title:'Nossas Obras-primas',order_label:'◆ ENCOMENDE SUA ARTE',order_title:'Pedir um Esboço',order_btn:'ENVIAR PEDIDO VIA WHATSAPP',game_label:'◆ MINI JOGO ART NINJA',game_title:'Corte os materiais de arte!',footer_copy:'© 2025 ArtVerse. Feito com ♥ | Todos os direitos reservados.'},
pt_br:{code:'pt_br',label:'PT-BR',dir:'ltr',loader_sub:'ONDE A ARTE ENCONTRA O UNIVERSO',nav_home:'Início',nav_about:'Sobre nós',nav_gallery:'Galeria',nav_order:'Pedir',nav_game:'Mini Jogo',hero_eyebrow:'✦ ESTÚDIO DE ARTE PREMIUM ✦',hero_sub:'Onde suas histórias se tornam esboços eternos',hero_cta:'PEDIR MEU ESBOÇO',about_label:'◆ NOSSA HISTÓRIA',about_title:'Criado com Paixão',gallery_label:'◆ PORTFÓLIO',gallery_title:'Nossas Obras-primas',order_label:'◆ ENCOMENDE SUA ARTE',order_title:'Pedir um Esboço',order_btn:'ENVIAR PEDIDO PELO WHATSAPP',game_label:'◆ MINI JOGO ART NINJA',game_title:'Corte os materiais de arte!',footer_copy:'© 2025 ArtVerse. Feito com ♥ | Todos os direitos reservados.'},
ru:{code:'ru',label:'RU',dir:'ltr',loader_sub:'ГДЕ ИСКУССТВО ВСТРЕЧАЕТ ВСЕЛЕННУЮ',nav_home:'Главная',nav_about:'О нас',nav_gallery:'Галерея',nav_order:'Заказать',nav_game:'Мини-игра',hero_eyebrow:'✦ ПРЕМИАЛЬНАЯ ART СТУДИЯ ✦',hero_sub:'Где ваши истории становятся вечными эскизами',hero_cta:'ЗАКАЗАТЬ СКЕТЧ',about_label:'◆ НАША ИСТОРИЯ',about_title:'Создано с Душой',gallery_label:'◆ ПОРТФОЛИО',gallery_title:'Наши Шедевры',order_label:'◆ ЗАКАЖИТЕ СВОЁ ИСКУССТВО',order_title:'Заказать Скетч',order_btn:'ОТПРАВИТЬ ЗАКАЗ ЧЕРЕЗ WHATSAPP',game_label:'◆ МИНИ-ИГРА АРТ НИНДЗЯ',game_title:'Режь художественные принадлежности!',footer_copy:'© 2025 ArtVerse. Сделано с ♥ | Все права защищены.'},
nl:{code:'nl',label:'NL',dir:'ltr',loader_sub:'WAAR KUNST HET UNIVERSUM ONTMOET',nav_home:'Home',nav_about:'Over ons',nav_gallery:'Galerij',nav_order:'Bestellen',nav_game:'Mini Spel',hero_eyebrow:'✦ PREMIUM SCHETS KUNSTSTUDIO ✦',hero_sub:'Waar uw verhalen tijdloze schetsen worden',hero_cta:'BESTEL UW SCHETS',about_label:'◆ ONS VERHAAL',about_title:'Gemaakt met Passie',gallery_label:'◆ PORTFOLIO',gallery_title:'Onze Meesterwerken',order_label:'◆ BESTEL UW KUNST',order_title:'Schets bestellen',order_btn:'BESTELLING VIA WHATSAPP STUREN',game_label:'◆ ART NINJA MINI SPEL',game_title:'Snij de kunstmaterialen!',footer_copy:'© 2025 ArtVerse. Gemaakt met ♥ | Alle rechten voorbehouden.'},
pl:{code:'pl',label:'PL',dir:'ltr',loader_sub:'GDZIE SZTUKA SPOTYKA WSZECHŚWIAT',nav_home:'Strona główna',nav_about:'O nas',nav_gallery:'Galeria',nav_order:'Zamów',nav_game:'Mini Gra',hero_eyebrow:'✦ PREMIUM STUDIO SZKICU ✦',hero_sub:'Gdzie twoje historie stają się ponadczasowymi szkicami',hero_cta:'ZAMÓW SWÓJ SZKIC',about_label:'◆ NASZA HISTORIA',about_title:'Tworzone z Pasją',gallery_label:'◆ PORTFOLIO',gallery_title:'Nasze Arcydzieła',order_label:'◆ ZAMÓW SWOJĄ SZTUKĘ',order_title:'Zamów Szkic',order_btn:'WYŚLIJ ZAMÓWIENIE PRZEZ WHATSAPP',game_label:'◆ ART NINJA MINI GRA',game_title:'Tnie materiały artystyczne!',footer_copy:'© 2025 ArtVerse. Zrobione z ♥ | Wszelkie prawa zastrzeżone.'},
uk:{code:'uk',label:'UK',dir:'ltr',loader_sub:'ДЕ МИСТЕЦТВО ЗУСТРІЧАЄ ВСЕСВІТ',nav_home:'Головна',nav_about:'Про нас',nav_gallery:'Галерея',nav_order:'Замовити',nav_game:'Міні-гра',hero_eyebrow:'✦ ПРЕМІУМ СТУДІЯ ЕСКІЗІВ ✦',hero_sub:'Де ваші історії стають вічними ескізами',hero_cta:'ЗАМОВИТИ ЕСКІЗ',about_label:'◆ НАША ІСТОРІЯ',about_title:'Створено з Пристрастю',gallery_label:'◆ ПОРТФОЛІО',gallery_title:'Наші Шедеври',order_label:'◆ ЗАМОВТЕ СВОЄ МИСТЕЦТВО',order_title:'Замовити Ескіз',order_btn:'НАДІСЛАТИ ЗАМОВЛЕННЯ ЧЕРЕЗ WHATSAPP',game_label:'◆ АРТ НІНДЗЯ МІНІ-ГРА',game_title:'Ріж художні матеріали!',footer_copy:'© 2025 ArtVerse. Зроблено з ♥ | Всі права захищені.'},
sv:{code:'sv',label:'SV',dir:'ltr',loader_sub:'DÄR KONST MÖTER UNIVERSUM',nav_home:'Hem',nav_about:'Om oss',nav_gallery:'Galleri',nav_order:'Beställ',nav_game:'Minispel',hero_eyebrow:'✦ PREMIUM SKISS KONSTSTUDIO ✦',hero_sub:'Där dina berättelser blir tidlösa skisser',hero_cta:'BESTÄLL DIN SKISS',about_label:'◆ VÅR HISTORIA',about_title:'Skapad med Passion',gallery_label:'◆ PORTFOLIO',gallery_title:'Våra Mästerverk',order_label:'◆ BESTÄLL DIN KONST',order_title:'Beställ en Skiss',order_btn:'SKICKA BESTÄLLNING VIA WHATSAPP',game_label:'◆ ART NINJA MINISPEL',game_title:'Skär konstmaterialen!',footer_copy:'© 2025 ArtVerse. Gjord med ♥ | Alla rättigheter reserverade.'},
no:{code:'no',label:'NO',dir:'ltr',loader_sub:'HVOR KUNST MØTER UNIVERSET',nav_home:'Hjem',nav_about:'Om oss',nav_gallery:'Galleri',nav_order:'Bestill',nav_game:'Minispill',hero_eyebrow:'✦ PREMIUM SKISSE KUNSTSTUDIO ✦',hero_sub:'Hvor historiene dine blir tidløse skisser',hero_cta:'BESTILL DIN SKISSE',about_label:'◆ VÅR HISTORIE',about_title:'Laget med Lidenskap',gallery_label:'◆ PORTEFØLJE',gallery_title:'Våre Mesterverk',order_label:'◆ BESTILL DIN KUNST',order_title:'Bestill en Skisse',order_btn:'SEND BESTILLING VIA WHATSAPP',game_label:'◆ ART NINJA MINISPILL',game_title:'Skjær kunstmaterialene!',footer_copy:'© 2025 ArtVerse. Laget med ♥ | Alle rettigheter reservert.'},
da:{code:'da',label:'DA',dir:'ltr',loader_sub:'HVOR KUNST MØDER UNIVERSET',nav_home:'Hjem',nav_about:'Om os',nav_gallery:'Galleri',nav_order:'Bestil',nav_game:'Minispil',hero_eyebrow:'✦ PREMIUM SKITSE KUNSTSTUDIO ✦',hero_sub:'Hvor dine historier bliver til tidløse skitser',hero_cta:'BESTIL DIN SKITSE',about_label:'◆ VORES HISTORIE',about_title:'Skabt med Passion',gallery_label:'◆ PORTFOLIO',gallery_title:'Vores Mesterværker',order_label:'◆ BESTIL DIN KUNST',order_title:'Bestil en Skitse',order_btn:'SEND BESTILLING VIA WHATSAPP',game_label:'◆ ART NINJA MINISPIL',game_title:'Skær kunstmaterialerne!',footer_copy:'© 2025 ArtVerse. Lavet med ♥ | Alle rettigheder forbeholdes.'},
fi:{code:'fi',label:'FI',dir:'ltr',loader_sub:'MISSÄ TAIDE KOHTAA UNIVERSUMIN',nav_home:'Etusivu',nav_about:'Meistä',nav_gallery:'Galleria',nav_order:'Tilaa',nav_game:'Minipeli',hero_eyebrow:'✦ PREMIUM LUONNOS TAIDESTUDIO ✦',hero_sub:'Missä tarinasi muuttuvat ajattomiksi luonnoksiksi',hero_cta:'TILAA LUONNOKSESI',about_label:'◆ TARINAMME',about_title:'Luotu Intohimolla',gallery_label:'◆ PORTFOLIO',gallery_title:'Mestariteoksemme',order_label:'◆ TILAA TAIDETTASI',order_title:'Tilaa Luonnos',order_btn:'LÄHETÄ TILAUS WHATSAPPIN KAUTTA',game_label:'◆ ART NINJA MINIPELI',game_title:'Leikkaa taidetarvikkeet!',footer_copy:'© 2025 ArtVerse. Tehty ♥:llä | Kaikki oikeudet pidätetään.'},
cs:{code:'cs',label:'CS',dir:'ltr',loader_sub:'KDE SE UMĚNÍ SETKÁVÁ S VESMÍREM',nav_home:'Domů',nav_about:'O nás',nav_gallery:'Galerie',nav_order:'Objednat',nav_game:'Mini Hra',hero_eyebrow:'✦ PRÉMIOVÉ STUDIO SKIC ✦',hero_sub:'Kde se vaše příběhy stávají nadčasovými skicami',hero_cta:'OBJEDNAT SKICU',about_label:'◆ NÁŠ PŘÍBĚH',about_title:'Vytvořeno s Vášní',gallery_label:'◆ PORTFOLIO',gallery_title:'Naše Mistrovská Díla',order_label:'◆ OBJEDNEJTE SVÉ UMĚNÍ',order_title:'Objednat Skicu',order_btn:'ODESLAT OBJEDNÁVKU PŘES WHATSAPP',game_label:'◆ ART NINJA MINI HRA',game_title:'Přeřízni výtvarné potřeby!',footer_copy:'© 2025 ArtVerse. Vytvořeno s ♥ | Všechna práva vyhrazena.'},
ro:{code:'ro',label:'RO',dir:'ltr',loader_sub:'UNDE ARTA ÎNTÂLNEȘTE UNIVERSUL',nav_home:'Acasă',nav_about:'Despre noi',nav_gallery:'Galerie',nav_order:'Comandă',nav_game:'Mini Joc',hero_eyebrow:'✦ STUDIO DE ARTĂ PREMIUM ✦',hero_sub:'Unde poveștile tale devin schițe nemuritoare',hero_cta:'COMANDĂ SCHIȚA TA',about_label:'◆ POVESTEA NOASTRĂ',about_title:'Creat cu Pasiune',gallery_label:'◆ PORTOFOLIU',gallery_title:'Capodoperele Noastre',order_label:'◆ COMANDAȚI ARTA VOASTRĂ',order_title:'Comandă o Schiță',order_btn:'TRIMITE COMANDA PRIN WHATSAPP',game_label:'◆ MINI JOC ART NINJA',game_title:'Taie materialele de artă!',footer_copy:'© 2025 ArtVerse. Făcut cu ♥ | Toate drepturile rezervate.'},
hu:{code:'hu',label:'HU',dir:'ltr',loader_sub:'AHOL A MŰVÉSZET TALÁLKOZIK AZ UNIVERZUMMAL',nav_home:'Kezdőlap',nav_about:'Rólunk',nav_gallery:'Galéria',nav_order:'Rendelés',nav_game:'Mini Játék',hero_eyebrow:'✦ PRÉMIUM VÁZLAT MŰVÉSZETI STÚDIÓ ✦',hero_sub:'Ahol a történeteid örök vázlatokká válnak',hero_cta:'RENDELJE MEG VÁZLATÁT',about_label:'◆ A MI TÖRTÉNETÜNK',about_title:'Szenvedéllyel alkotva',gallery_label:'◆ PORTFÓLIÓ',gallery_title:'Remekműveink',order_label:'◆ RENDELJE MEG MŰVÉSZETÉT',order_title:'Rendelj Vázlatot',order_btn:'RENDELÉS KÜLDÉSE WHATSAPP-ON',game_label:'◆ ART NINJA MINI JÁTÉK',game_title:'Vágd el a művészeti kellékeket!',footer_copy:'© 2025 ArtVerse. ♥-vel készítve | Minden jog fenntartva.'},
el:{code:'el',label:'EL',dir:'ltr',loader_sub:'ΟΠΟΥ Η ΤΕΧΝΗ ΣΥΝΑΝΤΑ ΤΟ ΣΥΜΠΑΝ',nav_home:'Αρχική',nav_about:'Σχετικά',nav_gallery:'Γκαλερί',nav_order:'Παραγγελία',nav_game:'Μίνι Παιχνίδι',hero_eyebrow:'✦ PREMIUM STUDIO ΣΧΕΔΙΩΝ ✦',hero_sub:'Όπου οι ιστορίες σας γίνονται αιώνια σχέδια',hero_cta:'ΠΑΡΑΓΓΕΙΛΤΕ ΤΟ ΣΧΕΔΙΟ ΣΑΣ',about_label:'◆ Η ΙΣΤΟΡΙΑ ΜΑΣ',about_title:'Φτιαγμένο με Πάθος',gallery_label:'◆ ΧΑΡΤΟΦΥΛΑΚΙΟ',gallery_title:'Τα Αριστουργήματά μας',order_label:'◆ ΠΑΡΑΓΓΕΙΛΤΕ ΤΗΝ ΤΕΧΝΗ ΣΑΣ',order_title:'Παραγγελία Σχεδίου',order_btn:'ΑΠΟΣΤΟΛΗ ΠΑΡΑΓΓΕΛΙΑΣ ΜΕΣΩ WHATSAPP',game_label:'◆ MINI ΠΑΙΧΝΙΔΙ ART NINJA',game_title:'Κόψε τα καλλιτεχνικά υλικά!',footer_copy:'© 2025 ArtVerse. Φτιαγμένο με ♥ | Όλα τα δικαιώματα διατηρούνται.'},
sk:{code:'sk',label:'SK',dir:'ltr',loader_sub:'KDE SA UMENIE STRETÁVA S VESMÍROM',nav_home:'Domov',nav_about:'O nás',nav_gallery:'Galéria',nav_order:'Objednať',nav_game:'Mini Hra',hero_eyebrow:'✦ PRÉMIOVÉ ŠTÚDIO SKÍC ✦',hero_sub:'Kde sa vaše príbehy stávajú nadčasovými skicami',hero_cta:'OBJEDNAJTE SVOJU SKICU',about_label:'◆ NÁŠ PRÍBEH',about_title:'Vytvorené s Vášňou',gallery_label:'◆ PORTFÓLIO',gallery_title:'Naše Majstrovské Diela',order_label:'◆ OBJEDNAJTE SVOJE UMENIE',order_title:'Objednať Skicu',order_btn:'ODOSLAŤ OBJEDNÁVKU CEZ WHATSAPP',game_label:'◆ ART NINJA MINI HRA',game_title:'Prestrihni výtvarné potreby!',footer_copy:'© 2025 ArtVerse. Vytvorené s ♥ | Všetky práva vyhradené.'},
bg:{code:'bg',label:'BG',dir:'ltr',loader_sub:'КЪДЕТО ИЗКУСТВОТО СРЕЩА ВСЕЛЕНАТА',nav_home:'Начало',nav_about:'За нас',nav_gallery:'Галерия',nav_order:'Поръчка',nav_game:'Мини Игра',hero_eyebrow:'✦ ПРЕМИУМ СТУДИО ЗА СКИЦИ ✦',hero_sub:'Където историите ви стават вечни скици',hero_cta:'ПОРЪЧАЙТЕ СКИЦАТА СИ',about_label:'◆ НАШАТА ИСТОРИЯ',about_title:'Създадено с Страст',gallery_label:'◆ ПОРТФОЛИО',gallery_title:'Нашите Шедьоври',order_label:'◆ ПОРЪЧАЙТЕ ВАШЕТО ИЗКУСТВО',order_title:'Поръчай Скица',order_btn:'ИЗПРАТИ ПОРЪЧКА ЧРЕЗ WHATSAPP',game_label:'◆ АРТ НИНДЖА МИНИ ИГРА',game_title:'Режи арт материалите!',footer_copy:'© 2025 ArtVerse. Направено с ♥ | Всички права запазени.'},
hr:{code:'hr',label:'HR',dir:'ltr',loader_sub:'GDJE UMJETNOST SUSREĆE SVEMIR',nav_home:'Početna',nav_about:'O nama',nav_gallery:'Galerija',nav_order:'Naruči',nav_game:'Mini Igra',hero_eyebrow:'✦ PREMIUM STUDIO ZA SKICE ✦',hero_sub:'Gdje vaše priče postaju vječne skice',hero_cta:'NARUČI SVOJU SKICU',about_label:'◆ NAŠA PRIČA',about_title:'Stvoreno s Strašću',gallery_label:'◆ PORTFOLIO',gallery_title:'Naša Remek-Djela',order_label:'◆ NARUČI SVOJU UMJETNOST',order_title:'Naruči Skicu',order_btn:'POŠALJI NARUDŽBU PUTEM WHATSAPP-A',game_label:'◆ ART NINJA MINI IGRA',game_title:'Reži umjetničke materijale!',footer_copy:'© 2025 ArtVerse. Napravljeno s ♥ | Sva prava pridržana.'},
sr:{code:'sr',label:'SR',dir:'ltr',loader_sub:'ГДЕ УМЕТНОСТ СУСРЕЋЕ СВЕМИР',nav_home:'Почетна',nav_about:'О нама',nav_gallery:'Галерија',nav_order:'Поручи',nav_game:'Мини Игра',hero_eyebrow:'✦ ПРЕМИУМ СТУДИО ЗА СКИЦЕ ✦',hero_sub:'Где ваше приче постају вечне скице',hero_cta:'ПОРУЧИ СВОЈУ СКИЦУ',about_label:'◆ НАША ПРИЧА',about_title:'Створено са Страшћу',gallery_label:'◆ ПОРТФОЛИО',gallery_title:'Наша Ремек-Дела',order_label:'◆ ПОРУЧИ СВОЈУ УМЕТНОСТ',order_title:'Поручи Скицу',order_btn:'ПОШАЉИ ПОРУЏБИНУ ПРЕКО WHATSAPP-А',game_label:'◆ АРТ НИНЏА МИНИ ИГРА',game_title:'Сечи уметничке материјале!',footer_copy:'© 2025 ArtVerse. Направљено са ♥ | Сва права задржана.'},
lt:{code:'lt',label:'LT',dir:'ltr',loader_sub:'KUR MENAS SUTINKA VISATĄ',nav_home:'Pradinis',nav_about:'Apie mus',nav_gallery:'Galerija',nav_order:'Užsakyti',nav_game:'Mini Žaidimas',hero_eyebrow:'✦ AUKŠČIAUSIOS KOKYBĖS ESKIZŲ STUDIJA ✦',hero_sub:'Kur jūsų istorijos tampa amžinais eskizais',hero_cta:'UŽSAKYKITE SAVO ESKIZĄ',about_label:'◆ MŪSŲ ISTORIJA',about_title:'Sukurta su Aistra',gallery_label:'◆ PORTFOLIO',gallery_title:'Mūsų Šedevrai',order_label:'◆ UŽSAKYKITE SAVO MENĄ',order_title:'Užsakyti Eskizą',order_btn:'SIŲSTI UŽSAKYMĄ PER WHATSAPP',game_label:'◆ ART NINJA MINI ŽAIDIMAS',game_title:'Pjauk meno reikmenis!',footer_copy:'© 2025 ArtVerse. Sukurta su ♥ | Visos teisės saugomos.'},
lv:{code:'lv',label:'LV',dir:'ltr',loader_sub:'KUR MĀKSLA SATIEK VISUMU',nav_home:'Sākumlapa',nav_about:'Par mums',nav_gallery:'Galerija',nav_order:'Pasūtīt',nav_game:'Mini Spēle',hero_eyebrow:'✦ PREMIUM SKICES MĀKSLAS STUDIJA ✦',hero_sub:'Kur jūsu stāsti kļūst par mūžīgiem skicēm',hero_cta:'PASŪTIET SAVU SKICI',about_label:'◆ MŪSU STĀSTS',about_title:'Veidots ar Aizrautību',gallery_label:'◆ PORTFOLIO',gallery_title:'Mūsu Šedevri',order_label:'◆ PASŪTIET SAVU MĀKSLU',order_title:'Pasūtīt Skici',order_btn:'NOSŪTĪT PASŪTĪJUMU PA WHATSAPP',game_label:'◆ ART NINJA MINI SPĒLE',game_title:'Griez mākslas materiālus!',footer_copy:'© 2025 ArtVerse. Veidots ar ♥ | Visas tiesības paturētas.'},
et:{code:'et',label:'ET',dir:'ltr',loader_sub:'KUS KUNST KOHTUB UNIVERSUMIGA',nav_home:'Avaleht',nav_about:'Meist',nav_gallery:'Galerii',nav_order:'Telli',nav_game:'Mini Mäng',hero_eyebrow:'✦ PREMIUM VISANDITE KUNSTISTUUDIO ✦',hero_sub:'Kus teie lood saavad igavesteks visanditeks',hero_cta:'TELLIGE OMA VISAND',about_label:'◆ MEIE LUGU',about_title:'Loodud Kirega',gallery_label:'◆ PORTFOOLIO',gallery_title:'Meie Meistritööd',order_label:'◆ TELLIGE OMA KUNST',order_title:'Telli Visand',order_btn:'SAADA TELLIMUS WHATSAPPI KAUDU',game_label:'◆ ART NINJA MINI MÄNG',game_title:'Lõika kunstimaterjalid!',footer_copy:'© 2025 ArtVerse. Tehtud ♥-ga | Kõik õigused kaitstud.'},
ca:{code:'ca',label:'CA',dir:'ltr',loader_sub:"ON L'ART ES TROBA AMB L'UNIVERS",nav_home:'Inici',nav_about:'Sobre nosaltres',nav_gallery:'Galeria',nav_order:'Demanar',nav_game:'Mini Joc',hero_eyebrow:"✦ ESTUDI D'ART PREMIUM ✦",hero_sub:'On les teves històries es converteixen en esbossos eterns',hero_cta:'DEMANA EL TEU ESBÓS',about_label:'◆ LA NOSTRA HISTÒRIA',about_title:'Creat amb Passió',gallery_label:'◆ PORTFOLI',gallery_title:'Les Nostres Obres Mestres',order_label:"◆ ENCARREGA LA TEVA ART",order_title:'Demanar un Esbós',order_btn:'ENVIAR COMANDA PER WHATSAPP',game_label:'◆ MINI JOC ART NINJA',game_title:'Talla els materials artístics!',footer_copy:'© 2025 ArtVerse. Fet amb ♥ | Tots els drets reservats.'},
zh:{code:'zh',label:'中文',dir:'ltr',loader_sub:'艺术与宇宙相遇之处',nav_home:'首页',nav_about:'关于我们',nav_gallery:'作品集',nav_order:'下单',nav_game:'小游戏',hero_eyebrow:'✦ 高端素描艺术工作室 ✦',hero_sub:'让您的故事成为永恒的素描',hero_cta:'立即订购素描',about_label:'◆ 我们的故事',about_title:'用热情创作',gallery_label:'◆ 作品集',gallery_title:'我们的杰作',order_label:'◆ 委托您的艺术',order_title:'订购素描',order_btn:'通过WhatsApp发送订单',game_label:'◆ 艺术忍者小游戏',game_title:'切割艺术用品！',footer_copy:'© 2025 ArtVerse. 用 ♥ 制作 | 版权所有。'},
zh_tw:{code:'zh_tw',label:'繁中',dir:'ltr',loader_sub:'藝術與宇宙相遇之處',nav_home:'首頁',nav_about:'關於我們',nav_gallery:'作品集',nav_order:'下單',nav_game:'小遊戲',hero_eyebrow:'✦ 高端素描藝術工作室 ✦',hero_sub:'讓您的故事成為永恆的素描',hero_cta:'立即訂購素描',about_label:'◆ 我們的故事',about_title:'用熱情創作',gallery_label:'◆ 作品集',gallery_title:'我們的傑作',order_label:'◆ 委託您的藝術',order_title:'訂購素描',order_btn:'透過WhatsApp發送訂單',game_label:'◆ 藝術忍者小遊戲',game_title:'切割藝術用品！',footer_copy:'© 2025 ArtVerse. 用 ♥ 製作 | 版權所有。'},
ja:{code:'ja',label:'日本語',dir:'ltr',loader_sub:'アートが宇宙と出会う場所',nav_home:'ホーム',nav_about:'私たちについて',nav_gallery:'ギャラリー',nav_order:'注文',nav_game:'ミニゲーム',hero_eyebrow:'✦ プレミアムスケッチアートスタジオ ✦',hero_sub:'あなたの物語が永遠のスケッチになる場所',hero_cta:'スケッチを注文する',about_label:'◆ 私たちのストーリー',about_title:'情熱を込めて',gallery_label:'◆ ポートフォリオ',gallery_title:'私たちの傑作',order_label:'◆ アートを注文する',order_title:'スケッチを注文',order_btn:'WhatsAppで注文を送る',game_label:'◆ アートニンジャミニゲーム',game_title:'アート用品を切れ！',footer_copy:'© 2025 ArtVerse. ♥ で作られました | 全著作権所有。'},
ko:{code:'ko',label:'한국어',dir:'ltr',loader_sub:'예술이 우주를 만나는 곳',nav_home:'홈',nav_about:'소개',nav_gallery:'갤러리',nav_order:'주문',nav_game:'미니 게임',hero_eyebrow:'✦ 프리미엄 스케치 아트 스튜디오 ✦',hero_sub:'당신의 이야기가 영원한 스케치가 되는 곳',hero_cta:'스케치 주문하기',about_label:'◆ 우리의 이야기',about_title:'열정으로 만들다',gallery_label:'◆ 포트폴리오',gallery_title:'우리의 걸작',order_label:'◆ 아트 주문하기',order_title:'스케치 주문',order_btn:'WhatsApp으로 주문 보내기',game_label:'◆ 아트 닌자 미니 게임',game_title:'미술 용품을 잘라라!',footer_copy:'© 2025 ArtVerse. ♥ 로 만들었습니다 | 모든 권리 보유.'},
vi:{code:'vi',label:'VI',dir:'ltr',loader_sub:'NƠI NGHỆ THUẬT GẶP VŨ TRỤ',nav_home:'Trang chủ',nav_about:'Về chúng tôi',nav_gallery:'Thư viện',nav_order:'Đặt hàng',nav_game:'Mini Game',hero_eyebrow:'✦ STUDIO PHÁC THẢO NGHỆ THUẬT CAO CẤP ✦',hero_sub:'Nơi câu chuyện của bạn trở thành phác thảo bất hủ',hero_cta:'ĐẶT HÀNG PHÁC THẢO',about_label:'◆ CÂU CHUYỆN CỦA CHÚNG TÔI',about_title:'Tạo Ra Với Đam Mê',gallery_label:'◆ BỘ SƯU TẬP',gallery_title:'Các Kiệt Tác Của Chúng Tôi',order_label:'◆ ĐẶT HÀNG NGHỆ THUẬT CỦA BẠN',order_title:'Đặt Hàng Phác Thảo',order_btn:'GỬI ĐƠN HÀNG QUA WHATSAPP',game_label:'◆ MINI GAME ART NINJA',game_title:'Chặt các vật dụng nghệ thuật!',footer_copy:'© 2025 ArtVerse. Tạo ra với ♥ | Tất cả quyền được bảo lưu.'},
th:{code:'th',label:'TH',dir:'ltr',loader_sub:'ที่ที่ศิลปะพบกับจักรวาล',nav_home:'หน้าแรก',nav_about:'เกี่ยวกับเรา',nav_gallery:'แกลเลอรี่',nav_order:'สั่งซื้อ',nav_game:'มินิเกม',hero_eyebrow:'✦ สตูดิโอศิลปะระดับพรีเมียม ✦',hero_sub:'ที่ที่เรื่องราวของคุณกลายเป็นภาพสเก็ตช์อมตะ',hero_cta:'สั่งภาพสเก็ตช์ของคุณ',about_label:'◆ เรื่องราวของเรา',about_title:'สร้างด้วยความหลงใหล',gallery_label:'◆ ผลงาน',gallery_title:'ผลงานชิ้นเอกของเรา',order_label:'◆ สั่งงานศิลปะของคุณ',order_title:'สั่งภาพสเก็ตช์',order_btn:'ส่งคำสั่งซื้อทาง WhatsApp',game_label:'◆ มินิเกม ART NINJA',game_title:'ฟันอุปกรณ์ศิลปะ!',footer_copy:'© 2025 ArtVerse. สร้างด้วย ♥ | สงวนลิขสิทธิ์ทั้งหมด'},
id:{code:'id',label:'ID',dir:'ltr',loader_sub:'DIMANA SENI BERTEMU ALAM SEMESTA',nav_home:'Beranda',nav_about:'Tentang Kami',nav_gallery:'Galeri',nav_order:'Pesan',nav_game:'Mini Game',hero_eyebrow:'✦ STUDIO SENI SKETSA PREMIUM ✦',hero_sub:'Dimana kisah Anda menjadi sketsa abadi',hero_cta:'PESAN SKETSA ANDA',about_label:'◆ KISAH KAMI',about_title:'Dibuat dengan Penuh Semangat',gallery_label:'◆ PORTOFOLIO',gallery_title:'Mahakarya Kami',order_label:'◆ PESAN KARYA SENI ANDA',order_title:'Pesan Sketsa',order_btn:'KIRIM PESANAN VIA WHATSAPP',game_label:'◆ MINI GAME ART NINJA',game_title:'Potong perlengkapan seni!',footer_copy:'© 2025 ArtVerse. Dibuat dengan ♥ | Semua hak dilindungi.'},
ms:{code:'ms',label:'MS',dir:'ltr',loader_sub:'DI MANA SENI BERTEMU ALAM SEMESTA',nav_home:'Laman Utama',nav_about:'Tentang Kami',nav_gallery:'Galeri',nav_order:'Pesan',nav_game:'Mini Permainan',hero_eyebrow:'✦ STUDIO SENI LAKARAN PREMIUM ✦',hero_sub:'Di mana kisah anda menjadi lakaran abadi',hero_cta:'PESAN LAKARAN ANDA',about_label:'◆ KISAH KAMI',about_title:'Dicipta dengan Penuh Semangat',gallery_label:'◆ PORTFOLIO',gallery_title:'Karya Agung Kami',order_label:'◆ TEMPAH KARYA SENI ANDA',order_title:'Pesan Lakaran',order_btn:'HANTAR PESANAN MELALUI WHATSAPP',game_label:'◆ MINI PERMAINAN ART NINJA',game_title:'Potong bekalan seni!',footer_copy:'© 2025 ArtVerse. Dibuat dengan ♥ | Hak cipta terpelihara.'},
fil:{code:'fil',label:'FIL',dir:'ltr',loader_sub:'KUNG SAAN NAKAKATUGON ANG SINING SA SANSINUKOB',nav_home:'Tahanan',nav_about:'Tungkol sa Amin',nav_gallery:'Galeria',nav_order:'Umorder',nav_game:'Mini Laro',hero_eyebrow:'✦ PREMIUM SKETCH ART STUDIO ✦',hero_sub:'Kung saan ang iyong mga kwento ay nagiging walang hanggang sketches',hero_cta:'I-ORDER ANG IYONG SKETCH',about_label:'◆ ANG AMING KWENTO',about_title:'Ginawa nang May Pagmamahal',gallery_label:'◆ PORTFOLIO',gallery_title:'Aming mga Masterpiece',order_label:'◆ I-COMMISSION ANG IYONG SINING',order_title:'Mag-order ng Sketch',order_btn:'MAGPADALA NG ORDER SA WHATSAPP',game_label:'◆ ART NINJA MINI LARO',game_title:'Hiwain ang mga kagamitan sa sining!',footer_copy:'© 2025 ArtVerse. Ginawa nang may ♥ | Lahat ng karapatan nakalaan.'},
my:{code:'my',label:'MY',dir:'ltr',loader_sub:'အနုပညာနှင့် စကြာဝဠာတွေ့ဆုံရာ',nav_home:'မူလစာမျက်နှာ',nav_about:'ကျွန်ုပ်တို့အကြောင်း',nav_gallery:'ပြခန်း',nav_order:'မှာယူပါ',nav_game:'Mini ဂိမ်း',hero_eyebrow:'✦ Premium Sketch Art Studio ✦',hero_sub:'သင်၏ ဇာတ်လမ်းများ ထာဝရ ပုံဆွဲချက်များ ဖြစ်လာသောနေရာ',hero_cta:'သင်၏ Sketch မှာယူပါ',about_label:'◆ ကျွန်ုပ်တို့၏ ဇာတ်လမ်း',about_title:'ဝါသနာဖြင့် ဖန်တီးသည်',gallery_label:'◆ Portfolio',gallery_title:'ကျွန်ုပ်တို့၏ မဟာကျမ်း',order_label:'◆ သင်၏ အနုပညာမှာပါ',order_title:'Sketch မှာယူပါ',order_btn:'WhatsApp မှတစ်ဆင့် မှာယူမှု ပေးပို့ပါ',game_label:'◆ Art Ninja Mini ဂိမ်း',game_title:'အနုပညာ ပစ္စည်းများ ဖြတ်တောက်ပါ!',footer_copy:'© 2025 ArtVerse. ♥ ဖြင့် ဖန်တီးသည် | မူပိုင်ခွင့်များ ကာကွယ်ထားသည်။'},
km:{code:'km',label:'KM',dir:'ltr',loader_sub:'កន្លែងដែលសិល្បៈជួបនឹងចក្រវាឡ',nav_home:'ទំព័រដើម',nav_about:'អំពីយើង',nav_gallery:'វិចិត្រសាល',nav_order:'បញ្ជាទិញ',nav_game:'Mini ហ្គេម',hero_eyebrow:'✦ ស្ទូឌីយោ​សិល្បៈ​ប្រណីត ✦',hero_sub:'កន្លែងដែលរឿងរ៉ាវរបស់អ្នក​ក្លាយ​ជា​រូបគំនូរ​អស់កល',hero_cta:'បញ្ជាទិញ​គំនូររបស់អ្នក',about_label:'◆ រឿងរ៉ាវ​របស់​យើង',about_title:'បង្កើត​ដោយ​សេចក្ដី​ស្រឡាញ់',gallery_label:'◆ ព័ត៌មានបង្ហាញ',gallery_title:'ស្នាដៃ​ឆ្នើម​របស់​យើង',order_label:'◆ កម្មង់​សិល្បៈ​របស់​អ្នក',order_title:'កម្មង់​គំនូរ',order_btn:'ផ្ញើការកម្មង់​តាម WhatsApp',game_label:'◆ Art Ninja Mini ហ្គេម',game_title:'កាត់​វត្ថុ​ប្រដាប់​សិល្បៈ!',footer_copy:'© 2025 ArtVerse. បង្កើត​ដោយ ♥ | រក្សា​រ​សិទ្ធ​ទាំងអស់។'},
ar:{code:'ar',label:'AR',dir:'rtl',loader_sub:'حيث يلتقي الفن بالكون',nav_home:'الرئيسية',nav_about:'عنا',nav_gallery:'المعرض',nav_order:'اطلب',nav_game:'لعبة صغيرة',hero_eyebrow:'✦ استوديو فن الرسم المميز ✦',hero_sub:'حيث تصبح قصصك لوحات خالدة',hero_cta:'اطلب رسمتك الآن',about_label:'◆ قصتنا',about_title:'صُنع بشغف',gallery_label:'◆ معرض الأعمال',gallery_title:'تحفنا الفنية',order_label:'◆ اطلب فنك',order_title:'اطلب رسمة',order_btn:'أرسل الطلب عبر واتساب',game_label:'◆ لعبة آرت نينجا',game_title:'اقطع أدوات الفن!',footer_copy:'© 2025 ArtVerse. صُنع بـ ♥ | جميع الحقوق محفوظة.'},
fa:{code:'fa',label:'FA',dir:'rtl',loader_sub:'جایی که هنر با کائنات ملاقات می‌کند',nav_home:'خانه',nav_about:'درباره ما',nav_gallery:'گالری',nav_order:'سفارش',nav_game:'بازی کوچک',hero_eyebrow:'✦ استودیوی حرفه‌ای طراحی ✦',hero_sub:'جایی که داستان‌های شما به طرح‌های جاودان تبدیل می‌شوند',hero_cta:'طرح خود را سفارش دهید',about_label:'◆ داستان ما',about_title:'ساخته شده با عشق',gallery_label:'◆ نمونه کارها',gallery_title:'شاهکارهای ما',order_label:'◆ هنر خود را سفارش دهید',order_title:'سفارش طرح',order_btn:'ارسال سفارش از طریق واتساپ',game_label:'◆ بازی آرت نینجا',game_title:'لوازم هنری را برش بزن!',footer_copy:'© 2025 ArtVerse. ساخته شده با ♥ | تمام حقوق محفوظ است.'},
tr:{code:'tr',label:'TR',dir:'ltr',loader_sub:'SANATIN EVRENLE BULUŞTUĞU YER',nav_home:'Ana Sayfa',nav_about:'Hakkımızda',nav_gallery:'Galeri',nav_order:'Sipariş',nav_game:'Mini Oyun',hero_eyebrow:'✦ PREMİUM TASLAK SANAT STÜDYOSU ✦',hero_sub:'Hikayelerinizin zamansız eskizlere dönüştüğü yer',hero_cta:'ESKİZİNİZİ SİPARİŞ EDİN',about_label:'◆ HİKAYEMİZ',about_title:'Tutku ile Yaratıldı',gallery_label:'◆ PORTFOLYO',gallery_title:'Başyapıtlarımız',order_label:'◆ SANATINIZI SİPARİŞ EDİN',order_title:'Eskiz Siparişi',order_btn:'WHATSAPP İLE SİPARİŞ GÖNDER',game_label:'◆ ART NINJA MINI OYUN',game_title:'Sanat malzemelerini kes!',footer_copy:'© 2025 ArtVerse. ♥ ile yapıldı | Tüm hakları saklıdır.'},
he:{code:'he',label:'HE',dir:'rtl',loader_sub:'איפה האמנות נפגשת עם היקום',nav_home:'דף הבית',nav_about:'אודותינו',nav_gallery:'גלריה',nav_order:'הזמן',nav_game:'משחק מיני',hero_eyebrow:'✦ סטודיו אמנות פרמיום ✦',hero_sub:'איפה הסיפורים שלך הופכים לסקיצות נצחיות',hero_cta:'הזמן את הסקיצה שלך',about_label:'◆ הסיפור שלנו',about_title:'נוצר עם תשוקה',gallery_label:'◆ תיק עבודות',gallery_title:'יצירות המופת שלנו',order_label:'◆ הזמן את האמנות שלך',order_title:'הזמן סקיצה',order_btn:'שלח הזמנה דרך וואטסאפ',game_label:'◆ משחק מיני ART NINJA',game_title:'חתוך את חומרי האמנות!',footer_copy:'© 2025 ArtVerse. נוצר עם ♥ | כל הזכויות שמורות.'},
kk:{code:'kk',label:'KK',dir:'ltr',loader_sub:'ӨНЕР ҒАЛАММЕН КЕЗДЕСЕТІН ЖЕР',nav_home:'Басты бет',nav_about:'Біз туралы',nav_gallery:'Галерея',nav_order:'Тапсырыс',nav_game:'Мини ойын',hero_eyebrow:'✦ PREMIUM ЭСКИЗ ӨНЕР СТУДИЯСЫ ✦',hero_sub:'Сіздің оқиғаларыңыз мәңгілік эскизге айналатын жер',hero_cta:'ЭСКИЗІҢІЗДІ ТАПСЫРЫС БЕРІҢІЗ',about_label:'◆ БІЗДІҢ ТАРИХ',about_title:'Құмарлықпен жасалған',gallery_label:'◆ ПОРТФОЛИО',gallery_title:'Біздің шедеврлер',order_label:'◆ ӨНЕРІҢІЗДІ ТАПСЫРЫС БЕРІҢІЗ',order_title:'Эскиз тапсырыс беру',order_btn:'WHATSAPP АРҚЫЛЫ ТАПСЫРЫС ЖІБЕРУ',game_label:'◆ ART NINJA МИНИ ОЙЫН',game_title:'Өнер материалдарын кесіңіз!',footer_copy:'© 2025 ArtVerse. ♥ мен жасалған | Барлық құқықтар қорғалған.'},
uz:{code:'uz',label:'UZ',dir:'ltr',loader_sub:'SANʼAT KOINOT BILAN UCHRASHGAN JOY',nav_home:'Bosh sahifa',nav_about:'Biz haqimizda',nav_gallery:'Galereya',nav_order:'Buyurtma',nav_game:'Mini Oʻyin',hero_eyebrow:"✦ PREMIUM ESKIZ SAN'AT STUDIYASI ✦",hero_sub:"Hikoyalaringiz abadiy eskizlarga aylanadigan joy",hero_cta:'ESKIZINGIZNI BUYURTMA QILING',about_label:'◆ BIZNING HIKOYA',about_title:'Ishtiyoq bilan yaratilgan',gallery_label:'◆ PORTFOLIO',gallery_title:'Bizning Asarlarmiz',order_label:"◆ SAN'ATNI BUYURTMA QILING",order_title:'Eskiz Buyurtma',order_btn:"BUYURTMANI WHATSAPP ORQALI YUBORING",game_label:'◆ ART NINJA MINI OYIN',game_title:"San'at materiallarini kesiing!",footer_copy:'© 2025 ArtVerse. ♥ bilan yaratilgan | Barcha huquqlar himoyalangan.'},
az:{code:'az',label:'AZ',dir:'ltr',loader_sub:'İNCƏSƏNƏTİN KAİNATLA GÖRÜŞDÜYÜ YER',nav_home:'Ana Səhifə',nav_about:'Haqqımızda',nav_gallery:'Qalereya',nav_order:'Sifariş',nav_game:'Mini Oyun',hero_eyebrow:'✦ PREMİUM ESKIZ İNCƏSƏNƏT STUDİYASI ✦',hero_sub:'Hekayələrinizin əbədi eskizlərə çevrildiyi yer',hero_cta:'ESKİZİNİZİ SİFARİŞ EDİN',about_label:'◆ BİZİM HEKAYƏMİZ',about_title:'Ehtirasla Yaradılmış',gallery_label:'◆ PORTFOLIO',gallery_title:'Şedevrlərimiz',order_label:'◆ SİFARİŞ VERİN',order_title:'Eskiz Sifariş Et',order_btn:'WHATSAPP VASİTƏSİLƏ SİFARİŞ GÖNDƏR',game_label:'◆ ART NINJA MINI OYUN',game_title:'İncəsənət materiallarını kəs!',footer_copy:'© 2025 ArtVerse. ♥ ilə hazırlanmışdır | Bütün hüquqlar qorunur.'},
sw:{code:'sw',label:'SW',dir:'ltr',loader_sub:'MAHALI AMBAPO SANAA INAKUTANA NA ULIMWENGU',nav_home:'Nyumbani',nav_about:'Kuhusu Sisi',nav_gallery:'Jumba la Sanaa',nav_order:'Agiza',nav_game:'Mini Mchezo',hero_eyebrow:'✦ STUDIO YA SANAA YA MCHORO ✦',hero_sub:'Mahali ambapo hadithi zako zinakuwa michoro ya milele',hero_cta:'AGIZA MCHORO WAKO',about_label:'◆ HADITHI YETU',about_title:'Iliyoundwa kwa Shauku',gallery_label:'◆ KAZI ZETU',gallery_title:'Kazi Zetu Bora',order_label:'◆ AGIZA SANAA YAKO',order_title:'Agiza Mchoro',order_btn:'TUMA AGIZO KUPITIA WHATSAPP',game_label:'◆ MCHEZO MDOGO WA ART NINJA',game_title:'Kata vifaa vya sanaa!',footer_copy:'© 2025 ArtVerse. Imetengenezwa na ♥ | Haki zote zimehifadhiwa.'},
am:{code:'am',label:'AM',dir:'ltr',loader_sub:'ጥበብ ከዩኒቨርስ ጋር የሚገናኝበት ቦታ',nav_home:'ዋናው ገጽ',nav_about:'ስለ እኛ',nav_gallery:'ጋለሪ',nav_order:'ትዕዛዝ',nav_game:'ሚኒ ጨዋታ',hero_eyebrow:'✦ ፕሪሚየም ስኬች አርት ስቱዲዮ ✦',hero_sub:'ታሪኮችዎ ዘላለማዊ ስኬቾች የሚሆኑበት ቦታ',hero_cta:'ስኬችዎን ያዝዙ',about_label:'◆ የእኛ ታሪክ',about_title:'በፍቅር የተሰራ',gallery_label:'◆ ፖርትፎሊዮ',gallery_title:'ምርጥ ስራዎቻችን',order_label:'◆ ጥበብዎን ያዝዙ',order_title:'ስኬች ያዝዙ',order_btn:'በ WhatsApp ትዕዛዝ ይላኩ',game_label:'◆ አርት ኒንጃ ሚኒ ጨዋታ',game_title:'የጥበብ ቁሳቁሶችን ቁረጡ!',footer_copy:'© 2025 ArtVerse. በ ♥ ተሰራ | ሁሉም መብቶች የተጠበቁ ናቸው።'},
yo:{code:'yo',label:'YO',dir:'ltr',loader_sub:'IBI TI ỌNÀ ṢE PADE AGBAYE',nav_home:'Ile',nav_about:'Nipa Wa',nav_gallery:'Ifihan Iṣẹ',nav_order:'Bẹwẹ',nav_game:'Mini Ere',hero_eyebrow:'✦ ILÉE ÌMỌ̀ ÌTÀNSÍ AṢÁÁJÚ ✦',hero_sub:'Nibiti awọn itan rẹ di aworan ayeraye',hero_cta:'BẸWẸ ÌTÀNSÍ RẸ',about_label:'◆ ÌTÀN WA',about_title:'Ti a ṣe pẹlu Ifẹ',gallery_label:'◆ PORTFOLIO',gallery_title:'Awọn Iṣẹ Iyanu Wa',order_label:'◆ BẸWẸ ỌNÀ RẸ',order_title:'Bẹwẹ Ìtànsí',order_btn:'FI IBERE RAN NI WHATSAPP',game_label:'◆ ART NINJA MINI ERE',game_title:'Ge awọn ohun elo iṣẹ ọna!',footer_copy:'© 2025 ArtVerse. Ti a ṣe pẹlu ♥ | Gbogbo ẹtọ wa ni aabo.'},
ig:{code:'ig',label:'IG',dir:'ltr',loader_sub:'ÉBÈÈ NKÀ NA-EZUTE ỤWÁ',nav_home:'Ụlọ',nav_about:'Maka Anyị',nav_gallery:'Nzọụkwụ Ọrụ',nav_order:'N\'ịtụ ọrụ',nav_game:'Mini Egwuregwu',hero_eyebrow:'✦ ỤLỌ ỌRỤ NKÀ IHE ESERESE ✦',hero_sub:'Ebe akụkọ gị na-aghọ ọ rụ ihe eserese ebighi ebi',hero_cta:'TỤỌ IHE ESERESE GỊ',about_label:'◆ AKỤKỌ ANYỊ',about_title:'Emere ya n\'ịhụnanya',gallery_label:'◆ PORTFOLIO',gallery_title:'Ọrụ Anyị Kachasị Mma',order_label:'◆ TỤỌ NKÀ GỊ',order_title:'Tụọ Ihe Eserese',order_btn:'ZIPU ỌRỤ SITE NA WHATSAPP',game_label:'◆ ART NINJA MINI EGWUREGWU',game_title:'Gbaa ihe ndị a na-eji eme nkà!',footer_copy:'© 2025 ArtVerse. Emere ya n\'♥ | Ikike niile echekwara.'},
ha:{code:'ha',label:'HA',dir:'ltr',loader_sub:'INA FASAHAR KE TARON SARARIN SAMA',nav_home:'Gida',nav_about:'Game da Mu',nav_gallery:'Gidan Zane',nav_order:'Odar',nav_game:'Mini Wasa',hero_eyebrow:'✦ STUDIO NA ZANE PREMIUM ✦',hero_sub:'Inda labaranka ke zama zane na har abada',hero_cta:'YANA ZANEKA',about_label:'◆ LABARIN NAMU',about_title:'An Ƙirƙira da Sha\'awa',gallery_label:'◆ PORTFOLIO',gallery_title:'Manyan Ayyukanmu',order_label:'◆ YANA FASAHARKU',order_title:'Yana Zane',order_btn:'AIKA ODAR TA WHATSAPP',game_label:'◆ ART NINJA MINI WASA',game_title:'Yanke kayan zane!',footer_copy:'© 2025 ArtVerse. An yi shi da ♥ | Duk hakkoki an kiyaye su.'},
zu:{code:'zu',label:'ZU',dir:'ltr',loader_sub:'LAPHO UBUCIKO HIHLANGANA NOMHLABA',nav_home:'Ikhaya',nav_about:'Mayelana Nathi',nav_gallery:'Igalari',nav_order:'Oda',nav_game:'Umdlalo Omncane',hero_eyebrow:'✦ ISITUDIYO SOBUCIKO BESIKESHI ✦',hero_sub:'Lapho izindaba zakho ziba amaskeshi aphakade',hero_cta:'ODA ISIKESHI SAKHO',about_label:'◆ INDABA YETHU',about_title:'Kwenziwa Ngentshiseko',gallery_label:'◆ PORTFOLIO',gallery_title:'Imisebenzi Yethu Emihle',order_label:'◆ ODA UBUCIKO BAKHO',order_title:'Oda Isikeshi',order_btn:'THUMELA UKULAWULA NGA-WHATSAPP',game_label:'◆ ART NINJA UMDLALO OMNCANE',game_title:'Sika izinsiza zobuciko!',footer_copy:'© 2025 ArtVerse. Kwenziwa nge ♥ | Wonke amalungelo agcinwe.'},
af:{code:'af',label:'AF',dir:'ltr',loader_sub:'WAAR KUNS DIE HEELAL ONTMOET',nav_home:'Tuis',nav_about:'Oor Ons',nav_gallery:'Galery',nav_order:'Bestel',nav_game:'Mini Spel',hero_eyebrow:'✦ PREMIUM SKETS KUNSSTUDIO ✦',hero_sub:'Waar jou verhale tydelose sketse word',hero_cta:'BESTEL JOU SKETS',about_label:'◆ ONS STORIE',about_title:'Gemaak met Passie',gallery_label:'◆ PORTFOLIO',gallery_title:'Ons Meesterwerke',order_label:'◆ BESTEL JOU KUNS',order_title:'Bestel Skets',order_btn:'STUUR BESTELLING DEUR WHATSAPP',game_label:'◆ ART NINJA MINI SPEL',game_title:'Sny die kunsbenodigdhede!',footer_copy:'© 2025 ArtVerse. Gemaak met ♥ | Alle regte voorbehou.'},
so:{code:'so',label:'SO',dir:'ltr',loader_sub:'HALKA FARSHAXANKA KULA KULANTA CAALAMKA',nav_home:'Hoyga',nav_about:'Nagu Saabsan',nav_gallery:'Gaalari',nav_order:'Dalbo',nav_game:'Ciyaartoy Yar',hero_eyebrow:'✦ ISTUUDIYAHA FARSHAXANKA PREMIUM ✦',hero_sub:'Halka sheekadaadu noqoto sawir joogto ah',hero_cta:'DALBO SAWIRKAGA',about_label:'◆ SHEEKADEENA',about_title:'Ku Samaysmay Jacayl',gallery_label:'◆ PORTFOLIO',gallery_title:'Shaqadeena Ugu Fiican',order_label:'◆ DALBO FARSHAXANKAGA',order_title:'Dalbo Sawir',order_btn:'SOO DIR DALBASHADA WHATSAPP',game_label:'◆ ART NINJA MINI CIYAARTOY',game_title:'Xir agabka farshaxanka!',footer_copy:'© 2025 ArtVerse. Lagu sameeyey ♥ | Dhammaan xuquuqda way xafidan tahay.'},
qu:{code:'qu',label:'QU',dir:'ltr',loader_sub:"MAYPIN RIMAY PACHAMAMAWAN TUPAN",nav_home:'Qallariy',nav_about:'Ñoqanchismanta',nav_gallery:'Willakuy',nav_order:'Mañakuy',nav_game:'Pukllay',hero_eyebrow:'✦ PREMIUM DIBUJANA RIMAYPA WASINKUNA ✦',hero_sub:'Maypin willakuyniyki wiñay siq\'ichikuna tukun',hero_cta:'DIBUJATA MAÑAKUY',about_label:'◆ ÑOQANCHISPA WILLAKUYNIN',about_title:'Munakuywan Ruwasqa',gallery_label:'◆ PORTFOLIO',gallery_title:'Ancha Sumaq Ruwayniyku',order_label:'◆ RIMAYNIYKITA MAÑAKUY',order_title:'Dibujo Mañakuy',order_btn:'WHATSAPP TINKIYPI MAÑAKUY APACHIY',game_label:'◆ ART NINJA PUKLLAY',game_title:'Rimay kayninta ruturipuy!',footer_copy:'© 2025 ArtVerse. ♥ wan Ruwasqa | Llapan derechokunatan waqaychasqa.'},
ht:{code:'ht',label:'HT',dir:'ltr',loader_sub:'KÒT ZÈV RENKONT LINIVÈ',nav_home:'Akèy',nav_about:'Sou Nou',nav_gallery:'Galeri',nav_order:'Komande',nav_game:'Mini Jwèt',hero_eyebrow:'✦ ESTIDYO ZÈV ART PREMIUM ✦',hero_sub:'Kote istwa ou yo vin esquis etènèl',hero_cta:'KOMANDE ESKIS OU',about_label:'◆ ISTWA NOU',about_title:'Fèt ak Pasyon',gallery_label:'◆ PÒTFOLYO',gallery_title:'Chèf-dèv Nou Yo',order_label:'◆ KOMANDE ZÈV OU',order_title:'Komande Eskis',order_btn:'VOYE KÒMAND VIA WHATSAPP',game_label:'◆ ART NINJA MINI JWÈT',game_title:'Koupe materyèl atistik yo!',footer_copy:'© 2025 ArtVerse. Fèt ak ♥ | Tout dwa rezève.'}
};})();

var currentLang = 'en';

function setLang(code) {
  var L = LANGS[code];
  if (!L) return;
  currentLang = code;
  document.getElementById('langBtnLabel').textContent = L.label;
  document.documentElement.setAttribute('lang', code.replace('_','-'));
  document.documentElement.setAttribute('dir', L.dir);
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (L[key] !== undefined) el.textContent = L[key];
    else if (LANGS.en[key] !== undefined) el.textContent = LANGS.en[key];
  });
  document.querySelectorAll('.lang-opt').forEach(function(o) { o.classList.remove('active'); });
  var active = document.getElementById('lo-' + code);
  if (active) active.classList.add('active');
  document.getElementById('langDropdown').classList.remove('open');
  try { localStorage.setItem('artverse_lang', code); } catch(e) {}
}

function toggleLangMenu() {
  var dd = document.getElementById('langDropdown');
  dd.classList.toggle('open');
  if (dd.classList.contains('open')) {
    setTimeout(function(){ var s=document.getElementById('langSearch'); if(s)s.focus(); }, 50);
  }
}

function filterLangs(q) {
  q = q.toLowerCase().trim();
  document.querySelectorAll('.lang-opt').forEach(function(opt) {
    var name = opt.querySelector('.lang-name') ? opt.querySelector('.lang-name').textContent.toLowerCase() : '';
    var native = opt.querySelector('.lang-native') ? opt.querySelector('.lang-native').textContent.toLowerCase() : '';
    opt.style.display = (!q || name.includes(q) || native.includes(q)) ? '' : 'none';
  });
  document.querySelectorAll('.lang-group-label').forEach(function(g) {
    var sib = g.nextElementSibling;
    var any = false;
    while(sib && !sib.classList.contains('lang-group-label')){
      if(sib.style.display !== 'none') any = true;
      sib = sib.nextElementSibling;
    }
    g.style.display = any ? '' : 'none';
  });
}

document.addEventListener('click', function(e) {
  var wrap = document.querySelector('.lang-wrap');
  if (wrap && !wrap.contains(e.target)) {
    document.getElementById('langDropdown').classList.remove('open');
  }
});

(function() {
  var saved;
  try { saved = localStorage.getItem('artverse_lang'); } catch(e) {}
  if (saved && LANGS[saved]) setLang(saved);
})();
/* ====== END MULTILINGUAL ====== */