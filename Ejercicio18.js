//FACTORIAL DE VARIOS NÚMEROS

//BOSQUEJO
//Entrada: numeros= [3, 4, 5]
//Proceso: Calcular el factorial de cada número usando ciclos
//Salida:
//3! → 6
//4! → 24
//5! → 120

//CÓDIGO JAVASCRIPT
function Factorial(){
    let numeros = [3, 4, 5];
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let factorial = 1;  
        for (let j = 1; j <= n; j++) {
            factorial = factorial * j;
        }   
        console.log(n + "! → " + factorial);
    }   
}
