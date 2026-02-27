// Operadores Relacionais - menor ou igual (<=)

const input = require('readline-sync');
let c = 10;

console.log("Olá. Vamos comparar dois números para ver se o primeiro é menor ou igual ao segundo.");
let d = input.questionInt("Digite um numero : ");

if (d <= c) {
    console.log(`Verdadeiro. ${d} é menor ou igual a ${c}`);
} else {
    console.log(`Falso. ${d} é maior que ${c}`);
}

// O operador relacional menor ou igual (<=) é utilizado para comparar dois valores. Ele retorna true se o valor à esquerda for menor ou igual ao valor à direita, e false caso contrário. No caso acima, se d for menor ou igual a c, a condição será verdadeira e a mensagem será exibida.