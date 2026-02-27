// Operadores - Igual: Comparador de valor

const input = require('readline-sync');
let c1 = 72;

console.log("Vamos brincar de adivinha:\n Se você acertar o numero que eu estou pensando, você perde.");
let c2 = input.questionInt("Digite um numero inteiro: ");

if (c1 != c2) {
    console.log(`PARABENS, os números são diferentes! \n o valor era ${c1}`)
} else {
    console.log("Os números são iguais! Que pena, você acertou :(");
}
