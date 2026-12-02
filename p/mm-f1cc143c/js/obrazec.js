(function () {
  'use strict';
  var f = document.getElementById('povprasevanje');
  var p = document.getElementById('potrditev');
  if (!f || !p) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    p.textContent = 'To je predogled, obrazec še ne pošilja sporočil.';
    p.classList.add('vidno');
    p.focus();
  });
})();
