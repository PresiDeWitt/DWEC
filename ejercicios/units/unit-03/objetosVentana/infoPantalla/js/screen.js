(function(){
  function formatInfo(){
    const w = screen.width || 'N/A';
    const h = screen.height || 'N/A';
    const color = screen.colorDepth || 'N/A';
    const availW = screen.availWidth || 'N/A';
    const availH = screen.availHeight || 'N/A';

    const lines = [
      `Resolución (screen.width × screen.height): ${w} × ${h}`,
      `Profundidad de color (screen.colorDepth): ${color} bits`,
      `Espacio disponible (screen.availWidth × screen.availHeight): ${availW} × ${availH}`
    ];

    return { text: lines.join('\n'), width: Number(w) || 0, height: Number(h) || 0 };
  }

  function show(){
    const out = document.getElementById('output');
    const sug = document.getElementById('suggestion');
    if (!out || !sug) return;

    const info = formatInfo();
    out.textContent = info.text;

    if (info.width < 1280 || info.height < 720){
      sug.textContent = 'La resolución detectada es menor que 1280×720. Para una mejor experiencia, considera usar un dispositivo con mayor resolución.';
    } else {
      sug.textContent = '';
    }
  }

  document.addEventListener('DOMContentLoaded', function(){
    const showBtn = document.getElementById('showBtn');
    const refreshBtn = document.getElementById('refreshBtn');
    if (showBtn) showBtn.addEventListener('click', show);
    if (refreshBtn) refreshBtn.addEventListener('click', show);
    // Mostrar info automáticamente al cargar (opcional)
    // show();
  });
})();

