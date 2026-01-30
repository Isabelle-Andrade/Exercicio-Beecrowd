/*Escreva um programa que repita a leitura de uma senha até que ela seja válida. 
Para cada leitura de senha incorreta informada, escrever a mensagem "Senha Invalida". 
Quando a senha for informada corretamente deve ser impressa a mensagem "Acesso Permitido" e o algoritmo encerrado. 
Considere que a senha correta é o valor 2002. 

A entrada é composta por vários casos de testes contendo valores inteiros.
Para cada valor lido mostre a mensagem correspondente à descrição do problema.*/

let senha;

while(true) {
    senha = Number(prompt("Digite a senha:"));
    
    if(senha === 2002) {
        
        document.writeIn("Acesso Permitido");
        break;
    } else {
        document.writeIn("Senha Invalida<br>");
    }
}

/*CÓDIGO BEECROWD
let lines = require('fs').readFileSync(0, 'utf8').trim().split('\n').map(Number);
let senhaCorreta = 2002;
let i = 0;

while (lines[i] != senhaCorreta) {
    console.log("Senha Invalida");
    i++;
}
console.log("Acesso Permitido");
*/