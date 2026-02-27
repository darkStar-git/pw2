// Exemplo 2 - Condicional While: programa com entrada do usuário (CVontagem de anos bissextos)

const input = require('readline-sync');
let anoInicial=0, anoFinal=0, anoAtual=0

console.log("Olá! Este programa irá contar anos bissextos entre o espaço de tempo definido.");
console.log("Digite o ano de início:");
anoInicial = input.questionInt();
		 
console.log("Digite o ano final:");
anoFinal = input.questionInt();
	 
console.log("Anos bissextos entre "+ anoInicial + " e " + anoFinal);
		 
anoAtual = anoInicial;
		 
while (anoAtual <= anoFinal) {
	if(anoAtual % 4 == 0) {
		console.log(anoAtual);
	}
	anoAtual++;
}