//RESTAS SUCESIVAS EN UNA LISTA

//BOSQUEJO
//Entrada: numeros= [15, 22, 30] 
//valor_resta = 4
//Proceso: Restar repetidamente hasta que el resultado sea menor que el valor restado.
//Salida:
//15 → 3
//22 → 2
//30 → 2

//CÓDIGO JAVASCRIPT
function RestasSucesivas(){
    let numeros = [15, 22, 30];
    let valor_resta = 4;
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let contador = 0;
        for (; n >= valor_resta; n = n - valor_resta) {
            contador++;
        }       
        console.log(numeros[i] + " → " + contador);
    }   
}
RestasSucesivas();
