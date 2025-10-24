(function(){
  function updateLength(el){
    if (!el) return;
    el.textContent = window.history.length;
  }

  document.addEventListener('DOMContentLoaded', function(){
    let elLen = document.getElementById('history-length');
    let backBtn = document.getElementById('backBtn');
    let forwardBtn = document.getElementById('forwardBtn');

    updateLength(elLen);

    if (backBtn) backBtn.addEventListener('click', function(){
      window.history.back();
    });

    if (forwardBtn) forwardBtn.addEventListener('click', function(){
      window.history.forward();
    });

    window.addEventListener('popstate', function(){ updateLength(elLen); });
  });
})();

