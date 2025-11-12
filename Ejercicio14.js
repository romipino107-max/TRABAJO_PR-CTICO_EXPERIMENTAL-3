//NÚMEROS PERFECTOS EN UNA LISTA

//BOSQUEJO
//Entrada: numeros= [6, 10, 28, 30]
//Proceso: Comparar cada número con la suma de sus divisores
//Salida: Números perfectos: 6, 28

//CÓDIGO JAVASCRIPT
function NumerosPerfectos(){    
    let numeros = [6, 10, 28, 30];  
    let perfectos = [];
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let sumaDivisores = 0;  
        for (let j = 1; j < n; j++) {
            if (n % j === 0) {
                sumaDivisores =  sumaDivisores + j;
            }       
        }
        if (sumaDivisores === n) {
            perfectos = perfectos + n + ","
        }   
    }
    console.log("Números perfectos: " + perfectos);
}
NumerosPerfectos();

