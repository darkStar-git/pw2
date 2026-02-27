//Operações Aritméticas - Exemplo 2: Adição de dois numeros com entrada do usuário

const input = require('readline-sync');
let num3=0, num4=0, resultado2=0

console.log("Digite o primeiro número: ");
num3 = parseInt(input.question());

console.log("Digite o segundo número: ");
num4 = parseInt(input.question()); 

resultado2 = num3 + num4;

console.log(`O resultado da adição é: ${resultado2}`);
