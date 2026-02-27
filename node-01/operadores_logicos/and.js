// Operadores Lógicos - and (&&)

let idade = 18;
let possuiCarteira = true;

if (idade >= 18 && possuiCarteira) {
    console.log("Você pode dirigir!");
} else {
    console.log("Você não pode dirigir.");
}

// O opreador lógico and (&&) é utilizado para combinais duas ou mais consições, e só retorna true caso as duas condições forem verdadeiras. Se uma das condições for falsa, o resultado será falso. No exemplo acima, a pessoa só pode dirigir se tiver 18 anos ou mais e possuir carteira de motorista.