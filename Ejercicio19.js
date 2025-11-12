//SUMAS SUCESIVAS EN UNA LISTA

//BOSQUEJO
//Entrada: numeros= [2, 3, 4]
//Proceso: Repetir la suma de cada número de veces 
//veces = 4
//Salida: 
//2 × 4 = 8
//3 × 4 = 12
//4 × 4 = 16

//CÓDIGO JAVASCRIPT
function SumasSucesivas(){
    let numeros = [2, 3, 4];
    let veces = 4;  
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let suma = 0;   
        for (let j = 0; j < veces; j++) {
            suma = suma + n;
        }   
        console.log(n + " x " + veces + " = " + suma);
    }   
}
SumasSucesivas();
