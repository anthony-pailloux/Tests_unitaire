// Exercice 2 : tests unitaires de multiply
// Reprendre la structure de add.test.js avec describe() pour regrouper les cas

const multiply = require("./multiply")

describe("ma fonction multiply()", () => {
    // Cas classique : deux nombres positifs
    it("retourne le produit de 2 nombres positifs", () => {
        expect(multiply(3, 5)).toBe(15);
    })

    // Propriété du zéro : tout nombre multiplié par 0 vaut 0
    it("produit l'un des 2 qui est à 0", () => {
        expect(multiply(0, 6)).toBe(0);
    })

    // Deux négatifs donnent un produit positif
    it("retourne le produit de 2 nombres negatifs", () => {
        expect(multiply(-3, -6)).toBe(18);
    })
})
