// ex10.js

function filtrerDoublon(tab) {
	let doublons = [];
	let result = [];
	for (let i = 0; i < tab.length; i++) {
		if (tab[i] != doublons[j]) {
			doublons.push(tab[i]);
		}
		for (let j = 0; j < doublons.length; j++) {
			if (doublons[j] != tab[i]) {
                result.push(doublons[j])
			}
		}

		return doublons;
	}
}

console.log(filtrerDoublon([1, 2, 3])); // Résultat attendu: [1]
console.log(filtrerDoublon([1, 1, 2, 2, 3])); // Résultat attendu: [1, 2]
console.log(filtrerDoublon([1, 1, 4, 3, 4, 2])); // Résultat attendu: [1, 4]
console.log(filtrerDoublon([0, 0, 16, 25, 24, 16, 24, 2, 16, 4])); // Résultat attendu: [0, 16, 24]
