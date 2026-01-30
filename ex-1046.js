/*Leia a hora inicial e a hora final de um jogo. 
A seguir calcule a duração do jogo, sabendo que o mesmo pode começar em um dia e terminar em outro, 
tendo uma duração mínima de 1 hora e máxima de 24 horas.

A entrada contém dois valores inteiros representando a hora de início e a hora de fim do jogo.
Apresente a duração do jogo.*/

const horaInicial = 16;
const horaFinal = 2;

let duracao;

if (horaInicial < horaFinal) {
 
    duracao = horaFinal - horaInicial;
} else {
   duracao = 24 - horaInicial + horaFinal;
}

console.log(`O JOGO DUROU ${duracao} HORA(S)`);

/*CÓDIGO BEECROWD
var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split(' ');

// Converte as entradas para números inteiros
const horaInicial = parseInt(lines[0]);
const horaFinal = parseInt(lines[1]);

let duracao;

if (horaInicial < horaFinal) {
    // Caso o jogo termine no mesmo dia
    duracao = horaFinal - horaInicial;
} else {
    // Caso termine no dia seguinte ou dure 24h
    duracao = (24 - horaInicial) + horaFinal;
}

console.log(`O JOGO DUROU ${duracao} HORA(S)`);
*/