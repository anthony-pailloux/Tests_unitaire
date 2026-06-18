// Exercice 5 : matchers Jest avancés sur des objets
// toEqual    → compare tout l'objet
// toBe       → compare une valeur primitive (âge, actif)
// toBeNull   → vérifie null
// toContain  → vérifie une sous-chaîne dans le nom
// toBeGreaterThan → compare un nombre

const getUser = require("./getUser");

describe("my function getUser", () => {

    // toEqual : égalité profonde de l'objet entier
    it("return le bon objet de l'id 1", () => {
        expect(getUser(1)).toEqual({ nom: 'toto', age: 33, actif: true })
    });

    // toBe : accéder à une propriété et tester sa valeur
    it("return age d'un user precis", () => {
        expect(getUser(1).age).toBe(33)
    })

    // toBeNull : cas où la fonction ne reçoit pas d'id
    it("return null si aucun id", () => {
        expect(getUser()).toBeNull()
    });

    // toBe sur une propriété booléenne
    it("return user actif pour l'id 1", () => {
        expect(getUser(1).actif).toBe(true)
    });

    // Autre id → utilisateur inactif
    it("return user inactif pour autre id", () => {
        expect(getUser(23).actif).toBe(false)
    });

    // toContain : le nom contient la chaîne "to"
    it("nom comporte to", () => {
        expect(getUser(1).nom).toContain('to')
    });

    // toBeGreaterThan : vérifier qu'un nombre est supérieur à une valeur
    it("return un user majeur", () => {
        expect(getUser(1).age).toBeGreaterThan(17)
    });
})
