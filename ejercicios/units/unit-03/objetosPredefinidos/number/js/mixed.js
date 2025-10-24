/* exported runMixed */
// mixed.js - ejemplo del ejercicio mixto: mostrar en la página sin prompts
function runMixed(){
  // valores de ejemplo (cadenas) — puedes cambiarlos desde la consola si lo deseas
  let a = "2";
  let b = "4";

  let na = Number(a);
  let nb = Number(b);
  let out = '';
  out += 'Entrada 1 (cadena): "' + a + '" -> Number: ' + na + ' (isNaN: ' + isNaN(na) + ')\n';
  out += 'Entrada 2 (cadena): "' + b + '" -> Number: ' + nb + ' (isNaN: ' + isNaN(nb) + ')\n\n';

  if (isNaN(na) || isNaN(nb)){
    out += 'Error: una o ambas entradas no son números válidos.';
  } else {
    out += 'Suma: ' + (na + nb) + '\n';
    out += 'Resta: ' + (na - nb) + '\n';
    out += 'Multiplicación: ' + (na * nb);
  }

  let el = document.getElementById('outputMixed');
  if (el) el.textContent = out;
}

// Exponer y ejecutar al cargar para que el ejemplo aparezca en la página
window.runMixed = runMixed;
document.addEventListener('DOMContentLoaded', function () { runMixed(); });
