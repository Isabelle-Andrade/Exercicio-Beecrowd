/*Leia dois valores inteiros, no caso para variáveis A e B. 
A seguir, calcule a soma entre elas e atribua à variável SOMA. 
A seguir escrever o valor desta variável.

O arquivo de entrada contém 2 valores inteiros.
Imprima a mensagem "SOMA" com todas as letras maiúsculas, com um espaço em branco antes e depois da igualdade seguido pelo valor correspondente à soma de A e B. 
Como todos os problemas, não esqueça de imprimir o fim de linha após o resultado, caso contrário, você receberá "Presentation Error".*/

let numA,numB,soma;
numA = Number(prompt("Digite um número inteiro:"));
numB = Number(prompt("Digite um  outro número inteiro:"));

soma = numA + numB;

/*CÓDIGO BEECROWD

let input = require("fs").readFileSync("/dev/stdin", "utf8");
let lines = input.split("\n");
let numA = Number(lines.shift());
let numB = Number(lines.shift());
let SOMA = numA + numB;
console.log("SOMA =", SOMA);
*/