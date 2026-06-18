# Introduction aux tests unitaires avec PHPUnit

Cours du dossier **`Test_unitaire_php`** : de l'installation des dépendances au code final.  
Stack : **Composer** + **PHPUnit 12** + **PHP 8**.

> **Parcours JS :** commencer par `Test_unitaire_intro/COURS.md` puis `Test_unitaire_intro_js/COURS.md`.

---

## 1. C'est quoi un test unitaire ?

Un **test unitaire** vérifie qu'une **petite unité de code** (souvent une classe ou une méthode) se comporte comme prévu.

```
Code à tester              Test
─────────────              ────
src/Calculator.php   →   tests/CalculatorTest.php
méthode add()              "add(33, 2) doit donner 35"
```

**Pourquoi tester ?**
- Détecter les bugs tôt
- Documenter le comportement attendu
- Modifier le code sans peur (les tests alertent si quelque chose casse)

**Règle d'or :** on teste le **comportement** (entrée → sortie), pas l'implémentation interne.

---

## 2. PHPUnit — c'est quoi ?

**PHPUnit** est le framework de référence pour les tests unitaires en PHP.

- **Standard PHP** : utilisé dans la majorité des projets
- **Orienté objet** : classes de test, méthodes `test*`, assertions
- **Intégré à Composer** : dépendance de développement
- **Messages clairs** : affiche « attendu » vs « obtenu »

**Alternatives** (pour info) : Pest, Codeception.

---

## 3. Mise en place — installation des dépendances

### Les fichiers du projet

| Fichier / dossier | Rôle |
|-------------------|------|
| `composer.json` | Dépendances + autoload PSR-4 |
| `composer.lock` | Versions verrouillées (généré par Composer) |
| `vendor/` | Packages installés — ne pas modifier à la main |
| `phpunit.xml` | Configuration du lanceur de tests |
| `src/` | Code source (`App\` namespace) |
| `tests/` | Classes de test (`Test\` namespace) |

### Installation depuis zéro

```bash
mkdir Test_unitaire_php
cd Test_unitaire_php

composer init
composer require phpunit/phpunit --dev
mkdir src tests
```

### `composer.json` final

```json
{
  "name": "antho/test_unitaire_php",
  "autoload": {
    "psr-4": {
      "App\\": "src/"
    }
  },
  "autoload-dev": {
    "psr-4": {
      "Test\\": "tests"
    }
  },
  "require-dev": {
    "phpunit/phpunit": "^12.5"
  }
}
```

### `require-dev` vs `require`

| Type | Usage |
|------|--------|
| `require` | Packages pour **faire tourner** l'app en production |
| `require-dev` | Packages pour le **développement** (tests, outils) |

### Autoload PSR-4

| Namespace + classe | Fichier |
|--------------------|---------|
| `App\Calculator` | `src/Calculator.php` |
| `App\UserValidator` | `src/UserValidator.php` |
| `Test\CalculatorTest` | `tests/CalculatorTest.php` |
| `Test\UserTest` | `tests/UserTest.php` |

Après modification de `composer.json` :

```bash
composer dump-autoload
```

### `phpunit.xml` final

```xml
<?xml version="1.0" encoding="UTF-8"?>

<phpunit bootstrap="vendor/autoload.php">
    <testsuites>
        <testsuite name="Tests">
            <directory>tests</directory>
        </testsuite>
    </testsuites>
</phpunit>
```

| Élément | Rôle |
|---------|------|
| `bootstrap="vendor/autoload.php"` | Charge l'autoload Composer avant les tests |
| `<directory>tests</directory>` | Dossier des fichiers de test |

**Attention :** `bootstrap` et non `boostrap`.

### Récupérer le projet

```bash
composer install
php ./vendor/bin/phpunit
```

---

## 4. Lancer les tests

```bash
php ./vendor/bin/phpunit                         # tous les tests
php ./vendor/bin/phpunit tests/CalculatorTest.php   # un fichier
php ./vendor/bin/phpunit --filter testAdd        # une méthode
```

**Résultat actuel du projet :**

```
PHPUnit 12.5.29 by Sebastian Bergmann and contributors.

..........                                                        10 / 10 (100%)

OK (10 tests, 11 assertions)
```

| Symbole | Signification |
|---------|---------------|
| `.` | Test réussi |
| `E` | Erreur (classe introuvable, exception…) |
| `F` | Échec (assertion fausse) |

---

## 5. Anatomie d'un test PHPUnit

| Élément | Rôle |
|---------|------|
| `extends TestCase` | Hérite des assertions PHPUnit |
| `use App\MaClasse` | Importe la classe à tester |
| `test*` dans le nom | PHPUnit détecte la méthode comme test |
| `$this->assertSame()` | Vérifie égalité stricte (valeur + type) |

### Convention de nommage

| Élément | Convention | Exemple |
|---------|------------|---------|
| Fichier source | `NomClasse.php` | `Calculator.php` |
| Fichier test | `NomClasseTest.php` | `CalculatorTest.php` |
| Méthode test | commence par `test` | `testAddReturnTest()` |

**Erreur fréquente :** `Calculator.Test.php` → PHPUnit cherche une classe `Calculator` au lieu de `CalculatorTest`.

---

## 6. Les 3 types de cas à tester

| Type | Définition | Exemple |
|------|------------|---------|
| **Nominal** | Comportement normal | `add(33, 2)` → `35` |
| **Limite** | Frontière d'une règle | `add(0, 5)`, âge = 18, mot de passe = 8 caractères |
| **Erreur** | Entrée invalide | champ manquant → exception |

---

## Chapitre 1 — `Calculator`

**Fichiers :** `src/Calculator.php` / `tests/CalculatorTest.php`  
**Concepts :** `TestCase`, `assertSame`, instanciation d'objet

### Code source final — `src/Calculator.php`

```php
<?php

namespace App;

class Calculator {
    public function add(int $a, int $b): int
    {
        return $a + $b;
    }

   public function multiply(int $a, int $b): int
   {
        return $a * $b;
   }

   public function subtract(int $a, int $b): int
   {
        return $a - $b;
   }
}
```

### Code test final — `tests/CalculatorTest.php`

```php
<?php

namespace Test;

use App\Calculator;
use PHPUnit\Framework\TestCase;

class CalculatorTest extends TestCase
{
    public function testAddReturnTest(): void
    {
        $calculator = new Calculator;
        $result = $calculator->add(33, 2);
        $this->assertSame(35, $result);
    }

    public function testAddWithZero(): void
    {
        $calculator = new Calculator();
        $this->assertSAme(5, $calculator->add(0, 5));
    }

    public function testAddWithNegatif(): void
    {
        $calculator = new Calculator();
        $this->assertSame(-5, $calculator->add(-2, -3));
    }

    public function testmultiplyReturnTest(): void
    {
        $calculator = new Calculator;
        $result = $calculator->multiply(33, 2);
        $this->assertSame(66, $result);
    }

    public function testsubtractReturnTest()
    {
        $calculator = new Calculator();
        $result = $calculator->subtract(33, 2);
        $this->assertSame(31, $result);
    }
}
```

**Cas couverts :** nominal (add, multiply, subtract), limite (zéro), variante (négatifs).

---

## Chapitre 2 — `UserValidator`

**Fichiers :** `src/UserValidator.php` / `tests/UserTest.php`  
**Concepts :** `assertTrue`/`assertFalse`, `setUp()`, `expectException`

### Consignes de l'exercice

Classe qui attend un tableau `email` / `age` / `password` :

| Cas | Comportement |
|-----|-------------|
| Utilisateur valide | `return true` |
| Email sans `@` | `return false` |
| Âge < 18 | `return false` |
| Mot de passe < 8 caractères | `return false` |
| Champ manquant | lève `InvalidArgumentException` |

### Code source final — `src/UserValidator.php`

```php
<?php

namespace App;

use InvalidArgumentException;

class UserValidator
{
    public function user(array $user): bool
    {
        if (!isset($user["email"]) || !isset($user["age"]) || !isset($user["password"])) {
            throw new InvalidArgumentException("un des champs est manquant");
        }

        if (!is_string($user["email"]) || !is_int($user["age"]) || !is_string($user["password"])) {
            return false;
        }

        if (!str_contains($user["email"], '@')) {
            return false;
        }

        if ($user["age"] < 18) {
            return false;
        }

        if (strlen($user["password"]) < 8) {
            return false;
        }

        return true;
    }
}
```

### Code test final — `tests/UserTest.php`

```php
<?php

namespace Test;

use App\UserValidator;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

class UserTest extends TestCase
{
    private UserValidator $userValidator;

    protected function setUp(): void
    {
        $this->userValidator = new UserValidator();
    }

    public function testValidUser(): void
    {
        $user = [
            "email" => "toto@gmail.com",
            "age" => 55,
            "password" => "totototo",
        ];
        $this->assertTrue($this->userValidator->user($user));
    }

    public function testUserEmail(): void
    {
        $user = [
            "email" => "totogmail.com",
            "age" => 55,
            "password" => "totototo",
        ];
        $this->assertFalse($this->userValidator->user($user));
    }

    public function testUserAge(): void
    {
        $user = [
            "email" => "toto@gmail.com",
            "age" => 8,
            "password" => "totototo",
        ];
        $this->assertFalse($this->userValidator->user($user));
    }

    public function testUserpassword(): void
    {
        $user = [
            "email" => "toto@gmail.com",
            "age" => 19,
            "password" => "toto",
        ];
        $this->assertFalse($this->userValidator->user($user));
    }

    public function testUserMissingField(): void
    {
        $user = [
            "email" => "toto@gmail.com",
            "password" => "totototo",
        ];

        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage("un des champs est manquant");

        $this->userValidator->user($user);
    }
}
```

**`setUp()`** : appelé avant chaque test pour instancier `$userValidator`.  
**`expectException`** : déclaré **avant** l'appel qui lève l'exception.

---

## 7. Récapitulatif des assertions PHPUnit

| Assertion | Quand l'utiliser |
|-----------|------------------|
| `assertSame($attendu, $obtenu)` | Égalité stricte (valeur + type) |
| `assertTrue($valeur)` | Résultat `true` |
| `assertFalse($valeur)` | Résultat `false` |
| `assertEquals($attendu, $obtenu)` | Égalité souple sur le type |
| `expectException(Classe::class)` | Exception attendue |
| `expectExceptionMessage("texte")` | Message d'exception attendu |

---

## 8. Bonnes pratiques

1. **Un test, une idée**
2. **Nom explicite** — `testUserAge()` plutôt que `test2()`
3. **AAA** — Arrange → Act → Assert
4. **Respecter PSR-4** — namespace, fichier et classe alignés
5. **Séparer `src/` et `tests/`**

### Modèle AAA

```php
public function testAddReturnTest(): void
{
    $calculator = new Calculator();           // Arrange
    $result = $calculator->add(33, 2);       // Act
    $this->assertSame(35, $result);           // Assert
}
```

---

## 9. Erreurs fréquentes

| Erreur | Cause | Solution |
|--------|-------|----------|
| `Class "App\Calculator" not found` | Autoload non chargé | `composer dump-autoload`, vérifier `bootstrap` |
| `Class Calculator cannot be found` | Fichier `Calculator.Test.php` | Renommer en `CalculatorTest.php` |
| `attribute 'boostrap' is not allowed` | Faute dans `phpunit.xml` | Corriger en `bootstrap` |
| `No tests executed!` | Config ou namespace invalide | Vérifier `phpunit.xml` et namespaces |
| Exception non détectée | `expectException` après l'appel | Placer **avant** l'appel |
| `namespace Tests` vs `Test\` | Incohérence avec `composer.json` | Utiliser `namespace Test;` |

---

## 10. Structure finale du projet

```
Test_unitaire_php/
├── composer.json
├── composer.lock
├── phpunit.xml
├── COURS.md
├── src/
│   ├── Calculator.php
│   └── UserValidator.php
├── tests/
│   ├── CalculatorTest.php
│   └── UserTest.php
└── vendor/
```

---

## 11. Parcours global

```
Test_unitaire_intro      → npm + Jest + 1er test (toto)
Test_unitaire_intro_js   → 8 exercices Jest
Test_unitaire_php        → PHPUnit (Calculator, UserValidator)   ← tu es ici
```

**Ordre recommandé dans ce dossier :**

```
Setup → Calculator → UserValidator
```

---

## 12. Pour aller plus loin

- [Documentation PHPUnit](https://phpunit.de/documentation.html)
- **Data providers** : `@dataProvider`
- **Mocks** : objets factices pour isoler les dépendances
- **Couverture** : `php ./vendor/bin/phpunit --coverage-text`

---

*Bonne pratique : lance `php ./vendor/bin/phpunit` après chaque exercice.*
