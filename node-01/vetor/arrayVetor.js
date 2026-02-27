// Exemplo 1 - Vetor: Soma de duas arrays com valores fornecidos pelo usuário

const input = require('readline-sync');

const TAM = 5; // tamanho fixo do vetor
let a = new Array(TAM);
let b = new Array(TAM);
let c = new Array(TAM);

// preenchendo o vetor A com entrada do usuário
for (let i = 0; i < TAM; i++) {
  console.log(`Digite o ${i + 1}º valor do vetor A:`);
  a[i] = input.questionInt();
}

// preenchendo o vetor B com entrada do usuário
for (let i = 0; i < TAM; i++) {
  console.log(`Digite o ${i + 1}º valor do vetor B:`);
  b[i] = input.questionInt();
}

// somando os vetores
for (let i = 0; i < TAM; i++) {
  c[i] = a[i] + b[i];
}

// exibindo resultados
process.stdout.write("Array A =");
for (let i = 0; i < TAM; i++) {
  process.stdout.write(" " + a[i]);
}
console.log("");
 
process.stdout.write("Array B =");
for (let i = 0; i < TAM; i++) {
  process.stdout.write(" " + b[i]);
}
console.log("");
 
process.stdout.write("Array C =");
for (let i = 0; i < TAM; i++) {
  process.stdout.write(" " + c[i]);
}
console.log("");
