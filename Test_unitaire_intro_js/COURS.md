# Introduction aux tests unitaires avec Jest

Cours du dossier **`Test_unitaire_intro_js`** : de l'installation des dépendances au code final.  
Stack : **npm** + **Jest** + **Node.js**.

> **Prérequis :** avoir terminé `Test_unitaire_intro/COURS.md` (premier test Jest).  
> **Parcours PHP :** voir `Test_unitaire_php/COURS.md`.

---

## 1. C'est quoi un test unitaire ?

Un **test unitaire** vérifie qu'une **petite unité de code** (souvent une fonction) se comporte comme prévu.

```
Code à tester          Test
─────────────          ────
add.js          →      add.test.js
fonction add()         "add(2, 3) doit donner 5"
```

**Pourquoi tester ?**
- Détecter les bugs tôt
- Documenter le comportement attendu
- Modifier le code sans peur (les tests alertent si quelque chose casse)

**Règle d'or :** on teste le **comportement** (entrée → sortie), pas l'implémentation interne.

---

## 2. Jest — c'est quoi ?

**Jest** est un framework de test JavaScript créé par Meta. Il permet d'écrire, lancer et afficher des tests unitaires sans configuration complexe.

- **Zéro config** : Jest trouve automatiquement les fichiers `*.test.js`
- **Syntaxe simple** : `describe`, `it`, `expect`
- **Messages clairs** : affiche « attendu » vs « reçu » en cas d'échec
- **Intégré à Node.js** : `require()` + `module.exports`

**Alternatives** (pour info) : Mocha, Vitest, Jasmine.

---

## 3. Mise en place — installation des dépendances

### Les fichiers du projet

| Fichier / dossier | Rôle |
|-------------------|------|
| `package.json` | Fiche d'identité + dépendances + scripts |
| `package-lock.json` | Versions verrouillées (généré par npm) |
| `node_modules/` | Packages installés — ne pas modifier à la main |
| `*.js` | Code source |
| `*.test.js` | Fichiers de tests lus par Jest |

### Installation depuis zéro

```bash
mkdir Test_unitaire_intro_js
cd Test_unitaire_intro_js

npm init -y
npm install jest --save-dev
```

Ajouter dans `package.json` :

```json
"scripts": {
  "test": "jest"
}
```

### `package.json` final de ce projet

```json
{
  "name": "test_unitaire_intro",
  "version": "1.0.0",
  "scripts": {
    "test": "jest"
  },
  "devDependencies": {
    "jest": "^30.4.2"
  }
}
```

### `devDependencies` vs `dependencies`

| Type | Usage |
|------|--------|
| `dependencies` | Packages pour **faire tourner** l'app en production |
| `devDependencies` | Packages pour le **développement** (tests, outils) |

### Convention de nommage

- Source : `add.js`
- Test : `add.test.js` (ou `add.spec.js`)
- Exception : `isAdult.js` testé par `isAdulte.test.js` (nom de fonction ≠ nom de fichier)

### Pas de `jest.config.js`

Réglages par défaut suffisants : environnement Node.js, fichiers `*.test.js` à la racine.

### Récupérer le projet

```bash
npm install
npm test
```

---

## 4. Lancer les tests

```bash
npm test                  # tous les tests
npm test -- add           # uniquement add.test.js
npm test -- discount      # uniquement discount.test.js
npx jest                  # sans passer par le script
```

**Résultat actuel du projet :**

```
Test Suites: 8 passed, 8 total
Tests:       32 passed, 32 total
```

| Symbole | Signification |
|---------|---------------|
| ✓ vert | Test réussi |
| ✗ rouge | Test échoué — **Expected** vs **Received** |

---

## 5. Anatomie d'un test Jest

```javascript
const maFonction = require("./monFichier");

it("décrit ce qu'on teste", () => {
    const result = maFonction(entree);
    expect(result).toBe(valeurAttendue);
});
```

| Mot-clé | Rôle |
|---------|------|
| `require()` | Importe la fonction |
| `it()` / `test()` | Définit **un** test |
| `describe()` | Regroupe plusieurs tests |
| `expect(valeur)` | « Je vérifie cette valeur » |
| `.toBe(x)` | Égalité stricte (`===`) |
| `module.exports` | Exporte la fonction |

---

## 6. Les 3 types de cas à tester

| Type | Définition | Exemple |
|------|------------|---------|
| **Nominal** | Comportement normal | `add(2, 3)` → `5` |
| **Limite** | Frontière d'une règle | `isAdulte(18)`, panier = 50 € |
| **Erreur** | Entrée invalide | `divide(10, 0)` → throw |

---

## Chapitre 1 — `add`

**Fichiers :** `add.js` / `add.test.js`  
**Concepts :** `it`, `expect`, `toBe`, `describe`

### Code source final — `add.js`

```javascript
function add(a, b) {
    return a + b
}

module.exports = add;
```

### Code test final — `add.test.js`

```javascript
const add = require('./add');

it("retourne bien la somme de 2 nombres", () => {
    const a = 52;
    const b = 48;
    const result = add(a, b);
    expect(result).toBe(100);
})

describe("My function add()", () => {
    it("retourne la somme de 2 nombres positif", () => {
        expect(add(2, 3)).toBe(5);
    })

    it("un des 2 nombres qui est à 0", () => {
        expect(add(0, 5)).toBe(5);
    })

    it("2 nombres negatif", () => {
        expect(add(-2, -3)).toBe(-5);
    })

    it("1 positif 1 negatif", () => {
        expect(add(10, -5)).toBe(5);
    })
})
```

---

## Chapitre 2 — `multiply`

**Fichiers :** `multiply.js` / `multiply.test.js`  
**Concepts :** répéter la structure avec `describe`

### Code source final — `multiply.js`

```javascript
function multiply(a, b) {
    return a * b;
}

module.exports = multiply;
```

### Code test final — `multiply.test.js`

```javascript
const multiply = require("./multiply")

describe("ma fonction multiply()", () => {
    it("retourne le produit de 2 nombres positifs", () => {
        expect(multiply(3, 5)).toBe(15);
    })

    it("produit l'un des 2 qui est à 0", () => {
        expect(multiply(0, 6)).toBe(0);
    })

    it("retourne le produit de 2 nombres negatifs", () => {
        expect(multiply(-3, -6)).toBe(18);
    })
})
```

---

## Chapitre 3 — `divide`

**Fichiers :** `divide.js` / `divide.test.js`  
**Concepts :** `toThrow`, cas erreur

### Code source final — `divide.js`

```javascript
function divide(a, b) {
    if (b === 0) {
        throw new Error("division par 0 impossible")
    }
    return a / b;
}

module.exports = divide;
```

### Code test final — `divide.test.js`

```javascript
const divide = require("./divide")

describe("my function divide", () => {
    it("division simple", () => {
        expect(divide(10, 2)).toBe(5)
    })

    it("erreur division par 0", () => {
        expect(() => { divide(10, 0) }).toThrow("division par 0 impossible")
    })
})
```

**Règle `toThrow` :** envelopper l'appel dans une fonction fléchée — `expect(() => fn()).toThrow(...)`.

---

## Chapitre 4 — `isAdulte`

**Fichiers :** `isAdult.js` / `isAdulte.test.js`  
**Concepts :** booléens, cas limite (18 ans)

### Code source final — `isAdult.js`

```javascript
function isAdulte(age) {
    if (age > 18) {
        return true;
    }
    if (age === 18) {
        return true;
    }
    return false;
}

module.exports = isAdulte
```

### Code test final — `isAdulte.test.js`

```javascript
const isAdulte = require("./isAdult");

describe("my function isAdulte", () => {
    it("return true si > à 18", () => {
        expect(isAdulte(30)).toBe(true);
    })

    it("return true si = à 18", () => {
        expect(isAdulte(18)).toBe(true);
    })

    it("return false si < à 18", () => {
        expect(isAdulte(14)).toBe(false);
    })
})
```

---

## Chapitre 5 — `getUser`

**Fichiers :** `getUser.js` / `getUser.test.js`  
**Concepts :** `toEqual`, `toBeNull`, `toContain`, `toBeGreaterThan`

### Code source final — `getUser.js`

```javascript
function getUser(id) {
    if (!id) {
        return null;
    }
    if (id === 1) {
        return { nom: 'toto', age: 33, actif: true };
    }
    return { nom: 'tata', age: 44, actif: false };
}

module.exports = getUser;
```

### Code test final — `getUser.test.js`

```javascript
const getUser = require("./getUser");

describe("my function getUser", () => {
    it("return le bon objet de l'id 1", () => {
        expect(getUser(1)).toEqual({ nom: 'toto', age: 33, actif: true })
    });

    it("return age d'un user precis", () => {
        expect(getUser(1).age).toBe(33)
    })

    it("return null si aucun id", () => {
        expect(getUser()).toBeNull()
    });

    it("return user actif pour l'id 1", () => {
        expect(getUser(1).actif).toBe(true)
    });

    it("return user inactif pour autre id", () => {
        expect(getUser(23).actif).toBe(false)
    });

    it("nom comporte to", () => {
        expect(getUser(1).nom).toContain('to')
    });

    it("return un user majeur", () => {
        expect(getUser(1).age).toBeGreaterThan(17)
    });
})
```

---

## Chapitre 6 — `hello`

**Fichiers :** `hello.js` / `hello.test.js`  
**Concepts :** mock de `Date` avec `jest.spyOn`

### Code source final — `hello.js`

```javascript
function hello(name) {
    const time = new Date().getHours();
    const salutation = time < 18 ? 'bonjour' : 'bonsoir'
    return `${salutation} ${name} !`
}

module.exports = hello;
```

### Code test final — `hello.test.js`

```javascript
const hello = require("./hello");

describe("hello", () => {
    it("return bonjour à 10h", () => {
        jest.spyOn(global, "Date").mockImplementation(() => ({
            getHours: () => 10
        }))
        const result = hello('toto');
        expect(result).toBe('bonjour toto !');
        jest.restoreAllMocks();
    })

    it("return bonsoir à 22h", () => {
        jest.spyOn(global, "Date").mockImplementation(() => ({
            getHours: () => 22
        }))
        const result = hello('tata');
        expect(result).toBe('bonsoir tata !');
        jest.restoreAllMocks();
    })
});
```

| Cas | Heure mockée | Résultat |
|-----|--------------|----------|
| Nominal | 10h | `bonjour toto !` |
| Nominal | 22h | `bonsoir tata !` |
| Limite | 18h pile | `bonsoir` (`18 < 18` est faux) |

---

## Chapitre 7 — `getDiscount`

**Fichiers :** `discount.js` / `discount.test.js`  
**Concepts :** logique métier + `toThrow`

### Code source final — `discount.js`

```javascript
function getDiscount(code, price) {
    if (code === "promo10")
        return price * 0.9;
    if (code === "promo20")
        return price * 0.8;

    throw new Error("Code promo invalide");
}

module.exports = getDiscount;
```

### Code test final — `discount.test.js`

```javascript
const getDiscount = require("./discount");

describe("test promo", () => {
    it("promo10 : 100 devient 90", () => {
        expect(getDiscount("promo10", 100)).toBe(90);
    });

    it("promo20 : 100 devient 80", () => {
        expect(getDiscount("promo20", 100)).toBe(80);
    });

    it("code invalide : erreur", () => {
        expect(() => getDiscount("testErreur", 100)).toThrow("Code promo invalide");
    });
});
```

---

## Chapitre 8 — `calculateShipping`

**Fichiers :** `calculateShipping.js` / `calculateShipping.test.js`  
**Concepts :** combiner règles métier, cas limites, mock `Date`, `toThrow`

### Règles métier

- `count > 50` → livraison gratuite (`0`)
- samedi (`6`) ou dimanche (`0`) → gratuit
- sinon → `5`
- `count < 0` → erreur `"prix négatif"`

### Code source final — `calculateShipping.js`

```javascript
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
```

### Code test final — `calculateShipping.test.js`

```javascript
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
```

---

## 7. Récapitulatif des matchers Jest

| Matcher | Quand l'utiliser |
|---------|------------------|
| `.toBe(v)` | Égalité stricte : nombre, booléen, chaîne |
| `.toEqual(obj)` | Objet ou tableau complet |
| `.toBeNull()` | Résultat = `null` |
| `.toBe(true)` / `.toBe(false)` | Booléens |
| `.toContain(str)` | Sous-chaîne dans un texte |
| `.toBeGreaterThan(n)` | Nombre strictement supérieur |
| `.toThrow(msg)` | Fonction qui lève une erreur (avec `() => fn()`) |

**`toBe` vs `toEqual` :** `toBe` pour les primitives, `toEqual` pour objets/tableaux.

---

## 8. Bonnes pratiques

1. **Un test, une idée**
2. **Nom explicite** — décrire le comportement attendu
3. **AAA** — Arrange → Act → Assert
4. **Tester nominal, limite, erreur** quand c'est pertinent
5. **Mocker `Date`** si le résultat dépend de l'heure ou du jour
6. **Toujours exporter** — `module.exports = maFonction`

---

## 9. Erreurs fréquentes

| Erreur | Cause | Solution |
|--------|-------|----------|
| `is not a function` | Pas de `module.exports` | `module.exports = fn` + `require("./fichier")` |
| `Expected X Received Y` | Mauvaise valeur attendue | Recalculer à la main |
| Test passe le matin, échoue le soir | Dépendance à `Date` | `jest.spyOn(global, "Date")` |
| `toThrow` ne capture pas | Appel direct | `expect(() => fn()).toThrow(...)` |
| Import sous mauvais nom | `discount` vs `getDiscount` | Vérifier le nom dans `require()` |

---

## 10. Structure finale du projet

```
Test_unitaire_intro_js/
├── package.json
├── package-lock.json
├── COURS.md
├── add.js / add.test.js
├── multiply.js / multiply.test.js
├── divide.js / divide.test.js
├── isAdult.js / isAdulte.test.js
├── getUser.js / getUser.test.js
├── hello.js / hello.test.js
├── discount.js / discount.test.js
├── calculateShipping.js / calculateShipping.test.js
└── node_modules/
```

---

## 11. Parcours global

```
Test_unitaire_intro      → 1er test Jest (toto)
Test_unitaire_intro_js   → 8 exercices Jest                    ← tu es ici
Test_unitaire_php        → PHPUnit (Calculator, UserValidator)
```

**Ordre recommandé dans ce dossier :**

```
Setup → add → multiply → divide → isAdulte → getUser → hello → discount → calculateShipping
```

---

## 12. Pour aller plus loin

- [Documentation Jest](https://jestjs.io/fr/docs/getting-started)
- Fonctions **asynchrones** : `async/await`, `.resolves`
- **Couverture** : `npx jest --coverage`

---

*Bonne pratique : lance `npm test` après chaque exercice.*
