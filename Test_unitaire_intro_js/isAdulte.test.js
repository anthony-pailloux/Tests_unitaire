// Exercice 4 : tests sur une fonction booléenne
// toBe(true) et toBe(false) vérifient le comportement selon l'âge

const isAdulte = require("./isAdult");

describe("my function isAdulte", () => {
    // Majeur strictement : plus de 18 ans
    it("return true si > à 18", () => {
        expect(isAdulte(30)).toBe(true);
    })

    // Cas limite : exactement 18 ans = majeur
    it("return true si = à 18", () => {
        expect(isAdulte(18)).toBe(true);
    })

    // Mineur : moins de 18 ans
    it("return false si < à 18", () => {
        expect(isAdulte(14)).toBe(false);
    })
})
