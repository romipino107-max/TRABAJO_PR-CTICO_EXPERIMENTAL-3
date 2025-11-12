//CONTAR DÍGITOS DE VARIOS NÚMEROS

//BOSQUEJO
//Entrada: numeros= [45, 678, 12345]
//Proceso: Dividir cada número entre 10 y contar iteraciones.
//Salida:
//45 → 2 dígitos
//678 → 3 dígitos
//12345 → 5 dígitos

//CÓDIGO JAVASCRIPT
function ContarDigitos(){
    let numeros = [45, 678, 12345];
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let contador = 0;   
        for (let j = n; j > 0; j = Math.floor(j / 10)) {
            contador++;
        }   
        console.log(n + " → " + contador + " dígitos");
    }   
}
ContarDigitos();

