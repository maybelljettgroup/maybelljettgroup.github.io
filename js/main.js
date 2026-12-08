(function(){
  var d=document;
  d.documentElement.classList.add('js');
  d.getElementById('yr').textContent=new Date().getFullYear();
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  var intro=d.getElementById('intro'),seen=false;
  try{seen=sessionStorage.getItem('mj-intro')}catch(e){}
  if(seen||reduce){intro.style.display='none'}
  else{setTimeout(function(){intro.classList.add('done');try{sessionStorage.setItem('mj-intro','1')}catch(e){}},2600)}

  var SHOW=/placeholders/.test(location.search);
  function tidy(){var g=d.querySelector('.gallery');if(g&&!g.children.length){[g.previousElementSibling,g.nextElementSibling,g].forEach(function(x){x&&x.remove()})}}
  function ph(img){
    if(img.dataset.done)return;img.dataset.done=1;
    if(!SHOW&&!img.dataset.phText){var f=img.closest('figure');(f||img).remove();tidy();return}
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

(function(){
  var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,root=d.documentElement;
  // scroll progress + hero parallax
  var hero=d.querySelector('.hero'),tick=false;
  function onScroll(){
    if(tick)return;tick=true;
    requestAnimationFrame(function(){
      var y=window.scrollY,max=root.scrollHeight-innerHeight;
      root.style.setProperty('--p',max>0?(y/max).toFixed(4):0);
      if(!reduce&&y<innerHeight*1.2)hero.style.setProperty('--py',y);
      tick=false;
    });
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  // stagger card entrance
  d.querySelectorAll('.grid').forEach(function(g){[].forEach.call(g.children,function(c,i){c.style.setProperty('--i',i)})});
  // card tilt (mouse only)
  if(!reduce&&matchMedia('(hover:hover)').matches){
    d.querySelectorAll('.card').forEach(function(c){
      c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*7).toFixed(2)+'deg');c.style.setProperty('--rx',(-y*7).toFixed(2)+'deg')});
      c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')});
    });
  }
  // icons for Wings cards
  var P=['M4 7h16v10H4z M8 7v10 M12 7v10 M16 7v10','M3 11l18-8-8 18-2-8z','M12 3a9 9 0 100 18 9 9 0 000-18z M12 8v8 M8 12h8','M3 9c3-4 6 4 9 0s6 4 9 0 M3 15c3-4 6 4 9 0s6 4 9 0','M12 9a3 3 0 100 6 3 3 0 000-6z M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2.1 2.1 M16.3 16.3l2.1 2.1 M18.4 5.6l-2.1 2.1 M7.7 16.3l-2.1 2.1','M4 8h16v11H4z M9 8V5h6v3','M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'];
  d.querySelectorAll('[data-icon]').forEach(function(c){
    c.insertAdjacentHTML('afterbegin','<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+P[+c.dataset.icon]+'"/></svg>');
  });
  // tabs
  var tabs=[].slice.call(d.querySelectorAll('#wtabs .tab')),panels=[].slice.call(d.querySelectorAll('#wtabs .panel'));
  function show(i,focus){
    tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panels[j].hidden=!on});
    if(focus)tabs[i].focus();
  }
  if(tabs.length){
    show(0);
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){show(i)});
      t.addEventListener('keydown',function(e){
        var k=e.key,n=k==='ArrowRight'?(i+1)%tabs.length:k==='ArrowLeft'?(i+tabs.length-1)%tabs.length:k==='Home'?0:k==='End'?tabs.length-1:-1;
        if(n>=0){e.preventDefault();show(n,true)}
      });
    });
  }
})();

(function(){
  var d=document,root=d.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // hero title letters (animate on after intro)
  var h1=d.querySelector('.hero h1');
  if(h1){var t=h1.textContent;h1.setAttribute('aria-label',t);h1.innerHTML=t.split('').map(function(c,i){return '<span aria-hidden="true" style="--k:'+i+'">'+c+'</span>'}).join('');
    var skip=getComputedStyle(d.getElementById('intro')).display==='none';setTimeout(function(){h1.classList.add('go')},skip?150:2500)}
  // stars
  var st=d.querySelector('.stars'),s='';for(var i=0;i<70;i++){s+='<b style="left:'+(Math.random()*100).toFixed(1)+'%;top:'+(Math.random()*80).toFixed(1)+'%;--s:'+(1+Math.random()*2).toFixed(1)+'px;--dl:'+(Math.random()*4).toFixed(1)+'s"></b>'}
  st.insertAdjacentHTML('afterbegin',s);
  // day -> sunset -> night
  var K=[[0,'#5fb0ef','#d6eefc'],[.3,'#4a9be0','#bfe0f7'],[.5,'#5d7fc6','#f0b46b'],[.65,'#3b3f91','#ee7448'],[.8,'#1d2455','#6a3f78'],[1,'#070d1f','#10224a']];
  function hex(c){return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}
  function mix(a,b,t){var x=hex(a),y=hex(b);return 'rgb('+x.map(function(v,i){return Math.round(v+(y[i]-v)*t)}).join(',')+')'}
  function clamp(v){return Math.max(0,Math.min(1,v))}
  var busy=false;
  function sky(){
    busy=false;
    var max=root.scrollHeight-innerHeight,p=max>0?clamp(scrollY/max):0,i=0;
    while(i<K.length-2&&p>K[i+1][0])i++;
    var t=clamp((p-K[i][0])/(K[i+1][0]-K[i][0])),S=root.style;
    S.setProperty('--sky1',mix(K[i][1],K[i+1][1],t));S.setProperty('--sky2',mix(K[i][2],K[i+1][2],t));
    S.setProperty('--sy',clamp(p/.72).toFixed(3));S.setProperty('--so',(p<.6?1:clamp(1-(p-.6)/.18)).toFixed(3));
    S.setProperty('--mo',clamp((p-.72)/.15).toFixed(3));S.setProperty('--stars',clamp((p-.6)/.25).toFixed(3));
    S.setProperty('--cloud',clamp(1-(p-.35)/.4).toFixed(3));
    root.dataset.tone=p>.5?'night':'day';
  }
  addEventListener('scroll',function(){if(!busy){busy=true;requestAnimationFrame(sky)}},{passive:true});
  addEventListener('resize',sky);sky();
})();
