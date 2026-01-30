/*Leia um número inteiro que representa um código de DDD para discagem interurbana. 
Em seguida, informe à qual cidade o DDD pertence, considerando a tabela abaixo:
Se a entrada for qualquer outro DDD que não esteja presente na tabela acima, o programa deverá informar:
DDD nao cadastrado.

61    Brasília
71    Salvador
11    São Paulo
21    Rio de Janeiro
32    Juiz de Fora
19    Campinas
27    Vitoria
31    Belo Horizonte

A entrada consiste de um único valor inteiro.
Imprima o nome da cidade correspondente ao DDD existente na entrada. 
Imprima DDD nao cadastrado caso não existir DDD correspondente ao número digitado*/

var input = require('fs').readFileSync('stdin', 'utf8');
var lines = input.split('\n');

let DDD = parseInt(lines.shift().trim());

switch(DDD) {
    case 61: console.log("Brasilia"); break;
    case 71: console.log("Salvador"); break;
    case 11: console.log("Sao Paulo"); break;
    case 21: console.log("Rio de Janeiro"); break;
    case 32: console.log("Juiz de Fora"); break;
    case 19: console.log("Campinas"); break;
    case 27: console.log("Vitoria"); break;
    case 31: console.log("Belo Horizonte"); break;
    default: console.log("DDD nao cadastrado");
}

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

let DDD = parseInt(lines.shift().trim());

switch(DDD) {
    case 61: console.log("Brasilia"); break;
    case 71: console.log("Salvador"); break;
    case 11: console.log("Sao Paulo"); break;
    case 21: console.log("Rio de Janeiro"); break;
    case 32: console.log("Juiz de Fora"); break;
    case 19: console.log("Campinas"); break;
    case 27: console.log("Vitoria"); break;
    case 31: console.log("Belo Horizonte"); break;
    default: console.log("DDD nao cadastrado");
}
*/