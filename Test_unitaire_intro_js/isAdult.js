// Exercice 4 : logique métier (majorité)
// Objectif : tester des retours booléens (true / false) selon l'âge

function isAdulte(age) {
    if (age > 18) {
        return true;
    }
    if (age === 18) {
        return true;
    }
    return false;
}

module.exports = isAdulte
