console.log("\n7. Validación con operadores booleanos:");

// Se definen una edad y contraseña estáticas para la validación.
const edad = 19;
const contraseña = "ejempo123";

console.log(`Datos de prueba:`);
console.log(`Edad: ${edad}`);
console.log(`Contraseña: ${contraseña}`);

// Se realizan las validaciones con los datos estáticos.
const edadValida = edad >= 18 && edad <= 65;
const contraseñaValida = contraseña.length >= 8;
const ambasValidas = edadValida && contraseñaValida;

console.log(`\nResultados de la validación:`);
console.log(`Edad válida (entre 18 y 65): ${edadValida}`);
console.log(`Contraseña válida (mínimo 8 caracteres): ${contraseñaValida}`);
console.log(`Ambas condiciones son verdaderas: ${ambasValidas}`);

