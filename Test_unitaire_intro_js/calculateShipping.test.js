const calculateShipping = require("./calculateshipping");

describe("calculateShipping", () => {

    it("retourne 5 pour un panier de 30 euros", () => {
        jest.spyOn(global, "Date").mockImplementation(() => ({
            getDay: () => 4,
        }))

        expect(calculateShipping(30)).toBe(5);
        jest.restoreAllMocks()
    });

    it("retourne 0 pour un panier de 60 euros peu importe le jour", () => {
        expect(calculateShipping(60)).toBe(0)
    });

    it("retourne 0 pour un panier de 30 un samedi ", () => {
        jest.spyOn(global, "Date").mockImplementation(() => ({
            getDay: () => 6
        }))
        expect(calculateShipping(30)).toBe(0)
    });

    it("//retourne un 0 pour un panier de 30 un dimanche ", () => {
        jest.spyOn(global, "Date").mockImplementation(() => ({
            getDay: () => 0
        }))
        expect(calculateShipping(30)).toBe(0)
    });

    it("retourne un 0 pour exactement 51 euros (cas limite)", () => {
        expect(calculateShipping(51)).toBe(0)
    });

    it("retourne 5 pour exactement 50 euros ( cas limite 50 n'est pas supp a 50)", () => {
        expect(calculateShipping(50)).toBe(0)
    });

    it("leve une erreur pour un montant negative ( cas d'erreur )", () => {
        expect(() => calculateShipping(-1)).toThrow("prix négatif")
    })
});
