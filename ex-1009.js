/*Faça um programa que leia o nome de um vendedor, o seu salário fixo e o total de vendas efetuadas por ele no mês (em dinheiro). 
Sabendo que este vendedor ganha 15% de comissão sobre suas vendas efetuadas, informar o total a receber no final do mês, com duas casas decimais.

O arquivo de entrada contém um texto (primeiro nome do vendedor) e 2 valores de dupla precisão (double) com duas casas decimais, 
representando o salário fixo do vendedor e montante total das vendas efetuadas por este vendedor, respectivamente.
Imprima o total que o funcionário deverá receber, conforme exemplo fornecido.*/

var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

var nome = lines[0]; 
var salarioFixo = parseFloat(lines[1]);
var totalVendas = parseFloat(lines[2]);

var comissao = totalVendas * 0.15;
var totalAReceber = salarioFixo + comissao;

console.log("TOTAL = R$ " + totalAReceber.toFixed(2));

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

var nome = lines[0];
var salarioFixo = parseFloat(lines[1]);
var totalVendas = parseFloat(lines[2]);

var total = salarioFixo + (totalVendas * 0.15);

console.log("TOTAL = R$ " + total.toFixed(2));*/