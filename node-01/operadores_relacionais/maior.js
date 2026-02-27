// Operadores - maior que (>): Comparador de valor

const input = require('readline-sync');
let c1 = 72;

console.log("Vamos brincar de adivinha:\n Se você disser um número maior que o meu, você ganha.");
let c2 = input.questionInt("Digite um numero inteiro: ");

if (c1 > c2) {
    console.log(`PARABENS, o número que eu pensei é menor que o seu! O valor era ${c1}`);
}

// o operador > compara se o valor à esquerda é maior que o valor à direita. Se c1 for maior que c2, a condição será verdadeira e a mensagem de parabéns será exibida. Caso contrário, nada acontecerá.