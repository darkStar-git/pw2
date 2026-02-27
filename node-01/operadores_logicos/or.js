// Operadores Lógicos - or (||)

let idade = 16;
let possuiAutorizacao = true;

if (idade >= 18 || possuiAutorizacao) {
    console.log("Você pode entrar!");
} else {
    console.log("Você não pode entrar.");
}

// O operador lógico or (||) é utilizado para combinar duas ou mais condições, e retorna true se pelo menos uma das condições for verdadeira. Se todas as condições forem falsas, o resultado será falso. No exemplo, a pessoa tem menos de 16 anos, mas como tem autorização, ela pode entrar.