/*Escreva um programa que leia o número de um funcionário, seu número de horas trabalhadas, o valor que recebe por hora e calcula o salário desse funcionário. 
A seguir, mostre o número e o salário do funcionário, com duas casas decimais.

O arquivo de entrada contém 2 números inteiros e 1 número com duas casas decimais, representando o número, quantidade de horas trabalhadas 
e o valor que o funcionário recebe por hora trabalhada, respectivamente.
Imprima o número e o salário do funcionário, conforme exemplo fornecido, com um espaço em branco antes e depois da igualdade. 
No caso do salário, também deve haver um espaço em branco após o $.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split('\n');

const numero = parseInt(input[0]);
const horas = parseInt(input[1]);
const valorHora = parseFloat(input[2]);

const salario = horas * valorHora;

console.log(`NUMBER = ${numero}`);
console.log(`SALARY = U$ ${salario.toFixed(2)}`);

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

var numero = parseInt(lines[0]);
var horas = parseInt(lines[1]);
var valorHora = parseFloat(lines[2]);

var salario = horas * valorHora;

console.log('NUMBER = ' + numero);
console.log('SALARY = U$ ' + salario.toFixed(2));*/