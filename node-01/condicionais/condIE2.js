// Exemplo 2 - If Else: Verificador de idade para votar

const input = require('readline-sync');

console.log("Digite sua idade e eu direi se você pode votar");
let idade = input.questionInt();

if (idade >= 16) {
    console.log("Você pode votar!");
} else {
    console.log("Você não pode votar ainda.");
}