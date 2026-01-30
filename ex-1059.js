/*Faça um programa que mostre os números pares entre 1 e 100, inclusive.

Neste problema extremamente simples de repetição não há entrada.
Imprima todos os números pares entre 1 e 100, inclusive se for o caso, um em cada linha.*/

let i = 1;

while (i<=100){
    if(i % 2 == 0){
        console.log(i);
    }
    i++;
}

/*VERSÃO BEECROWD

let i = 1;
while (i <= 100) {
    if (i % 2 === 0) {
        console.log(i);
    }
    i++;
}

*/