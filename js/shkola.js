/* Школа продавців: тема, прогрес уроків (у браузері продавця), поява блоків */
(function(){
  var root=document.documentElement,btn=document.getElementById('themeToggle'),KEY='bazar-theme';
  function apply(t){if(t==='light'){root.setAttribute('data-theme','light');if(btn){btn.textContent='☀️';btn.title='Темна тема';}}else{root.removeAttribute('data-theme');if(btn){btn.textContent='🌙';btn.title='Світла тема';}}}
  apply(localStorage.getItem(KEY)||'dark');
  if(btn)btn.addEventListener('click',function(){var n=root.getAttribute('data-theme')==='light'?'dark':'light';localStorage.setItem(KEY,n);apply(n);});

  var PK='bazar-shkola';
  function load(){try{return JSON.parse(localStorage.getItem(PK))||{};}catch(e){return {};}}
  function save(p){localStorage.setItem(PK,JSON.stringify(p));}
  var prog=load();

  /* Сторінка уроку: чек-лист. Усі галочки = урок пройдено */
  var box=document.querySelector('.sk-check[data-lesson]');
  if(box){
    var id=box.getAttribute('data-lesson'),items=box.querySelectorAll('input[type=checkbox]');
    var st=(prog.items&&prog.items[id])||[];
    items.forEach(function(c,i){c.checked=!!st[i];c.addEventListener('change',upd);});
    function upd(){
      var arr=[],all=true;items.forEach(function(c){arr.push(c.checked);if(!c.checked)all=false;});
      prog.items=prog.items||{};prog.items[id]=arr;
      prog.done=prog.done||{};if(all)prog.done[id]=1;else delete prog.done[id];
      save(prog);box.classList.toggle('all',all);
    }
    box.classList.toggle('all',Array.prototype.every.call(items,function(c){return c.checked;}));
  }

  /* Головна школи: позначки пройдених уроків і смуга прогресу */
  var done=prog.done||{},lessons=document.querySelectorAll('[data-l]'),n=0;
  lessons.forEach(function(el){if(done[el.getAttribute('data-l')]){el.classList.add('done');n++;}});
  var bar=document.querySelector('.sk-bar i'),cnt=document.getElementById('skCount');
  if(bar&&lessons.length){bar.style.width=Math.round(n/lessons.length*100)+'%';}
  if(cnt)cnt.textContent=n+' з '+lessons.length;

  /* Поява блоків при прокрутці */
  var rv=document.querySelectorAll('.sk-reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.12});
    rv.forEach(function(el){io.observe(el);});
  } else rv.forEach(function(el){el.classList.add('on');});
})();
/* Кнопка «Скопіювати» біля готових промптів */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.sk-copy');if(!b)return;
  var t=b.parentNode.querySelector('p').textContent;
  function ok(){b.textContent='Скопійовано ✓';b.classList.add('ok');setTimeout(function(){b.textContent='Скопіювати';b.classList.remove('ok');},2000);}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){b.textContent='Виділіть текст вручну';});}
  else{b.textContent='Виділіть текст вручну';}
});
