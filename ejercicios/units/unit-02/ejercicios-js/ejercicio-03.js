console.log("\n3. Uso de labeled break:");

bucleExterno: for (let i = 1; i <= 5; i++) {

    for (let j = 1; j <= 5; j++) {
        if (i * j > 10) {
            console.log(`Valor encontrado: ${i * j}`);
            break bucleExterno;
        }
    }

}
