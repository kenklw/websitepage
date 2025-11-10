

/* ------------------------ script.js ------------------------ */
(function(){
  const links = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');
  function showPage(id){
    pages.forEach(p=>{
      if(p.id===id){p.classList.add('active','fade-in');p.setAttribute('aria-hidden','false');}
      else{p.classList.remove('active');p.setAttribute('aria-hidden','true');}
    });
    if(location.hash!==('#'+id))history.pushState(null,'', '#'+id);
  }
  links.forEach(a=>a.addEventListener('click', e=>{ e.preventDefault(); showPage(a.dataset.page);}));
  const initial = (location.hash && location.hash.replace('#','')) || 'home';
  if(document.getElementById(initial)) showPage(initial);
  else showPage('home');
  document.addEventListener('keydown', (e)=>{
    const order = ['home','editorial','comic','fashion','entertainment','sports'];
    let current = order.findIndex(o=>document.getElementById(o).classList.contains('active'));
    if(e.key === 'ArrowRight'){ current=(current+1)%order.length; showPage(order[current]); }
    if(e.key === 'ArrowLeft'){ current=(current-1+order.length)%order.length; showPage(order[current]); }
  });
  document.getElementById('subscribeBtn').addEventListener('click', ()=>{
    alert('Thanks! This demo would open the subscription dialog in a real site.');
  });
})();
