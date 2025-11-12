//INVERTIR VARIOS NÚMEROS

//BOSQUEJO
//Entrada: numeros= [123, 456, 780]
//Proceso:  Extraer los dígitos en orden inverso usando ciclos
//Salida:
//123 → 321
//456 → 654
//780 → 87

//CÓDIGO JAVASCRIPT
function InvertirNumeros(){
    let numeros = [123, 456, 780];
    for (let i = 0; i < numeros.length; i++) {
        let n = numeros[i];
        let invertido = 0;  
        for (let j = n; j > 0; j = Math.floor(j / 10)) {
            let digito = j % 10;
            invertido = invertido * 10 + digito;
        }
        console.log(n + " → " + invertido);
    }   
}
InvertirNumeros();