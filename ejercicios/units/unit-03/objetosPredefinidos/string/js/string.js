function runBasics(){
  let frase = "JavaScript es genial";
  let out = '';
  out += 'Frase: ' + frase + '\n';
  out += 'Longitud: ' + frase.length + '\n';
  out += 'Mayúsculas: ' + frase.toUpperCase() + '\n';
  out += 'Minúsculas: ' + frase.toLowerCase() + '\n';
  out += 'Extraer "genial" (slice): ' + frase.slice(14) + '\n';
  let el = document.getElementById('outputBasics');
  if (el) el.textContent = out;
}

function runSearchReplace(){
  let frase = 'El clima es soleado';
  let pos = frase.indexOf('es');
  let reemplazada = frase.replace('soleado','nublado');
  let out = '';
  out += 'Frase: ' + frase + '\n';
  out += 'Posición de "es": ' + pos + '\n';
  out += 'Reemplazada: ' + reemplazada + '\n';
  let el = document.getElementById('outputSearch');
  if (el) el.textContent = out;
}

function runTemplate(){
  let nombre = 'Alejandro';
  let edad = 20;
  let ciudad = 'Granada';
  let msg = `Hola, me llamo ${nombre}, tengo ${edad} años y vivo en ${ciudad}.`;
  let el = document.getElementById('outputTemplate');
  if (el) el.textContent = msg;
}

window.runBasics = runBasics;
window.runSearchReplace = runSearchReplace;
window.runTemplate = runTemplate;

document.addEventListener('DOMContentLoaded', function () {
    runBasics();
    runSearchReplace();
    runTemplate();
});
