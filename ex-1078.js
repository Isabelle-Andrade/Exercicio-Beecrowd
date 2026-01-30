/*Leia 1 valor inteiro N (2 < N < 1000). A seguir, mostre a tabuada de N:      
1 x N = N      2 x N = 2N        ...       10 x N = 10N

A entrada contém um valor inteiro N (2 < N < 1000).
Imprima a tabuada de N, conforme o exemplo fornecido.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
const N = parseInt(input);

for(let i = 1; i <= 10; i++) {
    console.log(`${i} x ${N} = ${i * N}`);
}

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var N = parseInt(input);

for(var i = 1; i <= 10; i++) {
    console.log(i + ' x ' + N + ' = ' + (i * N));
}
*/