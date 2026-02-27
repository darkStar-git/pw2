//Operações Aritméticas - Subtração de dois numeros com entrada do usuário (cálculo de idade)

const input = require('readline-sync');
let anoNasc=0, anoAtual=0, idade=0

console.log("Digite o ano de nascimento: ");
anoNasc = parseInt(input.question());

console.log("Digite o ano atual: ");
anoAtual = parseInt(input.question());

idade = anoAtual - anoNasc;

console.log(`A idade é: ${idade}`);
