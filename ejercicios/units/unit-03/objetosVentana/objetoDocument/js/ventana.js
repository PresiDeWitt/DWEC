(function(){
  function addItem(){
    let texto = window.prompt('Escribe el texto del nuevo elemento:');
    if (texto === null) return;
    texto = texto.trim();
    if (texto === ''){
      alert('No se introdujo texto.');
      return;
    }

    let li = document.createElement('li');
    li.textContent = texto;
    let lista = document.getElementById('miLista');
    if (lista) lista.appendChild(li);
  }

  document.addEventListener('DOMContentLoaded', function(){
    let btn = document.getElementById('addBtn');
    if (btn) btn.addEventListener('click', addItem);
  });
})();

