(function(){
  var raw=(location.hash||'').replace('#','');
  var m=/^curso-(\d+)$/.exec(raw);
  var id=m?parseInt(m[1],10):1;
  var C=window.CURSOS.filter(function(c){return c.id===id})[0]||window.CURSOS[0];
  var $=function(s){return document.querySelector(s)};
  var esc=function(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML};

  document.title='LeaderSource | '+C.titulo;
  $('#c-num').textContent='Microcurso '+String(C.id).padStart(2,'0')+' de 10';
  $('#c-titulo').textContent=C.titulo;
  $('#c-intro').textContent=C.intro;
  document.documentElement.style.setProperty('--curso',C.color);

  /* ---------- Carrusel ---------- */
  var i=0,L=C.lecciones;
  var stage=$('#stage'),dots=$('#dots'),info=$('#info');
  dots.innerHTML=L.map(function(l,k){
    return '<button class="dot" data-k="'+k+'" aria-label="Video '+(k+1)+': '+esc(l.t)+'"><span>'+(k+1)+'</span></button>';
  }).join('');

  function poster(l,k){
    return '<button class="video-poster" aria-label="Reproducir video '+(k+1)+': '+esc(l.t)+'">'+
      '<svg class="bg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="360" fill="#222"/>'+
      '<circle cx="'+(90+k*120)+'" cy="310" r="120" fill="#32356a"/><circle cx="'+(530-k*60)+'" cy="40" r="110" fill="#5798ff" opacity=".85"/><circle cx="'+(300+k*40)+'" cy="350" r="60" fill="#84cdb4"/></svg>'+
      '<span class="play"></span><span class="t">Video '+(k+1)+' · '+esc(l.t)+'</span></button>';
  }
  function show(n){
    i=(n+L.length)%L.length;var l=L[i];
    stage.innerHTML=poster(l,i);
    stage.querySelector('.video-poster').addEventListener('click',function(){
      if(!l.v){
        stage.querySelector('.video-poster').insertAdjacentHTML('beforeend','<span class="pend" role="status">Este video aún no está configurado.</span>');return;
      }
      stage.innerHTML='<iframe src="'+l.v+(l.v.indexOf('?')>-1?'&':'?')+'autoplay=1" title="'+esc(l.t)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    });
    Array.prototype.forEach.call(dots.children,function(d,k){
      d.classList.toggle('on',k===i);d.setAttribute('aria-current',k===i?'true':'false');
    });
    info.innerHTML='<div class="info-top"><span class="ls-tag">Video '+(i+1)+' de '+L.length+'</span><span class="dur">Duración: '+esc(l.min)+' min</span></div>'+
      '<h2>'+esc(l.t)+'</h2><p>'+esc(l.d)+'</p><h3>Ideas clave</h3><ul class="check">'+l.p.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
    $('#counter').textContent=(i+1)+' / '+L.length;
  }
  $('#prev').addEventListener('click',function(){show(i-1)});
  $('#next').addEventListener('click',function(){show(i+1)});
  dots.addEventListener('click',function(e){var b=e.target.closest('.dot');if(b)show(parseInt(b.dataset.k,10))});
  $('#carrusel').addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){show(i-1)}else if(e.key==='ArrowRight'){show(i+1)}
  });
  show(0);

  /* ---------- Quiz ---------- */
  var Q=C.quiz,q=0,score=0,answered=false;
  var box=$('#quiz-box');
  function prog(){
    return '<div class="qprog" aria-hidden="true">'+Q.map(function(_,k){return '<i class="'+(k<q?'done':k===q?'cur':'')+'"></i>'}).join('')+'</div>';
  }
  function render(){
    answered=false;var it=Q[q];
    box.innerHTML=prog()+'<p class="qnum">Pregunta '+(q+1)+' de '+Q.length+'</p><h3 id="qt" class="qt">'+esc(it[0])+'</h3>'+
      '<div class="opts" role="group" aria-labelledby="qt">'+it[1].map(function(o,k){
        return '<button class="opt" data-k="'+k+'"><span class="ltr">'+'ABC'[k]+'</span><span>'+esc(o)+'</span></button>';}).join('')+'</div>'+
      '<div id="fb" class="fb" role="status" aria-live="polite"></div>'+
      '<div class="qnav"><button id="qnext" class="ls-btn" hidden>'+(q===Q.length-1?'Ver mi resultado':'Siguiente pregunta')+'</button></div>';
    box.querySelector('.opts').addEventListener('click',function(e){
      var b=e.target.closest('.opt');if(!b||answered)return;answered=true;
      var k=parseInt(b.dataset.k,10),ok=k===it[2];if(ok)score++;
      Array.prototype.forEach.call(box.querySelectorAll('.opt'),function(o,x){
        o.disabled=true;if(x===it[2])o.classList.add('ok');
      });
      if(!ok)b.classList.add('bad');
      $('#fb').className='fb '+(ok?'ok':'bad');
      $('#fb').innerHTML='<strong>'+(ok?'✓ ¡Correcto!':'✗ Casi.')+'</strong> '+esc(it[3]);
      var n=$('#qnext');n.hidden=false;n.focus();
      n.addEventListener('click',function(){q++;q<Q.length?render():end()});
    });
  }
  function end(){
    var msg=score===Q.length?'¡Excelente! Dominas el contenido.':score>=3?'¡Muy bien! Repasa los videos para afianzar lo que falló.':'Buen comienzo. Vuelve a ver los videos y prueba otra vez.';
    box.innerHTML='<div class="result"><div class="score">'+score+'<small>/'+Q.length+'</small></div><h3>Tu resultado</h3><p>'+msg+'</p>'+
      '<div class="qnav"><button id="retry" class="ls-btn">Intentar de nuevo</button><a class="ls-btn ls-btn--contorno" href="#carrusel">Volver a los videos</a></div></div>';
    $('#retry').addEventListener('click',function(){q=0;score=0;render();});
  }
  render();

  /* ---------- Navegación entre cursos ---------- */
  var p=C.id>1?C.id-1:null,n=C.id<10?C.id+1:null;
  var T=function(x){return window.CURSOS[x-1].titulo};
  $('#pager').innerHTML=(p?'<a class="pg" href="curso.html#curso-'+p+'" onclick="setTimeout(function(){location.reload()},0)"><small>← Anterior</small><b>'+esc(T(p))+'</b></a>':'<span></span>')+
    (n?'<a class="pg r" href="curso.html#curso-'+n+'" onclick="setTimeout(function(){location.reload()},0)"><small>Siguiente →</small><b>'+esc(T(n))+'</b></a>':'<span></span>');
})();
