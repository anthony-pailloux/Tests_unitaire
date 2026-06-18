// Exercice 3 : tester une fonction qui peut lever une erreur
// toThrow() vérifie qu'une exception est bien lancée avec le bon message

const divide = require("./divide")

describe("my function divide", () => {
    // Cas nominal : la division renvoie le bon résultat
    it("division simple", () => {
        expect(divide(10, 2)).toBe(5)
    })

    // Cas limite : on enveloppe l'appel dans une fonction fléchée
    // car expect().toThrow() doit recevoir une fonction, pas le résultat de divide()
    it("erreur division par 0", () => {
        expect(() => { divide(10, 0) }).toThrow("division par 0 impossible")
    })
})
