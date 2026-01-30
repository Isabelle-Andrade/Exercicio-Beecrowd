/*Com base na tabela abaixo, escreva um programa que leia o código de um item e a quantidade deste item. A seguir, calcule e mostre o valor da conta a pagar.

O arquivo de entrada contém dois valores inteiros correspondentes ao código e à quantidade de um item conforme tabela acima.
O arquivo de saída deve conter a mensagem "Total: R$ " seguido pelo valor a ser pago, com 2 casas após o ponto decimal.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split('\n');
const codigo = parseInt(input[0]);
const quantidade = parseInt(input[1]);

let valor;

switch(codigo) {
    case 1: valor = 4.00; break;
    case 2: valor = 4.50; break;
    case 3: valor = 5.00; break;
    case 4: valor = 2.00; break;
    case 5: valor = 1.50; break;
}

const total = valor * quantidade;

console.log(`Total: R$ ${total.toFixed(2)}`);

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split(' ');
var codigo = parseInt(lines[0]);
var quantidade = parseInt(lines[1]);

var valor;
if(codigo == 1) valor = 4.00;
else if(codigo == 2) valor = 4.50;
else if(codigo == 3) valor = 5.00;
else if(codigo == 4) valor = 2.00;
else if(codigo == 5) valor = 1.50;

var total = valor * quantidade;

console.log('Total: R$ ' + total.toFixed(2));
*/