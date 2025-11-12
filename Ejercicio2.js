// Divisores de un número
//Mostrar todos los números que dividen exactamente al número ingresado

//BOSQUEJO
//Entrada: número n (número a analizar)
//Proceso: verificar qué números desde 1 hasta n dividen exactamente a n
//Salida: mostrar los divisores de n

//CÓDIGO JAVASCRIPT
function MostrarDivisores(){
    let número= parseInt(prompt("Ingrese un número:"))   
    console.log("Los divisores de " + número + " son:")
    for(let i=1;i<=número;i++){
        if(número % i === 0){
            console.log(i)
        }
    }               
}
    MostrarDivisores()   