//Raíz - Exemplo 1: Fazendo a raiz quadrada de um número com valores pré-definidos
const input = require('readline-sync');
let num1 = 0;

console.log("Olá! Vamos calcular a raiz quadrada de um número.");
console.log("Digite um número: ");
num1 = input.questionFloat();

const resultado = num1 ** (1/2); //Também se pode usar a função 'Math.sqrt(num1)' para fazer a raiz quadrada

if (Number.isInteger(resultado)) {
  console.log(`A raiz do número ${num1} é ${resultado}`);
} else {
  console.log(`A raiz do número ${num1} é ${resultado.toFixed(3)}`);
}
