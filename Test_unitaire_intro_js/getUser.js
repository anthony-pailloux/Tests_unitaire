// Exercice 5 : fonction qui retourne un objet (ou null)
// Objectif : tester des structures de données avec toEqual, toBeNull, toContain, etc.

function getUser(id) {
    // Pas d'id fourni → pas d'utilisateur
    if (!id) {
        return null;
    }

    // Utilisateur connu avec l'id 1
    if (id === 1) {
        return { nom: 'toto', age: 33, actif: true };
    }

    // Tout autre id renvoie un utilisateur par défaut (inactif)
    return { nom: 'tata', age: 44, actif: false };
}

module.exports = getUser;
