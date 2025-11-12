//Verificar si un número es primo
//Un número primo solo tiene dos divisores: 1 y él mismo.
//Recorrer del 2 hasta n-1.
//Si n % i == 0, no es primo.

//BOSQUEJO
//Entrada: número n (número a analizar)
//Proceso: verificar si n tiene divisores distintos de 1 y n
//Salida: indicar si n es un número primo o no

//CÓDIGO JAVASCRIPT
function NumeroPrimo(){
    let número= parseInt(prompt("Ingrese un número:"))
    let esPrimo= true
    if(número <= 1){
        esPrimo= false
    }   
    for(let i=2;i<número && esPrimo;i++){
        if(número % i === 0){
            esPrimo= false
        }
    }  
    if(esPrimo){
        console.log(número + " es un número primo.")
    } else {
        console.log(número + " no es un número primo.")
    }
}
    NumeroPrimo()   
