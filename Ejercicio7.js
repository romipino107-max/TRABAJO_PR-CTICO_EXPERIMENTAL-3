// Contar dígitos de un número
//Determinar cuántos dígitos tiene un número entero.
//Mientras n > 0, dividir entre 10 y aumentar un contador.

//BOSQUEJO
//Entrada: número n (número a analizar)
//Proceso: dividir n entre 10 repetidamente hasta que sea 0, contando las divisiones
//Salida: mostrar la cantidad de dígitos de n

//CÓDIGO JAVASCRIPT
function ContarDígitos(){
    let número= parseInt(prompt("Ingrese un número:"))
    let contador=0
    if(número === 0){
        contador=1
    } else {
        for(; número > 0; número= Math.floor(número / 10) ){
        
            contador++  
        }
    }
    console.log("La cantidad de dígitos es: " + contador)
}       
    ContarDígitos()