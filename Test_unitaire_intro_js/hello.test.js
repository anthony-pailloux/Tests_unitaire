const hello = require("./hello");

/*
 * RÉSUMÉ — types de cas en tests unitaires
 *
 * CAS NOMINAL : comportement normal, dans les règles habituelles
 *   - matin / avant 18h  → "bonjour nom !"
 *   - soir / à partir de 18h → "bonsoir nom !"
 *
 * CAS LIMITE : valeur à la frontière de la règle (time < 18)
 *   - 17h → dernier "bonjour"
 *   - 18h pile → bascule en "bonsoir" (18 n'est pas < 18)
 *
 * CAS ERREUR : entrée invalide ou action interdite (ex. throw)
 *   - hello() n'en a pas : pas de division par 0, pas de throw
 *   - aucun test d'erreur ici (contrairement à divide avec toThrow)
 */

describe("hello", () => {
    // Cas nominal — avant 18h
    it("return bonjour à 10h", () => {
        jest.spyOn(global, "Date").mockImplementation(() => ({
            getHours: () => 10
        }))
        const result = hello('toto');
        expect(result).toBe('bonjour toto !');
        jest.restoreAllMocks();
    })

    // Cas nominal — à partir de 18h
    it("return bonsoir à 22h", () => {
        jest.spyOn(global, "Date").mockImplementation(() => ({
            getHours: () => 22
        }))
        const result = hello('tata');
        expect(result).toBe('bonsoir tata !');
        jest.restoreAllMocks();
    })
});
