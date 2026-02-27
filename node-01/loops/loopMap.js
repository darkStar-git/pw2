// Loop Map: Dobrar os números de um array

let numeros = [2, 4, 6];// Iniciando uma array com valores definidos

let dobrados = numeros.map(numero => numero * 2); 

/*
O map cria uma nova array, sem sobrescrever a anterior, e para cada elemento da array original, ele aplica a função que passamos como argumento (neste caso, dobrar o número) e retorna o resultado na nova array.
E também vale ressaltar: Aqui, utilizamos Arrow function (=>), que é uma forma contraída de escrever funções.

Utilizando o método normal, o código ficaria assim:

let dobrados = numeros.map(function(numero) {
    return numero * 2;
})

*/

console.log("Números dobrados:", dobrados);