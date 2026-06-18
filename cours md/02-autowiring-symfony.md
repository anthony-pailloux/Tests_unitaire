# 2. L'autowiring en Symfony

[← Bases](./01-bases-injection-dependances.md) | [Index](./cours-injection-dependances.md) | [Suite : Lecture produit →](./03-projet-product-lecture.md)

---

## Qu'est-ce que l'autowiring ?

L'**autowiring** automatise l'injection de dépendances. Symfony lit le **type** du paramètre (constructeur ou action) et fournit l'objet correspondant.

En résumé : tu déclares « j'ai besoin de ça » via le type, Symfony se charge du reste.

---

## Deux endroits où l'autowiring s'applique

### 1. Constructeur (services)

```php
// ProductService.php
public function __construct(private ProductRepository $repository) {}
```

### 2. Paramètre d'action (contrôleur)

```php
// ProductController.php
public function index(ProductService $productService): Response
public function new(Request $request, EntityManagerInterface $em): Response
```

Pas de `new ProductService()` ni de YAML à écrire pour ces cas simples.

---

## La cascade dans le projet

Quand un utilisateur visite `/product` :

```
ProductController::index($productService)
        ↓ injecte
ProductService ($repository)
        ↓ injecte
ProductRepository ($registry)
        ↓ injecte
ManagerRegistry / EntityManager
        ↓
Base de données
```

Symfony construit la chaîne **de bas en haut** : d'abord `ProductRepository`, puis `ProductService`, puis le contrôleur.

---

## Les 3 types d'injection (PHP / Symfony)

| Type | Exemple | Usage |
|------|---------|-------|
| **Constructeur** | `__construct(ProductRepository $r)` | Le plus courant |
| **Setter** | `setLogger(...)` | Dépendance optionnelle |
| **Propriété** | `#[Required] public ...` | Rare, déconseillé |

Dans le projet : **constructeur** pour `ProductService`, **paramètre d'action** pour `ProductController`.

---

## Limites de l'autowiring

Symfony ne devine pas toujours :

- plusieurs implémentations d'une même **interface** ;
- une valeur **scalaire** (`string $apiKey`) ;
- classe hors de `src/` non enregistrée.

→ configuration manuelle dans `services.yaml` ou attribut `#[Autowire]`.

---

## À retenir

| Sans autowiring | Avec autowiring |
|-----------------|-----------------|
| `new` manuel | typehint dans constructeur ou action |
| config YAML par service | rien à configurer (cas simples) |
| ordre de création manuel | Symfony gère la cascade |

---

[← Bases](./01-bases-injection-dependances.md) | [Index](./cours-injection-dependances.md) | [Suite : Lecture produit →](./03-projet-product-lecture.md)
