// Exemplo 2 - For: Soma dos valores de 1 a N

const input = require('readline-sync');
let soma = 0;

console.log("Digite um número");
let n = input.questionInt();

for (let i = 1; i <= n; i++) {
    soma += i;
    console.log(soma);
}
console.log(`A soma dos valores de 1 a ${n} é ${soma}`);