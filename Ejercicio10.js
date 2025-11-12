//Restas sucesivas: Restar un número de manera repetitiva hasta llegar a 0 o menor.
//Restar el valor dado en cada ciclo.
//Contar el número de restas necesarias.

//BOSQUEJO
//Entrada: número n (número a analizar), número r (valor a restar)
//Proceso: restar r de n repetidamente hasta que n sea 0 o menor, contando las restas
//Salida: mostrar el número de restas realizadas

//CÓDIGO JAVASCRIPT
function RestasSucesivas(){
    let número= parseInt(prompt("Ingrese un número:"))
    let resta= parseInt(prompt("Ingrese el valor a restar:"))
    let contador=0
    for(; número > 0; número -= resta){
        contador++
    }
    console.log("El número de restas realizadas es: " + contador)
}   
    RestasSucesivas()