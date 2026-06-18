//function pour un panier d'achat
function calculateShipping(count, day) {
    if (count < 0) {
        throw new Error("prix négatif");
    }

    if (count > 50) {
        return 0;
    }

    const dayOfWeek = new Date().getDay()
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        return 0;
    }

    return 5;
}

module.exports = calculateShipping;
//retourne 5 pour un panier de 30euros
//retourne 0 pour un panier de 60 euros peu importe le jour
//retourne 0 pour un panier de 30 un samedi 
//retourne un 0 pour un panier de 30 un dimanche 
//retourne un 0 pour exactement 51 euros (cas limite)
//retourne 5 pour exactement 50 euros ( cas limite 50 n'est pas supp a 50)
//leve une erreur pour un montant negative ( cas d'erreur )