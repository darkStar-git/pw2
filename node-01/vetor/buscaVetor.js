let frutas = ["Maçã", "Banana", "Laranja"];
console.log(frutas)

// Busca
let busca = frutas.includes("Banana");
console.log("Existe Banana? " + busca);
console.log("Índice do valor buscado: " + frutas.indexOf("Banana"));

// O método 'includes()' é usado para verificar se um elemento existe em um array, retornando true ou false.
// O método 'indexOf()' retorna o índice do primeiro elemento encontrado no array ou -1 se não for encontrado.