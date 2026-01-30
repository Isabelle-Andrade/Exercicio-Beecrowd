/*Leia um valor inteiro entre 1 e 12, inclusive. Correspondente a este valor, deve ser apresentado 
como resposta o mês do ano por extenso, em inglês, com a primeira letra maiúscula.

A entrada contém um único valor inteiro.
Imprima por extenso o nome do mês correspondente ao número existente na entrada, com a primeira letra em maiúscula.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
const mes = parseInt(input);

const meses = [
    '', 'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

console.log(meses[mes]);

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var mes = parseInt(input);

var meses = [
    '', 'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

console.log(meses[mes]);
*/