//Sumas sucesivas: Realizar sumas sucesivas de un número.
//. Repetir una suma tantas veces como indique el usuario.
//Acumular el resultado.}

//BOSQUEJO
//Entrada: número n (número a sumar) y número m (veces a sumar)
//Proceso: sumar n, m veces acumulando el resultado
//Salida: mostrar el resultado de la suma acumulada 

//CÓDIGO JAVASCRIPT
function SumasSucesivas(){
    let número= parseInt(prompt("Ingrese un número a sumar:"))  
    let veces= parseInt(prompt("Ingrese cuántas veces desea sumar el número:"))
    let resultado=0
    for(let i=0;i<veces;i++){
        resultado += número
    }   
    console.log("El resultado de sumar " + número + " un total de " + veces + " veces es: " + resultado)
}
    SumasSucesivas()
