(function() {
  // Añade cero delante si hace falta
  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  const now = new Date();

  // Referencias al DOM
  const elAno = document.getElementById('ano');
  const elMes = document.getElementById('mes');
  const elDia = document.getElementById('dia');
  const elHora = document.getElementById('hora');
  const elMin = document.getElementById('minutos');
  const elSeg = document.getElementById('segundos');
  const elDiaSemana = document.getElementById('dia-semana');
  const elDiasRest = document.getElementById('dias-restantes');
  const elFormato = document.getElementById('formato');

  // Fecha actual
  elAno.textContent = now.getFullYear();
  elMes.textContent = now.getMonth() + 1; // los meses empiezan en 0
  elDia.textContent = now.getDate();

  elHora.textContent = pad(now.getHours());
  elMin.textContent = pad(now.getMinutes());
  elSeg.textContent = pad(now.getSeconds());

  // Fecha específica y día de la semana
  const fechaEspecifica = new Date(2025, 11, 25);
  const nombresDias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  elDiaSemana.textContent = nombresDias[fechaEspecifica.getDay()];

  // Días hasta el 31 de diciembre del año actual
  const finDeAnio = new Date(now.getFullYear(), 11, 31);
  const msPorDia = 1000 * 60 * 60 * 24;
  const diffMs = finDeAnio - now;
  const diasFaltan = diffMs > 0 ? Math.ceil(diffMs / msPorDia) : 0;
  elDiasRest.textContent = diasFaltan;

  // Formato personalizado DD/MM/YYYY - HH:MM:SS
  const fechaFormateada = pad(now.getDate()) + '/' + pad(now.getMonth() + 1) + '/' + now.getFullYear();
  const horaFormateada = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
  elFormato.textContent = fechaFormateada + ' - ' + horaFormateada;
})();
