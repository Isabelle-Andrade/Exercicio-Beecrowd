/*Faça um programa que leia 6 valores. Estes valores serão somente negativos ou positivos (desconsidere os valores nulos). 
A seguir, mostre a quantidade de valores positivos digitados.

Seis valores, negativos e/ou positivos.
Imprima uma mensagem dizendo quantos valores positivos foram lidos.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split('\n');

let positivos = 0;

for(let i = 0; i < 6; i++) {
    const valor = parseFloat(input[i]);
    
    if(valor > 0) {
        positivos++;
    }
}

console.log(positivos + ' valores positivos');

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

var positivos = 0;

for(var i = 0; i < 6; i++) {
    var valor = parseFloat(lines[i]);
    
    if(valor > 0) {
        positivos++;
    }
}

console.log(positivos + ' valores positivos');
*/