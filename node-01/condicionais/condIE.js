// Exemplo 1 - If Simples: Verificador de aprovação

const input = require('readline-sync');

let resultado = input.questionFloat("Digite a nota do aluno: ");

if (resultado >= 7) {
    console.log("Aluno aprovado!");
}