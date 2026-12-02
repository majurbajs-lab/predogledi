(function(){
  var t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);
  var h;function show(m){t.textContent=m;t.classList.add('on');clearTimeout(h);h=setTimeout(function(){t.classList.remove('on')},3500)}
  document.querySelectorAll('[data-demo]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();show(b.getAttribute('data-demo'))})});
  document.querySelectorAll('form.demo').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();show('To je predogled, obrazec se ne pošilja.')})});
})();
