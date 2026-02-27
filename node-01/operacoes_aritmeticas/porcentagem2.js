//Exemplo 2 - Resto: Programa de verificação de número par ou ímpar (com entrada do usuário)

const input = require('readline-sync');
let numero=0;

console.log("Digite um número inteiro: ");
numero = input.questionInt();

if (numero % 2 == 0) {
    console.log(`O número ${numero} é par.`);
} else {
    console.log(`O número ${numero} é ímpar.`);
}
