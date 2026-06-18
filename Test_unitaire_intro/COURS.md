# Premiers pas — tests unitaires avec Jest

Cours du dossier **`Test_unitaire_intro`** : de l'installation des dépendances au code final.  
Stack : **npm** + **Jest** + **Node.js**.

> **Prérequis :** Node.js installé.  
> **Suite du parcours :** `Test_unitaire_intro_js/COURS.md` puis `Test_unitaire_php/COURS.md`.

---

## 1. C'est quoi un test unitaire ?

Un **test unitaire** vérifie qu'une **petite unité de code** (souvent une fonction) se comporte comme prévu.

```
Code à tester          Test
─────────────          ────
toto.js         →      toto.test.js
fonction toto()        "toto('world') doit donner 'hello world'"
```

**Pourquoi tester ?**
- Détecter les bugs tôt
- Documenter le comportement attendu
- Modifier le code sans peur

**Règle d'or :** on teste le **comportement** (entrée → sortie), pas l'implémentation interne.

---

## 2. Jest — c'est quoi ?

**Jest** est un framework de test JavaScript. Il détecte les fichiers `*.test.js`, exécute les tests et affiche un résultat clair dans le terminal.

- **Zéro config** : pas de `jest.config.js` nécessaire ici
- **Syntaxe simple** : `it`, `expect`, `.toBe()`
- **Intégré à Node.js** : `require()` + `module.exports`

---

## 3. Mise en place — installation des dépendances

### État actuel de ce dossier

| Fichier | Contenu actuel |
|---------|----------------|
| `package.json` | npm initialisé, **sans Jest** |
| `toto.test.js` | `console.log("hello world")` — **pas un test Jest** |
| `toto.js` | **absent** — à créer |

### Les fichiers du projet (cible finale)

| Fichier / dossier | Rôle |
|-------------------|------|
| `package.json` | Dépendances + script `"test": "jest"` |
| `package-lock.json` | Versions verrouillées (généré par npm) |
| `node_modules/` | Packages installés — ne pas modifier à la main |
| `toto.js` | Code source à tester |
| `toto.test.js` | Fichier de test Jest |

### Installation depuis zéro

```bash
mkdir Test_unitaire_intro
cd Test_unitaire_intro

npm init -y
npm install jest --save-dev
```

### `package.json` final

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

**Avant** (état de départ) :

```json
"scripts": {
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

**Après** : `npm test` lance Jest.

### `devDependencies` vs `dependencies`

| Type | Usage |
|------|--------|
| `dependencies` | Packages pour **faire tourner** l'app en production |
| `devDependencies` | Packages pour le **développement** (tests, outils) |

Jest va dans **`devDependencies`**.

### Récupérer le projet

```bash
npm install
npm test
```

---

## 4. Lancer les tests

```bash
npm test
```

Équivalent :

```bash
npx jest
```

**Résultat attendu (code final) :**

```
 PASS  ./toto.test.js
  ✓ retourne hello world

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
```

| Symbole | Signification |
|---------|---------------|
| ✓ vert | Test réussi |
| ✗ rouge | Test échoué — Jest affiche **Expected** vs **Received** |

---

## 5. Anatomie d'un test Jest

| Mot-clé | Rôle |
|---------|------|
| `require()` | Importe la fonction depuis un autre fichier |
| `it()` | Définit **un** test |
| `expect(valeur)` | « Je vérifie cette valeur » |
| `.toBe(x)` | Égalité stricte (`===`) |
| `module.exports` | Exporte la fonction pour qu'elle soit testable |

Sans `module.exports` → erreur `is not a function`.

---

## 6. Les 3 types de cas à tester

| Type | Définition | Exemple dans ce dossier |
|------|------------|-------------------------|
| **Nominal** | Comportement normal | `toto("world")` → `"hello world"` |
| **Limite** | Frontière d'une règle | — (pas dans cet exercice) |
| **Erreur** | Entrée invalide / exception | — (pas dans cet exercice) |

---

## Chapitre 1 — `toto` : ton premier test

**Fichiers :** `toto.js` / `toto.test.js`

**Objectif :** remplacer le `console.log` par un vrai test Jest automatisé.

### Code source final — `toto.js`

```javascript
function toto(name) {
    return `hello ${name}`;
}

module.exports = toto;
```

### Code test final — `toto.test.js`

```javascript
const toto = require("./toto");

it("retourne hello world", () => {
    expect(toto("world")).toBe("hello world");
});
```

### Étapes

1. `npm install jest --save-dev`
2. Mettre `"test": "jest"` dans `package.json`
3. Créer `toto.js`
4. Remplacer le contenu de `toto.test.js`
5. Lancer `npm test`

**À retenir :**
- Un fichier `*.test.js` est lu automatiquement par Jest
- Le nom du test (`it("...")`) décrit le comportement attendu
- `expect(...).toBe(...)` = assertion

---

## 7. Récapitulatif des matchers Jest (utilisés ici)

| Matcher | Quand l'utiliser |
|---------|------------------|
| `.toBe(v)` | Égalité stricte : nombre, booléen, chaîne |

Les autres matchers (`toEqual`, `toThrow`, etc.) sont vus dans `Test_unitaire_intro_js`.

---

## 8. Bonnes pratiques

1. **Un test, une idée**
2. **Nom explicite** — `it("retourne hello world")` plutôt que `it("test 1")`
3. **AAA** — Arrange → Act → Assert
4. **Toujours exporter** — `module.exports = toto`

---

## 9. Erreurs fréquentes

| Erreur | Cause | Solution |
|--------|-------|----------|
| `Error: no test specified` | Script `test` pas configuré | `"test": "jest"` dans `package.json` |
| `is not a function` | Pas de `module.exports` | Ajouter `module.exports = toto` |
| `Cannot find module './toto'` | Fichier source manquant | Créer `toto.js` |
| `Tests: 0 total` | Pas de `it()` dans le fichier | Ajouter au moins un `it()` |
| `console.log` seulement | Ce n'est pas un test Jest | Utiliser `it` + `expect` |

---

## 10. Structure finale du projet

```
Test_unitaire_intro/
├── package.json
├── package-lock.json
├── COURS.md
├── toto.js
├── toto.test.js
└── node_modules/
```

---

## 11. Parcours global

```
Test_unitaire_intro      → npm + Jest + 1er test (toto)          ← tu es ici
Test_unitaire_intro_js   → 8 exercices Jest (add → calculateShipping)
Test_unitaire_php        → PHPUnit (Calculator, UserValidator)
```

---

## 12. Pour aller plus loin

- [Documentation Jest](https://jestjs.io/fr/docs/getting-started)
- Ajouter un 2ᵉ test dans `toto.test.js` (ex. `toto("tata")`)
- Passer à `Test_unitaire_intro_js/COURS.md` — exercice `add`

---

*Bonne pratique : lance `npm test` après chaque modification.*
