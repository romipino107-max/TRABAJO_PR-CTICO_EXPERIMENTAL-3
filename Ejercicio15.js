//NÚMEROS PRIMOS EN UNA LISTA

//BOSQUEJO
//Entrada: numeros= [5, 6, 7, 8, 11]
//Proceso: Verificar si cada número tiene dos divisores 
//Salida: Números primos: 5, 7, 11

//CÓDIGO JAVASCRIPT
function NumerosPrimos(){   
    let numeros = [5, 6, 7, 8, 11];
    let primos = [];
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let esPrimo = true; 
        if (n <= 1) {
            esPrimo = false;
        }   
        for (let j = 2; j < n && esPrimo; j++) {
            if (n % j === 0) {
                esPrimo = false;
            }   
        }
        if (esPrimo) {
            primos = primos + n + ","
        }   
    }
    console.log("Números primos: " + primos);
}   
NumerosPrimos();