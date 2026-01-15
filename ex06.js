// ex06.js

function sommePositifs(tab) {
	let total = [];
	let result = 0;

	for (let i = 0; i < tab.length; i++) {
		if (tab[i] > 0) {
			total.push(tab[i]);
		}
	}
	for (let j = 0; j < total.length; j++) {
		result = result + total[j];
	}
	return result;
}

console.log(sommePositifs([1, -2, 3, 4])); // Résultat attendu: 8
console.log(sommePositifs([-1, -5])); // Résultat attendu: 0
console.log(sommePositifs([0, 2, 10])); // Résultat attendu: 12
console.log(sommePositifs([0, 2, 10, 30000880])); // Résultat attendu: 30000892