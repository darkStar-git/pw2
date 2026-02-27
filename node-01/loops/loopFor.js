// Exemplo 1 - For: 

const input = require('readline-sync');

console.log("Programa de tabuada dinãmica \n");
let num1 = input.questionInt("Digite o numero base: ");
let num2 = input.questionInt("Digite o numero de linhas: ");

for (let i = 1; i <= num2; i++) {
	console.log(`${num1} x ${i} = ${num1 * i}`);
}
