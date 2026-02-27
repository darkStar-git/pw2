// Exemplo 1 - Switch Case: Verificador de dia de rodízio de veículos

const input = require('readline-sync');

console.log("Digite o número final da sua placa e eu direi seu dia de rodízio");
let digitoPlaca = input.questionInt();
		
switch(digitoPlaca) {
	case 1:
	case 2:
		console.log("Segunda-feira");
		break;
			
	case 3:
	case 4:
		console.log("Terça-feira");
		break;
			
	case 5:
	case 6:
		console.log("Quarta-feira");
		break;
			
	case 7:
	case 8:
		console.log("Quinta-feira");
		break;
			
	default:
		console.log("Sexta-feira");
}