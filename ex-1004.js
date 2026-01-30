/*Leia dois valores inteiros. 
A seguir, calcule o produto entre estes dois valores e atribua esta operação à variável PROD. 
A seguir mostre a variável PROD com mensagem correspondente.   

O arquivo de entrada contém 2 valores inteiros.
Imprima a mensagem "PROD" e a variável PROD conforme exemplo abaixo, com um espaço em branco antes e depois da igualdade. Não esqueça de imprimir o fim de linha após o produto, caso contrário seu programa apresentará a mensagem: “Presentation Error”.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split('\n');
const A = parseInt(input[0]);
const B = parseInt(input[1]);

const PROD = A * B;

console.log(`PROD = ${PROD}`);

/*CÓDIGO BEECROWD

var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');
var A = parseInt(lines[0]);
var B = parseInt(lines[1]);

var PROD = A * B;

console.log('PROD = ' + PROD); */