//Exemplo 2 - Operação Aritmética: Divisão de dois números com entrada do usuário (Cálculo do IMC)

const input = require('readline-sync');
let peso=0, altura=0, imc=0;

console.log("Diga-me seu peso: ");
peso = input.questionFloat();

console.log("Diga-me sua altura: ");
altura = input.questionFloat();

imc = peso/((altura/100)*(altura/100));
console.log(`Seu IMC é: ${imc.toFixed(2)}`);
