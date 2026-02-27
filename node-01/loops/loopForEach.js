// Loop For Each: exibindo cada valor de um array

var numeros = [1, 2, 3, 4];

// Utilizando uma Arrow Function para iterar sobre cada elemento do array e exibir seu valor e índice
numeros.forEach((numero, i) => {
    console.log(`Indice: ${i}: ${numero}`);
});