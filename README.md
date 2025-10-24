# EntornoCliente

Proyecto de ejemplo `EntornoCliente` — estructura ligera para ejercicios web y recursos compartidos.

Estructura actual (normalizada)

- `public/` — carpeta que contiene los archivos estáticos que se deben servir.
  - `public/index.html` — índice principal del proyecto.
  - `public/css/` — archivos CSS globales (p. ej. `global.css`).
  - `public/units/` — carpetas por unidad, en kebab-case:
    - `public/units/unit-01/t1/` — ejercicios/resueltos de la unidad 1.
    - `public/units/unit-02/ejercicios-js/` — ejercicios de JavaScript; subcarpetas `ejercicio-01/`, `ejercicio-02/`, ...
    - `public/units/unit-03/tasks/` — páginas de la unidad 3 (p. ej. `ventanas-windows.html`).

Convenciones

- Nombres en kebab-case (minusculas con guiones) para carpetas y archivos públicos: `ejercicio-01`, `ventanas-windows.html`, `ejercicio-resuelto-1.html`, etc.
- Mantén los recursos públicos dentro de `public/` para facilitar servirlos desde un único directorio.

Cómo servir las páginas localmente

Recomiendo servir la carpeta `public` desde la raíz del proyecto. Desde la terminal:

```bash
cd /path/to/EntornoCliente
python3 -m http.server --directory public 8000
# luego abrir en el navegador por ejemplo:
# http://localhost:8000/index.html
# http://localhost:8000/units/unit-03/tasks/ventanas-windows.html
```

Notas rápidas

- Si añades scripts Node/paquetes, colócalos en `public/units/unit-02/ejercicios-js/` y añade un `package.json` por separado allí si lo necesitas.
- Para referencias relativas a `global.css` desde una página en `public/units/unit-03/tasks/` usa `../../css/global.css`.

Si quieres, puedo generar un `index.html` automático que liste todos los ejercicios o añadir scripts para ejecutar un pequeño servidor de desarrollo con `npm` o `parcel`.
