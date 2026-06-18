// Exercice 3 : division avec gestion d'erreur
// Objectif : lancer une exception (throw) quand b vaut 0

function divide(a, b) {

    if (b === 0) {
        throw new Error("division par 0 impossible")
    }

    return a / b;
}

module.exports = divide;
