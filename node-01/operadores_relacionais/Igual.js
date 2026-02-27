// Operadores - Igual: Comparador de valor

const input = require('readline-sync');
let c1 = 72;

console.log("Vamos verificar se sua sorte tá em dia! \n Se você adivinhar o número que eu estou pensando, você ganha.");
let c2 = input.questionInt("Digite um numero inteiro: ");

if (c1 == c2) {
    console.log("Os números são iguais! PARABENS, você acertou :D");
} else {
    console.log(`que pena, os números são diferentes...\n o valor era ${c1}`);
}

// O operador == compara apenas o valor, ou seja, se c1 e c2 forem ambos 72, mesmo que sejam de tipos diferentes (ex: "5" e 5), o resultado será true.