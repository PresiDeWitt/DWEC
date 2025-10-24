(function(){
  let nuevaVentana = null;
  let checkInterval = null;

  function actualizarEstado(){
    let s = document.getElementById('status');
    let openBtn = document.getElementById('openBtn');
    let closeBtn = document.getElementById('closeBtn');
    let abierta = !!(nuevaVentana && !nuevaVentana.closed);
    if (s) s.textContent = abierta ? 'Abierta' : 'Cerrada';
    if (openBtn) openBtn.disabled = abierta;
    if (closeBtn) closeBtn.disabled = !abierta;
  }

  function startCheck(){
    stopCheck();
    checkInterval = setInterval(function(){
      if (!nuevaVentana || nuevaVentana.closed){
        if (nuevaVentana && nuevaVentana.closed) nuevaVentana = null;
        actualizarEstado();
        stopCheck();
      }
    }, 500);
  }

  function stopCheck(){
    if (checkInterval){
      clearInterval(checkInterval);
      checkInterval = null;
    }
  }

  function abrir(){
    if (nuevaVentana && !nuevaVentana.closed){
      alert('La ventana ya está abierta.');
      return;
    }

    var features = 'width=600,height=400';
    // Intentar abrir una ventana en blanco; algunos navegadores bloquean pop-ups
    nuevaVentana = window.open('', '_blank', features);

    if (!nuevaVentana){
      alert('La ventana emergente fue bloqueada por el navegador. Permite pop-ups para probar esta funcionalidad.');
      return;
    }

    try{
      nuevaVentana.document.title = 'Ventana nueva';
      // Añadir contenido mínimo y un botón en la ventana hija para poder cerrarla desde allí
      nuevaVentana.document.body.innerHTML = "<div style='font-family:Arial,Helvetica,sans-serif;padding:1rem'><h2>Ventana nueva</h2><p>Esta ventana fue abierta por la página padre.</p><button id=\"closeFromChild\">Cerrar (desde esta ventana)</button></div>";
      var btn = nuevaVentana.document.getElementById('closeFromChild');
      if (btn) btn.addEventListener('click', function(){
        try{ nuevaVentana.close(); }catch(e){}
      });
    }catch(e){
      // Acceso cross-origin o errores de escritura en la nueva ventana pueden producirse en algunas circunstancias
    }

    try{ nuevaVentana.focus(); }catch(e){}

    actualizarEstado();
    startCheck();
  }

  function cerrar(){
    if (!nuevaVentana || nuevaVentana.closed){
      alert('No hay ninguna ventana abierta por esta página.');
      return;
    }
    var confirma = window.confirm('¿Estás seguro de que quieres cerrar la ventana?');
    if (confirma){
      try{ nuevaVentana.close(); }catch(e){}
      nuevaVentana = null;
      actualizarEstado();
      stopCheck();
    }
  }

  document.addEventListener('DOMContentLoaded', function(){
    var btnOpen = document.getElementById('openBtn');
    var btnClose = document.getElementById('closeBtn');
    if (btnOpen) btnOpen.addEventListener('click', abrir);
    if (btnClose) btnClose.addEventListener('click', cerrar);
    actualizarEstado();
  });
})();
