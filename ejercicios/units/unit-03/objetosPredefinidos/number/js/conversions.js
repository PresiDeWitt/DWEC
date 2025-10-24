/* exported runConversions */
// conversions.js - mostrar conversiones y propiedades en la página
function runConversions(){
  // Conversión a número
  let s = "123.45";
  let n1 = Number(s);
  let n2 = parseFloat(s);
  let conv = '';
  conv += 'Cadena: "' + s + '"\n';
  conv += 'Number("' + s + '") = valor: ' + n1 + ', tipo: ' + typeof n1 + '\n';
  conv += 'parseFloat("' + s + '") = valor: ' + n2 + ', tipo: ' + typeof n2 + '\n';
  conv += '\n';

  // Comprobación NaN
  conv += 'Number("Hola") = ' + Number('Hola') + ', isNaN: ' + isNaN(Number('Hola')) + '\n';
  conv += 'parseInt("10px") = ' + parseInt('10px') + ', isNaN: ' + isNaN(parseInt('10px')) + '\n';
  conv += 'parseFloat("5.3kg") = ' + parseFloat('5.3kg') + ', isNaN: ' + isNaN(parseFloat('5.3kg')) + '\n';

  // Propiedades y métodos
  let num = 45.6789;
  let props = '';
  props += 'Número original: ' + num + '\n';
  props += 'num.toFixed(2) = ' + num.toFixed(2) + '\n';
  props += 'num.toPrecision(3) = ' + num.toPrecision(3) + '\n';

  // Escribir en la página si existen los elementos
  let elConv = document.getElementById('outputConversions');
  if (elConv) elConv.textContent = conv;
  let elProps = document.getElementById('outputProperties');
  if (elProps) elProps.textContent = props;
}

window.runConversions = runConversions;

document.addEventListener('DOMContentLoaded', function () {
  runConversions();
});
