// index.js - lista de ejercicios y renderiza la lista de forma más amigable
var ejercicios = [
  'ejercicio-01.js',
  'ejercicio-02.js',
  'ejercicio-03.js',
  'ejercicio-04.js',
  'ejercicio-05.js',
  'ejercicio-06.js',
  'ejercicio-07.js',
  'ejercicio-08.js',
  'ejercicio-09.js',
  'ejercicio-10.js'
];

function renderLista(id) {
  var cont = document.getElementById(id);
  if (!cont) return;
  // Base absoluta hacia la carpeta de ejercicios desde la raíz del sitio
  var base = '/units/unit-02/ejercicios-js/';

  ejercicios.forEach(function(f){
    var li = document.createElement('li');
    li.className = 'row mb-8';

    var title = document.createElement('div');
    title.className = 'col';
    title.textContent = f;

    var actions = document.createElement('div');
    actions.className = 'row';

    var aRun = document.createElement('a');
    // Pasamos la ruta absoluta al parámetro file para que el runner la pueda cargar en el iframe
    aRun.href = 'runner.html?file=' + encodeURIComponent(base + f);
    aRun.textContent = 'Ejecutar';
    aRun.className = 'btn btn--primary';

    var aRaw = document.createElement('a');
    aRaw.href = base + f;
    aRaw.textContent = 'Ver .js';
    aRaw.className = 'btn';
    aRaw.style.marginLeft = '6px';
    aRaw.target = '_blank';

    actions.appendChild(aRun);
    actions.appendChild(aRaw);

    li.appendChild(title);
    li.appendChild(actions);
    cont.appendChild(li);
  });
}

window.addEventListener('DOMContentLoaded', function(){ renderLista('listaEj'); });
