(function(){
  var root=document.documentElement;
  root.classList.add('js');
  document.getElementById('an').textContent=new Date().getFullYear();

  var nav=document.querySelector('nav');
  var menuButton=document.getElementById('menu-toggle');
  function closeMenu(){
    nav.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','Ouvrir le menu');
  }
  menuButton.addEventListener('click',function(){
    var open=menuButton.getAttribute('aria-expanded')!=='true';
    nav.classList.toggle('menu-open',open);
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
  });
  nav.querySelectorAll('.links a').forEach(function(link){link.addEventListener('click',closeMenu)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
  document.addEventListener('click',function(e){if(!nav.contains(e.target))closeMenu()});
  window.addEventListener('resize',function(){if(window.innerWidth>800)closeMenu()});

  var tb=document.getElementById('theme');
  function icon(){tb.innerHTML=root.getAttribute('data-theme')==='light'?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>'}
  try{var t=localStorage.getItem('theme');if(t)root.setAttribute('data-theme',t)}catch(e){}
  icon();
  tb.addEventListener('click',function(){
    var n=root.getAttribute('data-theme')==='light'?'dark':'light';
    root.setAttribute('data-theme',n);
    icon();
    try{localStorage.setItem('theme',n)}catch(e){}
  });

  var words=['Étudiant en systèmes informatiques et logiciels','Créateur d’applications web','Développeur web en apprentissage'];
  var el=document.getElementById('type'),i=0,j=0,deleting=false;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
    el.textContent=words[0];
  }else{
    (function type(){
      var current=words[i];
      el.textContent=current.slice(0,j);
      if(!deleting&&j<current.length){j++;setTimeout(type,70)}
      else if(!deleting){deleting=true;setTimeout(type,1600)}
      else if(j>0){j--;setTimeout(type,35)}
      else{deleting=false;i=(i+1)%words.length;setTimeout(type,300)}
    })();
  }

  var items=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var observer=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){entry.target.classList.add('on');observer.unobserve(entry.target)}
      });
    },{threshold:.12});
    items.forEach(function(item){observer.observe(item)});
  }else{
    items.forEach(function(item){item.classList.add('on')});
  }
})();
