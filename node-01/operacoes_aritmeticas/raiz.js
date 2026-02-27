//Raíz - Exemplo 1: Fazendo a raiz quadrada de um número com valores pré-definidos

let num1 = 225,
  resultado = 0;

resultado = num1 ** (1/2); //Também se pode usar a função 'Math.sqrt(num1)' para fazer a raiz quadrada

console.log("Raiz quadrada de um número\n");
console.log(`Número: ${num1}`);

if (Number.isInteger(resultado)) {
  console.log(`O resultado da raiz quadrada é: ${resultado}`);
} else {
  console.log(`O resultado da raiz quadrada é: ${resultado.toFixed(3)}`);
}
