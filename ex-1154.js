/*Faça um algoritmo para ler um número indeterminado de dados, contendo cada um, a idade de um indivíduo. 
O último dado, que não entrará nos cálculos, contém o valor de idade negativa. 
Calcular e imprimir a idade média deste grupo de indivíduos.

A entrada contém um número indeterminado de inteiros. A entrada será encerrada quando um valor negativo for lido.
A saída contém um valor correspondente à média de idade dos indivíduos.
A média deve ser impressa com dois dígitos após o ponto decimal.*/

var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let soma = 0;
let count = 0;

for(let linha of lines) {
    let idade = parseInt(linha.trim());
    
    if(idade < 0) break;  // Para quando encontra negativo
    
    soma += idade;
    count++;
}

let media = soma / count;
console.log(media.toFixed(2));


/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');

let soma = 0;
let count = 0;

for(let linha of lines) {
    let idade = parseInt(linha.trim());
    
    if(idade < 0) break;
    
    soma += idade;
    count++;
}

let media = soma / count;
console.log(media.toFixed(2));

*/