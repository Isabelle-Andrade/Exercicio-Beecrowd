/*Leia uma quantidade indeterminada de duplas de valores inteiros X e Y. 
Escreva para cada X e Y uma mensagem que indique se estes valores foram digitados em ordem crescente ou decrescente.

A entrada contém vários casos de teste. Cada caso contém dois valores inteiros X e Y. A leitura deve ser encerrada ao ser fornecido valores iguais para X e Y.
Para cada caso de teste imprima “Crescente”, caso os valores tenham sido digitados na ordem crescente, caso contrário imprima a mensagem “Decrescente”.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split('\n');

for(let i = 0; i < input.length; i += 2) {
    const X = parseInt(input[i]);
    const Y = parseInt(input[i + 1]);
    
    if(X === Y) break;
    
    if(X < Y) {
        console.log('Crescente');
    } else {
        console.log('Decrescente');
    }
}

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

for(var i = 0; i < lines.length; i++) {
    var valores = lines[i].trim().split(' ');
    var X = parseInt(valores[0]);
    var Y = parseInt(valores[1]);
    
    if(X == Y) break;
    
    if(X < Y) {
        console.log('Crescente');
    } else {
        console.log('Decrescente');
    }
}
*/