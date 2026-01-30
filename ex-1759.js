/*Papai Noel está brincando com seus duendes para entretê-los durante a véspera do Natal. 
A brincadeira consiste nos elfos escreverem números em pedaços de papel e colocarem no gorro do Papai Noel. 
Após todos terminarem de colocar os números Noel sorteia um papel e aquele número representa quantos "Ho" o Noel deve falar.
Seu trabalho é ajudar o Papai Noel montando um problema que mostre todos os "Ho" que ele deve falar dado o número sorteado.

A entrada é composta por um único inteiro N (0 < N ≤ 106) representando quantos "Ho" serão falados por Noel.
A saída é composta por todos "Ho" que Papai Noel deve falar separados por um espaço. Após o último "Ho" deve ser apresentado um "!" encerrando o programa.*/

const fs = require('fs');
const N = parseInt(fs.readFileSync(0, 'utf-8').trim());

let hos = '';
for(let i = 0; i < N; i++) {
    hos += 'Ho ';
}
console.log(hos.trim() + '!');

/*CÓDIGO BEECROWD 
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var N = parseInt(input.trim());

var ho = '';
for(var i = 0; i < N; i++) {
    ho += 'Ho ';
}
console.log(ho.trim() + '!');
*/