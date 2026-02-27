let frutas = ["Maçã", "Banana", "Laranja"];
console.log(frutas)

// Remoção
let indice = frutas.indexOf("Maçã");
if (indice !== -1) {
    frutas.splice(indice, 1); // 'splice()' é um método que remove elementos de um array em um índice específico.
}

console.log("Após remoção:", frutas);