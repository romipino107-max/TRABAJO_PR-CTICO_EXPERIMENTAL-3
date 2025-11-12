//DIVISORES DE VARIOS NÚMEROS
//Recorrer cada número y calcular sus divisores.

//BOSQUEJO
//Entrada: numeros=[6, 10, 15]
//Proceso:Recorrer cada número y calcular sus divisores.
//Salida: mostrar los divisores de cada número
//6 → 1, 2, 3, 6
//10 → 1, 2, 5, 10
//15 → 1, 3, 5, 15

//CÓDIGO JAVASCRIPT
function DivisoresVarios(){
    let numeros = [6, 10, 15];
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let divisores = [];
        for (let j = 1; j <= n; j++) {
            if (n % j === 0) {
                divisores = divisores + j + ",";
            }   
        }
        console.log(n + " → " + divisores)
    }
}
DivisoresVarios();