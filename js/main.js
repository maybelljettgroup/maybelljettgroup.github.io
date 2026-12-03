(function(){
  var d=document;
  d.documentElement.classList.add('js');
  d.getElementById('yr').textContent=new Date().getFullYear();
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  var intro=d.getElementById('intro'),seen=false;
  try{seen=sessionStorage.getItem('mj-intro')}catch(e){}
  if(seen||reduce){intro.style.display='none'}
  else{setTimeout(function(){intro.classList.add('done');try{sessionStorage.setItem('mj-intro','1')}catch(e){}},2600)}

  function ph(img){
    if(img.dataset.done)return;img.dataset.done=1;
    var el=d.createElement('div'),logo=!!img.dataset.phText;
    el.className='ph'+(logo?' logo':'');
    el.setAttribute('role','img');el.setAttribute('aria-label',img.alt);
    if(logo){el.textContent=img.dataset.phText}
    else{el.innerHTML='<span>Image placeholder: '+img.dataset.ph+'</span><small>Add file at '+img.getAttribute('src')+'</small>'}
    img.replaceWith(el);
  }
  d.querySelectorAll('img[data-ph]').forEach(function(img){
    img.addEventListener('error',function(){ph(img)});
    if(img.complete&&img.naturalWidth===0)ph(img);
  });

  var btn=d.querySelector('.menu-btn'),nav=d.getElementById('nav');
  function setMenu(o){nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu')}
  btn.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

  var items=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
    items.forEach(function(i){io.observe(i)});
  }else{items.forEach(function(i){i.classList.add('in')})}

  var links=[].slice.call(nav.querySelectorAll('a'));
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    d.querySelectorAll('main section[id]').forEach(function(s){so.observe(s)});
  }
})();
