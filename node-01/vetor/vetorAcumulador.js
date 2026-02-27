// Exemplo 2 - Vetor acumulador: calculando a soma acumulada de um vetor

const input = require('readline-sync');
const TAM = 10;

let a = [];
let soma = 0;
let acumulador = [];

// Preenchendo o vetor 'a' com valores fornecidos pelo usuário
for (let i = 0; i < TAM; i++) {
  console.log(`Digite o ${i + 1}º valor do vetor a`);
  a[i] = input.questionInt();
}

// Calculando a soma acumulada
for (let i = 0; i < TAM; i++) {
  soma += a[i];
  acumulador[i] = soma;
}

// Exibindo o vetor original e o vetor com a soma acumulada
console.log("Vetor original: ", a.join(" "));

console.log(); // Nova linha após exibir o vetor original
console.log("Vetor com soma acumulada: ", acumulador.join(" ")); // Exibe o vetor acumulador como uma string separada por espaços

// O vetor acumulador é utilizado para armazenar a soma acumulada dos elementos de um vetor. No exemplo acima, o vetor 'a' é preenchido com valores fornecidos pelo usuário, e o vetor 'acumulador' armazena a soma acumulada desses valores.