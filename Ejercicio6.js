//  Invertir los dígitos de un número
// Mostrar el número al revés.
// Tomar el último dígito con % 10.
// Agregarlo al nuevo número multiplicando por 10 cada vez.
// Dividir el número original entre 10 hasta llegar a 0.

//BOSQUEJO
//Entrada: número n (número a invertir)
//Proceso: extraer los dígitos de n desde el final y construir el número invertido
//Salida: mostrar el número invertido

//CÓDIGO JAVASCRIPT
function InvertirNúmero(){
    let número= parseInt(prompt("Ingrese un número:"))      
    let númeroInvertido=0
    while(número > 0){
        let dígito= número % 10
        númeroInvertido= númeroInvertido * 10 + dígito
        número= Math.floor(número / 10)
    }
    console.log("El número invertido es: " + númeroInvertido)
}
    InvertirNúmero()
    
