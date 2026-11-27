// Menú móvil
(function(){
  var b=document.querySelector('.nav-toggle'),m=document.getElementById('menu');
  if(!b||!m)return;
  b.addEventListener('click',function(){
    var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);
    b.textContent=o?'Cerrar':'Menú';
  });
})();

// Video de presentación: se carga solo al hacer clic (más rápido y privado)
(function(){
  var p=document.querySelector('.video-poster');
  if(!p)return;
  p.addEventListener('click',function(){
    var url=p.getAttribute('data-video');
    if(!url){alert('Aún no se ha configurado el video. Edita data-video en index.html.');return;}
    var f=document.createElement('iframe');
    f.src=url+(url.indexOf('?')>-1?'&':'?')+'autoplay=1';
    f.title='Video de presentación';
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen=true;
    p.parentNode.replaceChild(f,p);
  });
})();

// Filtros de Recursos
(function(){
  var chips=document.querySelectorAll('.ls-chip[data-filter]');
  if(!chips.length)return;
  chips.forEach(function(c){
    c.addEventListener('click',function(){
      var f=c.getAttribute('data-filter');
      chips.forEach(function(x){var on=x===c;x.classList.toggle('is-activo',on);x.setAttribute('aria-pressed',on)});
      document.querySelectorAll('.res-sec').forEach(function(s){
        s.hidden=!(f==='todo'||s.getAttribute('data-type')===f);
      });
    });
  });
  var h=location.hash.replace('#','');
  var t=document.querySelector('.ls-chip[data-filter="'+h+'"]');
  if(t)t.click();
})();

// Formulario de contacto (abre el correo del visitante)
(function(){
  var f=document.getElementById('form-contacto');
  if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f);
    var s=encodeURIComponent('Contacto web: '+d.get('asunto'));
    var b=encodeURIComponent('Nombre: '+d.get('nombre')+'\nCorreo: '+d.get('correo')+'\n\n'+d.get('mensaje'));
    location.href='mailto:'+f.getAttribute('data-to')+'?subject='+s+'&body='+b;
    document.querySelector('.form-ok').style.display='block';
  });
})();

// Carrusel héroe (fundido cruzado, autoplay cada 6 s, pausa al interactuar)
(function(){
  var root=document.querySelector('.lsl');if(!root)return;
  var slides=root.querySelectorAll('.lsl-slide'),dots=root.querySelectorAll('.lsl-dots button'),i=0,timer=null;
  function go(n){
    i=(n+slides.length)%slides.length;
    slides.forEach(function(s,k){
      var on=k===i;s.classList.toggle('is-on',on);s.setAttribute('aria-hidden',on?'false':'true');
      var a=s.querySelector('a');if(a)a.tabIndex=on?0:-1;
    });
    dots.forEach(function(d,k){d.classList.toggle('on',k===i)});
  }
  function play(){stop();if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;timer=setInterval(function(){go(i+1)},6000)}
  function stop(){if(timer){clearInterval(timer);timer=null}}
  root.querySelector('.lsl-arrow.l').addEventListener('click',function(){go(i-1);play()});
  root.querySelector('.lsl-arrow.r').addEventListener('click',function(){go(i+1);play()});
  dots.forEach(function(d,k){d.addEventListener('click',function(){go(k);play()})});
  root.addEventListener('mouseenter',stop);root.addEventListener('mouseleave',play);
  root.addEventListener('focusin',stop);root.addEventListener('focusout',play);
  play();
})();

// Pestañas accesibles (círculos de pilares e identidad)
(function(){
  function tabs(listSel,tabSel,paneSel,onCls){
    var list=document.querySelector(listSel);if(!list)return;
    var t=list.querySelectorAll(tabSel);
    function sel(k,focus){
      t.forEach(function(b,x){
        var on=x===k;b.classList.toggle(onCls,on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
        var p=document.getElementById(b.getAttribute('aria-controls'));if(p){p.hidden=!on;p.classList.toggle('on',on)}
      });
      if(focus)t[k].focus();
    }
    t.forEach(function(b,k){
      b.addEventListener('click',function(){sel(k)});
      b.addEventListener('keydown',function(e){
        if(e.key==='ArrowRight'){e.preventDefault();sel((k+1)%t.length,true)}
        else if(e.key==='ArrowLeft'){e.preventDefault();sel((k-1+t.length)%t.length,true)}
      });
    });
  }
  tabs('.hdots','.hdot',null,'on');
  tabs('.idtabs','.ls-tab',null,'is-actual');
})();
