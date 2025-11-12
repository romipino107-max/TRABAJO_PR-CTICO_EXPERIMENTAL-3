//BLOQUE 1: Ejercicios individuales (un solo número)
//Generar los primeros n términos de la serie de Fibonacci, donde cada término se obtiene sumando los dos anteriores.
//1. Comenzar con 0 y 1.
//2. Cada nuevo valor se calcula: nuevo = anterior + actual.
//3. Repetir hasta obtener n términos

//BOSQUEJO
//Entrada: número n (cantidad de términos a generar)
//Proceso: generar la serie de Fibonacci sumando los dos términos anteriores
//Salida: mostrar los primeros n términos de la serie de Fibonacci

//CÓDIGO JAVASCRIPT
function SerieFibonacci(){
    let número= parseInt(prompt("Ingrese un número:"))
    let a=0, b=1, c
    console.log(a)
    console.log(b)
    for(let i=3;i<=número;i++){
        c=a+b
        console.log(c)
        a=b
        b=c
    }
}
 SerieFibonacci()