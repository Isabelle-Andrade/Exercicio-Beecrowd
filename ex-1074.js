/*Leia um valor inteiro N. Este valor será a quantidade de valores que serão lidos em seguida. 
Para cada valor lido, mostre uma mensagem em inglês dizendo se este valor lido é par (EVEN), ímpar (ODD), positivo (POSITIVE) ou negativo (NEGATIVE).
 No caso do valor ser igual a zero (0), embora a descrição correta seja (EVEN NULL), pois por definição zero é par, seu programa deverá imprimir apenas NULL.

A primeira linha da entrada contém um valor inteiro N(N < 10000) que indica o número de casos de teste. Cada caso de teste a seguir é um valor inteiro X (-107 < X <107).
Para cada caso, imprima uma mensagem correspondente, de acordo com o exemplo abaixo. 
Todas as letras deverão ser maiúsculas e sempre deverá haver um espaço entre duas palavras impressas na mesma linha.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

let N = parseInt(input[0]);
let index = 1;

for(let i = 0; i < N; i++) {
    let X = parseInt(input[index++]);
    
    let resultado = [];
    
    // Verifica se é zero primeiro
    if(X === 0) {
        console.log("NULL");
        continue;
    }
    
    // Par ou ímpar
    if(X % 2 === 0) {
        resultado.push("EVEN");
    } else {
        resultado.push("ODD");
    }
    
    // Positivo ou negativo
    if(X > 0) {
        resultado.push("POSITIVE");
    } else {
        resultado.push("NEGATIVE");
    }
    
    console.log(resultado.join(" "));
}

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');
let N = parseInt(lines.shift());

for(let i = 0; i < N; i++) {
    let X = parseInt(lines.shift().trim());
    
    if(X === 0) {
        console.log("NULL");
        continue;
    }
    
    let resultado = [];
    
    if(X % 2 === 0) {
        resultado.push("EVEN");
    } else {
        resultado.push("ODD");
    }
    
    if(X > 0) {
        resultado.push("POSITIVE");
    } else {
        resultado.push("NEGATIVE");
    }
    
    console.log(resultado.join(" "));
}
*/