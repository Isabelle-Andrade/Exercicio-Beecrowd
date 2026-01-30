/*Leia um valor inteiro correspondente à idade de uma pessoa em dias e informe-a em anos, meses e dias
Obs.: apenas para facilitar o cálculo, considere todo ano com 365 dias e todo mês com 30 dias. 
Nos casos de teste nunca haverá uma situação que permite 12 meses e alguns dias, como 360, 363 ou 364. 
Este é apenas um exercício com objetivo de testar raciocínio matemático simples.

O arquivo de entrada contém um valor inteiro.
Imprima a saída conforme exemplo fornecido.*/

const fs = require('fs');
const dias = parseInt(fs.readFileSync(0, 'utf-8').trim());

const anos = Math.floor(dias / 365);
const meses = Math.floor((dias % 365) / 30);
const diasRestantes = dias % 30;

console.log(anos + ' ano(s)');
console.log(meses + ' mes(es)');
console.log(diasRestantes + ' dia(s)');

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var dias = parseInt(input.trim());

var anos = Math.floor(dias / 365);
dias = dias % 365;
var meses = Math.floor(dias / 30);
dias = dias % 30;

console.log(anos + ' ano(s)');
console.log(meses + ' mes(es)');
console.log(dias + ' dia(s)');
*/