/*Faça um programa que leia 5 valores inteiros. Conte quantos destes valores digitados são pares e mostre esta informação.

O arquivo de entrada contém 5 valores inteiros quaisquer.
Imprima a mensagem conforme o exemplo fornecido, indicando a quantidade de valores pares lidos.*/

let pares = 0;

for (let i = 0; i < 5; i++) {
    let numero = parseInt(prompt(`Digite o ${i+1}º número:`));
    if (numero % 2 === 0) {
        pares++;
    }
}

console.log(`Quantidade de valores pares: ${pares}`);

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let pares = 0;

for (let i = 0; i < 5; i++) {
    let numero = parseInt(lines[i]);
    if (numero % 2 === 0) {
        pares++;
    }
}

console.log(pares + " valores pares");
*/