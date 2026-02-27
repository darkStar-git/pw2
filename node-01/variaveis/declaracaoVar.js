// Declaração de variáveis - var

// Declarar variáveis com var não é encorajado, pois tem escopo de função, o que pode ocasionar comportamentos inesperados, principalmente em loops ou blocos de código.
// Declarar uuma variável com var permite que ela seja sobrescrita e redeclarada, o que pode levar a bugs difíceis de rastrear.

var nome = "Carlos";
var nome = "Maria"; // Sobrescreve a variável nome
var idade = 25;
var ativo = true;

console.log("Nome: " + nome);
console.log("Idade: " + idade);
console.log("Ativo: " + ativo);