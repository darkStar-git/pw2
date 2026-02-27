// Exemplo 2 - Do While: Sequência de Fibonacci

const input = require('readline-sync');
let i = 1;
let t1 = 0;
let t2 = 1;
let prox = 0;

console.log("Digite a quantidade de termos a serem sequenciados");
let q = input.questionInt();

do {
	prox = t1 + t2;
	t1 = t2;
	t2 = prox;
	console.log(prox);
	i++;
} while (i <= q);