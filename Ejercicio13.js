//SUMA DE DIVISORES DE VARIOS NÚMEROS
//BOSQUEJO
//Entrada: numeros= [6, 12, 28]
//Proceso: Calcular los divisores y sumarlos para cada número.
//Salida: mostrar la suma de los divisores de cada número
//6 → 12
//12 → 28
//28 → 56

//CÓDIGO JAVASCRIPT
function SumaDivisores(){
    let numeros = [6, 12, 28];  
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let sumaDivisores = 0;
        for (let j = 1; j <= n; j++) {
            if (n % j === 0) {
                sumaDivisores = sumaDivisores + j;
            }
        }
        console.log(n + " → " + sumaDivisores);
    }
}
SumaDivisores();