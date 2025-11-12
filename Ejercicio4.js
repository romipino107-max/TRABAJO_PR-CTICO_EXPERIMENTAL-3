//Verificar si un número es perfecto
//Un número es perfecto si la suma de sus divisores (sin incluir él mismo) es igual al número.

//BOSQUEJO
//Entrada: número n (número a analizar)
//Proceso: verificar qué números desde 1 hasta n-1 dividen exactamente a n y sumarlos
//Salida: indicar si n es un número perfecto o no

//CÓDIGO JAVASCRIPT
function NumeroPerfecto(){
    let número= parseInt(prompt("Ingrese un número:"))  
    let suma=0
    for(let i=1;i<número;i++){
        if(número % i === 0){
            suma += i
        }
    }   
    if(suma === número){
        console.log(número + " es un número perfecto.")
    } else {
        console.log(número + " no es un número perfecto.")
    }   
}
    NumeroPerfecto()