Unidad 02 — Ejercicios JS

Archivos relevantes:
- index.html: página que lista los ejercicios y carga `index.js` para renderizar la lista.
- index.js: arreglo simple con los nombres de los archivos `.js` y función para renderizar enlaces.
- runner.html: recibe `?file=ejercicio-01.js` y carga dinámicamente ese script para ejecutarlo en la página.

Uso rápido:
1) Servir la carpeta `public` (recomendado):
   python3 -m http.server --directory public 8000
2) Abrir en el navegador:
   http://localhost:8000/units/unit-02/ejercicios-js/index.html
3) Hacer clic en "Ejecutar ..." para abrir `runner.html` que cargará el script seleccionado.

Notas:
- Si añades nuevos archivos `.js`, añade su nombre al arreglo `ejercicios` en `index.js`.
- El runner carga el script como `<script src="...">`, por lo que los scripts deben ser compatibles con ejecución en navegador.

