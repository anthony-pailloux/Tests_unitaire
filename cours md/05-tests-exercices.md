# 5. Tests, exercices et commandes

[← Ajout produit](./04-projet-product-ajout.md) | [Index](./cours-injection-dependances.md)

---

## Services vs classes ordinaires

| | Service Symfony | Classe simple (entité) |
|---|-----------------|------------------------|
| Enregistré conteneur | Oui | Non |
| Autowiring | Oui | Non |
| Instanciation | injection ou `$container->get()` | `new Product()` |

**Entités (`Product`)** : données, créées avec `new`, gérées par Doctrine via `$em`.

**Repositories / Services** : injectés par Symfony.

---

## Deux façons de tester

| Approche | Classe de base | Symfony ? | Usage |
|----------|----------------|-----------|-------|
| **Test unitaire pur** | `PHPUnit\Framework\TestCase` | Non | mock du repository, test isolé |
| **Test d'intégration Symfony** | `KernelTestCase` | Oui | conteneur réel, autowiring réel |

---

## Approche 1 — Test unitaire pur (mock)

Sans DI : test = vraie base de données (lent, fragile).

Avec DI : on remplace `ProductRepository` par un **mock** :

```php
use App\Service\ProductService;
use App\Repository\ProductRepository;
use PHPUnit\Framework\TestCase;

class ProductServiceTest extends TestCase
{
    public function testGetAllProduct(): void
    {
        $repository = $this->createMock(ProductRepository::class);
        $repository->method('findAll')->willReturn([]);

        $service = new ProductService($repository);

        $this->assertSame([], $service->getAllProduct());
    }
}
```

On injecte le mock **manuellement** : pas besoin de Symfony.

---

## Approche 2 — KernelTestCase (projet actuel)

Fichier : `tests/Service/ProductServiceTest.php`

Symfony démarre en environnement **test** et fournit les services via le conteneur (comme en prod) :

```php
namespace App\Tests\Service;

use App\Entity\Product;
use App\Service\ProductService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

class ProductServiceTest extends KernelTestCase
{
    private ProductService $productService;
    private EntityManagerInterface $em;

    protected function setUp(): void
    {
        // démarre le kernel en mode test
        self::bootKernel();

        // récupère les services (avec leurs dépendances injectées)
        $container = static::getContainer();

        $this->productService = $container->get(ProductService::class);
        $this->em = $container->get(EntityManagerInterface::class);
    }

    public function testIsAvailableReturnsFalseWhenStockIsZero(): void
    {
        // ARRANGE — créer un vrai produit en db test
        $product = new Product();
        $product
            ->setName('Clavier')
            ->setPrice(79.99)
            ->setStock(0);

        $this->em->persist($product);
        $this->em->flush();

        // ACT — appeler la méthode testée
        $result = $this->productService->isAvailable($product);

        // ASSERT — vérifier le résultat attendu
        $this->assertFalse($result);
    }
}
```

### Lecture ligne par ligne

| Ligne | Rôle |
|-------|------|
| `extends KernelTestCase` | classe de test Symfony (accès au kernel) |
| `setUp()` | méthode appelée **avant chaque test** (attention : `setUp` avec U majuscule) |
| `self::bootKernel()` | lance Symfony en env `test` |
| `static::getContainer()` | accès au conteneur de services |
| `$container->get(ProductService::class)` | récupère le service avec autowiring (repository injecté) |
| `use App\Entity\Product` | import dans **le fichier de test** (pas ailleurs) |
| `new Product()` + `persist()` + `flush()` | créer un enregistrement réel en base test |
| `assertFalse($result)` | PHPUnit vérifie que le résultat est `false` |

### Pattern AAA (Arrange / Act / Assert)

| Phase | Rôle | Exemple dans le projet |
|-------|------|------------------------|
| **ARRANGE** | Préparer les données | `new Product()`, `setStock(0)`, `persist`, `flush` |
| **ACT** | Exécuter la méthode testée | `$result = $this->productService->isAvailable($product)` |
| **ASSERT** | Vérifier le résultat attendu | `$this->assertFalse($result)` |

> **Note :** `isAvailable()` lit le stock sur l'objet `$product` en mémoire (`getStock() > 0`). Elle ne refait pas de `SELECT` en base. Le `persist`/`flush` sert surtout à s'entraîner au pattern « vrai produit en DB » ; pour d'autres tests (`getProduct()`, `getAllProduct()`), la base sera indispensable.

### Base de données test (SQLite)

Avec SQLite, l'option `dbname_suffix: '_test'` de `doctrine.yaml` **n'a aucun effet**. Il faut une URL dédiée dans `.env.test` :

```env
DATABASE_URL="sqlite:///%kernel.project_dir%/var/app_test.db"
```

Avant le premier test, créer le schéma :

```bash
php bin/console doctrine:migrations:migrate --env=test --no-interaction
```

Vérifier le contenu de la base test :

```bash
php bin/console dbal:run-sql "SELECT * FROM product" --env=test
```

Lancer les tests :

```bash
php bin/phpunit
# ou un seul fichier :
php bin/phpunit tests/Service/ProductServiceTest.php
```

---

## Exercices

### Exercice 1 — `getOutOfStockProduct()` ✅ à faire

```php
public function getOutOfStockProduct(): array
{
    return $this->repository->findOutofStock();
}
```

### Exercice 2 — Affichage Twig ✅ fait

Template `index.html.twig` avec boucle `{% for product in products %}`.

### Exercice 3 — `isAvailable()` ✅ fait

Règle métier dans le service : `return $product->getStock() > 0;`

### Exercice 4 — CRUD écriture ✅ fait

Routes `/product/new`, `/product/{id}/edit`, `/product/{id}/delete` avec `$em`.

### Exercice 5 — Test ✅ fait

- `tests/Service/ProductServiceTest.php` avec `KernelTestCase`, `setUp()` et `testIsAvailableReturnsFalseWhenStockIsZero()`
- Test du pattern **AAA** : produit en base test, appel `isAvailable()`, assertion `assertFalse()`
- Base test isolée via `DATABASE_URL` dans `.env.test` → `var/app_test.db`

**Bonus (optionnel) :** ajouter `testIsAvailableReturnsTrueWhenStockIsPositive()` avec `setStock(5)` et `assertTrue()`.

---

## Commandes utiles

```bash
php bin/phpunit
php bin/console debug:container ProductService
php bin/console debug:autowiring ProductRepository
php bin/console debug:router app_product_new
```

| Commande | Utilité |
|----------|---------|
| `php bin/phpunit` | Lancer tous les tests |
| `php bin/phpunit tests/Service/ProductServiceTest.php` | Lancer un seul fichier de test |
| `php bin/console doctrine:migrations:migrate --env=test` | Préparer la base test |
| `php bin/console dbal:run-sql "SELECT * FROM product" --env=test` | Voir les produits en base test |
| `debug:container ProductService` | Vérifier que le service existe |
| `debug:autowiring ProductRepository` | Voir comment Symfony résout l'injection |

Si un service n'apparaît pas : vérifier namespace `App\Service`, chemin `src/Service/`, et vider le cache (`php bin/console cache:clear`).

---

## Résumé

| Concept | Définition |
|---------|------------|
| **TestCase** | test unitaire avec mock, sans Symfony |
| **KernelTestCase** | test avec kernel Symfony + conteneur |
| **setUp()** | préparation avant chaque test |
| **AAA** | Arrange (préparer) → Act (agir) → Assert (vérifier) |
| **assertFalse / assertTrue** | assertions PHPUnit sur un booléen |
| **Autowiring** | Injection auto via le type PHP |

**Checklist :**

- [ ] Je distingue service injecté vs entité `new Product()`
- [ ] Je sais lire le flux `Controller → Service → Repository`
- [ ] Je distingue `TestCase` (mock) et `KernelTestCase` (conteneur)
- [ ] Je connais le pattern AAA et les assertions PHPUnit
- [ ] Je sais isoler la base test SQLite (`.env.test`)
- [ ] Je sais lancer `php bin/phpunit`

---

## Ressources

- [Symfony — Testing](https://symfony.com/doc/current/testing.html)
- [Symfony — Service Container](https://symfony.com/doc/current/service_container.html)
- [Symfony — Autowiring](https://symfony.com/doc/current/service_container/autowiring.html)

---

[← Ajout produit](./04-projet-product-ajout.md) | [Index](./cours-injection-dependances.md)
