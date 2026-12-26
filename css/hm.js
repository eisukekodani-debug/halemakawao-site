(function(){
  var b=document.querySelector('.menu-btn'),t=document.getElementById('top');
  if(!b||!t)return;
  function set(o){t.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=b.getAttribute(o?'data-close':'data-open')}
  b.addEventListener('click',function(){set(!t.classList.contains('open'))});
  t.querySelector('nav').addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&t.classList.contains('open')){set(false);b.focus()}});
})();
