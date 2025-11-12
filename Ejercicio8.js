//Factorial de un número
//Calcular el producto de todos los enteros desde 1 hasta n.

//BOSQUEJO
//Entrada: número n (número a analizar)
//Proceso: multiplicar todos los enteros desde 1 hasta n
//Salida: mostrar el factorial de n

//CÓDIGO JAVASCRIPT
function CalcularFactorial(){
    let número= parseInt(prompt("Ingrese un número:"))      
    let factorial=1
    for(let i=1;i<=número;i++){
        factorial *= i
    }   
    console.log("El factorial de " + número + " es: " + factorial)
}   
    CalcularFactorial()