/*Leia 6 valores. Em seguida, mostre quantos destes valores digitados foram positivos. 
Na próxima linha, deve-se mostrar a média de todos os valores positivos digitados, com um dígito após o ponto decimal.

A entrada contém 6 números que podem ser valores inteiros ou de ponto flutuante. Pelo menos um destes números será positivo.
O primeiro valor de saída é a quantidade de valores positivos. A próxima linha deve mostrar a média dos valores positivos digitados.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split('\n');

let positivos = 0;
let somaPositivos = 0;

for(let i = 0; i < 6; i++) {
    const valor = parseFloat(input[i]);
    
    if(valor > 0) {
        positivos++;
        somaPositivos += valor;
    }
}

console.log(positivos);
console.log((somaPositivos / positivos).toFixed(1));

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

var positivos = 0;
var soma = 0;

for(var i = 0; i < 6; i++) {
    var num = parseFloat(lines[i]);
    if(num > 0) {
        positivos++;
        soma += num;
    }
}

console.log(positivos + " valores positivos");
console.log((soma / positivos).toFixed(1));
*/