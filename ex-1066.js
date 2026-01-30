/*Leia 5 valores Inteiros. A seguir mostre quantos valores digitados foram pares, quantos valores 
digitados foram ímpares, quantos valores digitados foram positivos e quantos valores digitados foram negativos.
O arquivo de entrada contém 5 valores inteiros quaisquer.
Imprima a mensagem conforme o exemplo fornecido, uma mensagem por linha, não esquecendo o final de linha após cada uma.*/

let pares = 0, impares = 0, positivos = 0, negativos = 0;
let i = 0;

while(i < 5) {
    let valor = Number(prompt("Digite um valor:"));
    
    if(valor % 2 === 0) pares++;
    else impares++;
    
    if(valor > 0) positivos++;
    else if(valor < 0) negativos++;
    
    i++;
}

alert(pares + " valor(es) par(es)\n" + 
      impares + " valor(es) impar(es)\n" + 
      positivos + " valor(es) positivo(s)\n" + 
      negativos + " valor(es) negativo(s)");

document.writeIn(pares + " valor(es) par(es)<br>");
document.writeIn(impares + " valor(es) impar(es)<br>");
document.writeIn(positivos + " valor(es) positivo(s)<br>");
document.writeIn(negativos + " valor(es) negativo(s)");

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

var values = input.trim().split(/\s+/);

let pares = 0, impares = 0, positivos = 0, negativos = 0;

for(let valor of values.slice(0,5)) {
    valor = parseInt(valor);
    if(valor % 2 === 0) pares++;
    else impares++;
    if(valor > 0) positivos++;
    else if(valor < 0) negativos++;
}

console.log(pares + " valor(es) par(es)");
console.log(impares + " valor(es) impar(es)");
console.log(positivos + " valor(es) positivo(s)");
console.log(negativos + " valor(es) negativo(s)");
*/