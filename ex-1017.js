/*Joaozinho quer calcular e mostrar a quantidade de litros de combustível gastos em uma viagem, ao utilizar um automóvel que faz 12 KM/L. 

Para isso, ele gostaria que você o auxiliasse através de um simples programa. 
Para efetuar o cálculo, deve-se fornecer o tempo gasto na viagem (em horas) e a velocidade média durante a mesma (em km/h). 
Assim, pode-se obter distância percorrida e, em seguida, calcular quantos litros seriam necessários. Mostre o valor com 3 casas decimais após o ponto.
O arquivo de entrada contém dois inteiros. O primeiro é o tempo gasto na viagem (em horas) e o segundo é a velocidade média durante a mesma (em km/h).
Imprima a quantidade de litros necessária para realizar a viagem, com três dígitos após o ponto decimal*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split('\n');
const tempo = parseInt(input[0]);     
const velocidade = parseInt(input[1]); 

const distancia = tempo * velocidade;
const consumo = 12; 
const litros = distancia / consumo;

console.log(litros.toFixed(3));

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.trim().split('\n');
var tempo = parseInt(lines[0]);
var velocidade = parseInt(lines[1]);

var distancia = tempo * velocidade;
var consumo = 12;
var litros = distancia / consumo;

console.log(litros.toFixed(3));
*/