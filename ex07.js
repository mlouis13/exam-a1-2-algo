// ex07.js

function compterMots(chaine) {
	let result = 0;
	
	return chaine.match(/\w+/g).length;

}

console.log(compterMots("bonjour")); // Résultat attendu: 1
console.log(compterMots("La vie est cool surtout quand on dev")); // Résultat attendu: 8
console.log(compterMots("La vie est cool surtout quand on dev lol")); // Résultat attendu: 8