(function(){
  var d=document,root=d.documentElement;
  root.classList.remove('no-js');
  var $=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  /* theme */
  var tb=$('#theme');
  if(tb)tb.addEventListener('click',function(){
    var n=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',n);
    try{localStorage.setItem('theme',n)}catch(e){}
    var m=$('meta[name=theme-color]');if(m)m.content=n==='dark'?'#0a0e1f':'#f7f8ff';
  });
  /* header + to-top */
  var hd=$('#header'),tt=$('#top');
  function onS(){var y=window.scrollY;if(hd)hd.classList.toggle('scrolled',y>20);if(tt)tt.classList.toggle('show',y>600)}
  onS();window.addEventListener('scroll',onS,{passive:true});
  /* reveal + bars + counters */
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var t=e.target;t.classList.add('in');io.unobserve(t);
    $$('.fill',t).forEach(function(f){f.style.width=f.dataset.w+'%'});
    $$('[data-count]',t).forEach(count);
  })},{threshold:.15}):null;
  $$('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});
  /* counters watch themselves, so they run even when not inside a .rv block */
  var cio='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);cio.unobserve(e.target)}})},{threshold:.1}):null;
  $$('[data-count]').forEach(function(el){cio?cio.observe(el):el.textContent=el.dataset.count});
  if(!io)$$('.fill').forEach(function(f){f.style.width=f.dataset.w+'%'});
  function count(el){if(el.dataset.done)return;el.dataset.done=1;var to=+el.dataset.count,t0=null;(function s(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(performance.now())}
  /* typed role */
  var r=$('#role');
  if(r&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var w=JSON.parse(r.dataset.words),i=0,j=0,del=false;
    if(root.lang==='ar'){r.style.borderInlineEndWidth='0';r.style.animation='none';
      setInterval(function(){i=(i+1)%w.length;r.style.opacity=0;setTimeout(function(){r.textContent=w[i];r.style.opacity=1},250)},2600);r.style.transition='opacity .25s'}
    else (function tick(){var s=w[i];r.textContent=s.slice(0,j);
      if(!del&&j===s.length){del=true;return setTimeout(tick,1600)}
      if(del&&j===0){del=false;i=(i+1)%w.length}
      j+=del?-1:1;setTimeout(tick,del?35:75)})();
  }
  /* scroll spy */
  var links=$$('[data-spy]').filter(function(a){return a.getAttribute('href').charAt(0)==='#'}),secs=links.map(function(a){return $(a.getAttribute('href'))}).filter(Boolean);
  if(secs.length&&'IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
      links.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){so.observe(s)});
  }
  /* tabs */
  $$('.tab').forEach(function(t){t.addEventListener('click',function(){
    $$('.tab').forEach(function(x){x.setAttribute('aria-selected',x===t)});
    $$('.panel').forEach(function(p){p.hidden=p.id!==t.getAttribute('aria-controls')});
  })});
  /* filters */
  $$('.f').forEach(function(b){b.addEventListener('click',function(){
    $$('.f').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    $$('.pcard').forEach(function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.cat===b.dataset.f)});
  })});
  /* lightbox */
  var lb=$('#lb');
  if(lb&&lb.showModal){var im=$('img',lb);
    $$('.gallery button').forEach(function(b){b.addEventListener('click',function(){im.src=b.dataset.full;im.alt=b.querySelector('img').alt;lb.showModal()})});
    lb.addEventListener('click',function(){lb.close()});
  }
  /* contact form */
  var f=$('#cform');
  if(f){
    function msg(){var n=f.name.value.trim(),m=f.message.value.trim();return {n:n,e:f.email.value.trim(),m:m}}
    f.addEventListener('submit',function(ev){ev.preventDefault();var v=msg();
      location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.subj+' – '+v.n)+'&body='+encodeURIComponent(v.m+'\n\n'+v.n+' ('+v.e+')')});
    $('#wa').addEventListener('click',function(){var v=msg();
      window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(v.m+(v.n?'\n— '+v.n:'')),'_blank','noopener')});
  }

  /* language switch: go straight to the same section of the other language page */
  $$('a.lang').forEach(function(a){
    var base=a.getAttribute('href').split('#')[0];
    function sync(){
      var id='',best=1e9;
      $$('main section[id], section[id]').forEach(function(s){var t=Math.abs(s.getBoundingClientRect().top-90);if(s.getBoundingClientRect().top<=window.innerHeight*0.6&&t<best){best=t;id=s.id}});
      if(!id&&location.hash)id=location.hash.slice(1);
      a.setAttribute('href',base+(id&&id!=='home'?'#'+id:''));
    }
    a.addEventListener('click',sync);a.addEventListener('focus',sync);a.addEventListener('touchstart',sync,{passive:true});a.addEventListener('mouseenter',sync);
  });
})();
