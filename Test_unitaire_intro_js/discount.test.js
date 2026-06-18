const getDiscount = require("./discount");

describe("test promo", () => {
    it("promo10 : 100 devient 90", () => {
        expect(getDiscount("promo10", 100)).toBe(90);
    });

    it("promo20 : 100 devient 80", () => {
        expect(getDiscount("promo20", 100)).toBe(80);
    });

    // toThrow() vérifie qu'une exception est bien lancée (throw dans discount.js)
    // et optionnellement que le message correspond ("Code promo invalide")
    it("code invalide : erreur", () => {
        // On enveloppe l'appel dans une fonction fléchée () => ...
        // car toThrow() doit recevoir une fonction à exécuter, pas le résultat de getDiscount()
        // (sinon l'erreur serait levée avant que Jest puisse la capturer)
        expect(() => getDiscount("testErreur", 100)).toThrow("Code promo invalide");
    });
});
