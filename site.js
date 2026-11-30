(function(){
  var t=document.querySelector('.menutoggle'),m=document.getElementById('mobilemenu');
  if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.textContent=o?'Close':'Menu';});}
  var ds=document.querySelectorAll('.navdrop>button');
  for(var i=0;i<ds.length;i++){ds[i].addEventListener('click',function(e){var p=e.currentTarget.parentNode;var o=p.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o?'true':'false');});}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.querySelectorAll('.navdrop.open');for(var i=0;i<o.length;i++){o[i].classList.remove('open');o[i].firstChild.setAttribute('aria-expanded','false');}}});
})();
