// Exemplo 1 - Do While: Fatorial de um número
const input = require('readline-sync');

console.log("Digite um número");

let n = input.questionInt();
let i = n-1;
let fatorial = n;
		
do {
	fatorial = fatorial*i; 
	console.log(fatorial);
	i--;
} while (i>0);

console.log(`${n}! = ${fatorial}`);