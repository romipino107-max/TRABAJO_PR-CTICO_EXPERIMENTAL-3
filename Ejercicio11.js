//BLOQUE 2: Versión con arreglos (listas)
//Para cada n, generar la serie.
// Usar un ciclo que sume los dos anteriores.

//SERIE DE FIBONACCI PARA VARIOS TÉRMINOS
//BOSQUEJO
//Entrada: valores=[5, 8, 10] 
//Proceso: para cada n en n_valores, generar la serie de Fibonacci hasta n términos
//Salida: mostrar la serie generada para cada n
//Salida:
//Fibonacci(5): 0, 1, 1, 2, 3
//Fibonacci(8): 0, 1, 1, 2, 3, 5, 8, 13
//Fibonacci(10): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34

//CÓDIGO JAVASCRIPT
function SerieFibonacci(){
    let valores = [5, 8, 10]; 
    for (let i = 0; i < valores.length; i++) {
        let n = valores[i];
        let serie = [];
        if (n >= 1) serie[0] = 0;
        if (n >= 2) serie[1] = 1; 
        for (let j = 2; j < n; j++) {
            let siguiente = serie[j - 1] + serie[j - 2];
             serie[j] = siguiente;  
         }   
        console.log("Fibonacci(" + n + "): " + serie);
    }
}
SerieFibonacci();
