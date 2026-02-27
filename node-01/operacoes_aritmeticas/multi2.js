//Exemplo 2 - Multiplicação: Se for maior que 100, é alto

const input = require('readline-sync');

console.log("Vamos multiplicar dois números. Se o resultado for maior que 100, é um resultado alto.\n");

let n1 = input.questionInt("Digite o primeiro numero: ");
let n2 = input.questionInt("Digite o segundo numero: ");
const resultado = n1 * n2;
if (resultado > 100) {
    console.log(`${resultado}, é resultado alto!`);
} else {
    console.log(`${resultado}, resultado baixo`);
}