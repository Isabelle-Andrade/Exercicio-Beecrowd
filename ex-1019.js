/*Leia um valor inteiro, que é o tempo de duração em segundos de um determinado evento em uma fábrica, e informe-o expresso no formato horas:minutos:segundos.

O arquivo de entrada contém um valor inteiro N.
Imprima o tempo lido no arquivo de entrada (segundos), convertido para horas:minutos:segundos, conforme exemplo fornecido.*/

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim();
const segundos = parseInt(input, 10);

const horas = Math.floor(segundos / 3600);
const minutos = Math.floor((segundos % 3600) / 60);
const segs = segundos % 60;

console.log(`${horas}:${minutos.toString().padStart(2, '0')}:${segs.toString().padStart(2, '0')}`);

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var segundos = parseInt(input);

var horas = Math.floor(segundos / 3600);
var minutos = Math.floor((segundos % 3600) / 60);
var segs = segundos % 60;

console.log(horas + ':' + minutos + ':' + segs);
*/