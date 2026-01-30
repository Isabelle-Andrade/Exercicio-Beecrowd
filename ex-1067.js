/*Leia um valor inteiro X (1 <= X <= 1000). Em seguida mostre os ímpares de 1 até X, um valor por linha, inclusive o X, se for o caso.

O arquivo de entrada contém 1 valor inteiro qualquer.
Imprima todos os valores ímpares de 1 até X, inclusive X, se for o caso.*/

const fs = require('fs');
const X = parseInt(fs.readFileSync(0, 'utf-8').trim());

for(let i = 1; i <= X; i += 2) {
    console.log(i);
}

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var X = parseInt(input.trim());

for(var i = 1; i <= X; i += 2) {
    console.log(i);
}
*/