// Exercice 1 : introduction aux tests Jest
// Découverte de it(), expect() et toBe()

// Récupère le fichier add
const add = require('./add');

/*
 * it() ou test() définit un test précis avec 2 arguments :
 * 1er = une phrase qui décrit ce que l'on va tester
 * 2ème = la fonction qui contient le test (fléchée ou classique)
 */

it("retourne bien la somme de 2 nombres", () => {

    const a = 52;
    const b = 48;
    const result = add(a, b);

    // expect(valeur).toBe(résultat attendu) vérifie l'égalité stricte
    expect(result).toBe(100);
})

/*
 * describe() permet de regrouper plusieurs tests d'une même fonction
 * - Utiliser describe pour cet exercice
 * - Trouver au moins deux autres cas à tester sur add
 */
describe("My function add()", () => {

    // Deux nombres positifs
    it("retourne la somme de 2 nombres positif", () => {
        expect(add(2, 3)).toBe(5);
    })

    // Un des opérandes vaut 0
    it("un des 2 nombres qui est à 0", () => {
        expect(add(0, 5)).toBe(5);
    })

    // Deux nombres négatifs
    it("2 nombres negatif", () => {
        expect(add(-2, -3)).toBe(-5);
    })

    // Un positif et un négatif
    it("1 positif 1 negatif", () => {
        expect(add(10, -5)).toBe(5);
    })
})
