/*Leia um valor inteiro X. Em seguida apresente os 6 valores ímpares consecutivos a partir de X, um valor por linha, inclusive o X ser for o caso.

A entrada será um valor inteiro positivo.
A saída será uma sequência de seis números ímpares.*/

const fs = require('fs');
const X = parseInt(fs.readFileSync(0, 'utf-8').trim());

let numero = X;
for(let i = 0; i < 6; i++) {
    if(numero % 2 === 0) numero++;  // Se par, pula pro próximo ímpar
    console.log(numero);
    numero += 2;  // Próximo ímpar
}

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var X = parseInt(input.trim());

var numero = X;
for(var i = 0; i < 6; i++) {
    if(numero % 2 == 0) numero++;
    console.log(numero);
    numero += 2;
}
*/