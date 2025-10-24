console.log("\n9. Operadores de objetos:");

const persona = {
    nombre: "Juan",
    edad: 20,
    ocupacion: "Desarrollador"

};

console.log("Objeto antes de delete:", persona);

delete persona.ocupacion;

console.log("Objeto después de delete ocupación:", persona);

