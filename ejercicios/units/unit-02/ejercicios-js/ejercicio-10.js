console.log("\n10. Precedencia de operadores:");

const numA = 10, numB = 5, numC = 2;

const resultado1 = numA + numB * numC;

console.log(`Sin paréntesis: ${numA} + ${numB} * ${numC} = ${resultado1}`);

console.log('Raiz cuadrada: ' + Math.sqrt(resultado1));

console.log('Potencia: ' + Math.pow(resultado1, 2));

console.log('Con paréntesis: (' + numA + ' + ' + numB + ') * ' + numC + '');
