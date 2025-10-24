(function(){
  function $(id){
      return document.getElementById(id);
  }

  function mostrar(){
    let loc = window.location;
    $('loc-href').textContent = loc.href;
    $('loc-protocol').textContent = loc.protocol;
    $('loc-hostname').textContent = loc.hostname;
    $('loc-pathname').textContent = loc.pathname;
    $('loc-search').textContent = loc.search;
    $('loc-hash').textContent = loc.hash;
  }

  document.addEventListener('DOMContentLoaded', function(){
    mostrar();
    let btn = $('goBtn');
    if (btn) btn.addEventListener('click', function(){

      window.location.assign('https://www.fp-informatica.com/');
    });
  });
})();

