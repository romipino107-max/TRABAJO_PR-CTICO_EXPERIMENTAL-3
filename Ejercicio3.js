//. Suma de los divisores de un número
//Calcular la suma total de los divisores positivos de un número.

//BOSQUEJO
//Entrada: número n (número a analizar)
//Proceso: verificar qué números desde 1 hasta n dividen exactamente a n y sumarlos
//Salida: mostrar la suma de los divisores de n

//CÓDIGO JAVASCRIPT
function SumarDivisores(){
    let número= parseInt(prompt("Ingrese un número:"))
    let suma=0
    for(let i=1;i<=número;i++){
        if(número % i === 0){
            suma += i
        }
    }
    console.log("La suma de los divisores de " + número + " es: " + suma)
}
    SumarDivisores()
