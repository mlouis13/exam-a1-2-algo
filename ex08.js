// ex08.js

function compterChaine(tab) {
	let result = 0;
	for (let i = 0; i < tab.length; i++) {
		if(tab.find(String)){
            result + 1
        }
	}
    return result
}

console.log(compterChaine(["toto", 6, "tutu"])); // Résultat attendu: 2
console.log(compterChaine([4, false, "nunu"])); // Résultat attendu: 1
console.log(compterChaine([4, 6, 8])); // Résultat attendu: 0
