// Exemplo 3 - If Else: Conversor de fahrenheit para Celsius

const input = require('readline-sync');

console.log("Digite a temperatura em fahrenheit: ");
let fh = input.questionFloat();
		
let celsius = ((fh-32)*5)/9;
		
console.log(`${celsius.toFixed(2)}°C`);
		
if (celsius < 0) {
	console.log("Frio extremo");
} else if(celsius >= 0 && celsius < 10) {
	console.log("Frio");
} else if(celsius > 10 && celsius < 20) {
	console.log("Frio moderado");
} else if(celsius >= 20 && celsius <= 24) {
	console.log("Clima ameno");
} else {
	console.log("Calor");
}