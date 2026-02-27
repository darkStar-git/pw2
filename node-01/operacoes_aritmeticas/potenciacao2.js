//Potenciação - Exemplo 2: Potenciação utilizando entradas externas

const input = require('readline-sync');
let num1=0, num2=0;

console.log("Olá! Vamos calcular a potenciação de um número.");
num1 = input.questionFloat("Digite a base: ");

num2 = input.questionFloat("Digite o expoente: ");

console.log(`O resultado da potenciação é: ${num1 ** num2}`);
