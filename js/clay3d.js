// Глиняний 3D: шари банера трохи зсуваються за курсором (лише на пристроях з мишею).
(function(){
  if(!window.matchMedia||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(hover:hover)').matches)return;
  document.querySelectorAll('.clay3d').forEach(function(el){
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect();
      el.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));
      el.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3));
    });
    el.addEventListener('pointerleave',function(){el.style.setProperty('--mx',0);el.style.setProperty('--my',0)});
  });
})();
