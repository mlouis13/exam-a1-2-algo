// ex05.js

function dernierElement(tab) {
	let i = 0;
	i = tab.length - 1;
	if (tab[0] == undefined) {
		return null;
	} else return tab[i];
}

console.log(dernierElement([10, 20, 30])); // Résultat attendu: 30
console.log(dernierElement(["JS", "HTML"])); // Résultat attendu: "HTML"
console.log(dernierElement([])); // Résultat attendu: null
console.log(dernierElement(["JS", "HTML","neuille"])); // Résultat attendu: "neuille"
