# 1. Bases : injection de dépendances

[← Index](./cours-injection-dependances.md) | [Suite : Autowiring →](./02-autowiring-symfony.md)

---

## 1. Qu'est-ce qu'une dépendance ?

Une **dépendance**, c'est un objet dont une classe a besoin pour fonctionner.

**Analogie :** un cuisinier (`ProductService`) a besoin d'un four (`ProductRepository`).

| Classe | Dépend de | Rôle |
|--------|-----------|------|
| `ProductRepository` | `ManagerRegistry` | Accès base de données |
| `ProductService` | `ProductRepository` | Logique métier |
| `ProductController` | `ProductService` ou `EntityManagerInterface` | Réponse HTTP |

### Approche à éviter

```php
// ❌ Couplage fort : on crée soi-même la dépendance
class ProductService
{
    public function getAllProduct(): array
    {
        $repository = new ProductRepository(/* ... */);
        return $repository->findAll();
    }
}
```

Problèmes : difficile à tester, difficile à maintenir, couplage fort.

---

## 2. Le principe de l'injection (DI)

> **Ne pas chercher vos dépendances, recevez-les.**

Symfony **donne** l'objet dont vous avez besoin :

```php
namespace App\Service;

use App\Repository\ProductRepository;

class ProductService
{
    public function __construct(private ProductRepository $repository)
    {
    }

    public function getAllProduct(): array
    {
        return $this->repository->findAll();
    }
}
```

```php
public function __construct(private ProductRepository $repository)
```

- `ProductRepository $repository` = le **type** indique ce que Symfony doit injecter ;
- `private ... $repository` = promotion de propriété PHP 8 → `$this->repository` existe automatiquement.

---

## 3. Le conteneur de services

Fichier : `config/services.yaml`

```yaml
services:
    _defaults:
        autowire: true      # injection automatique
        autoconfigure: true

    App\:
        resource: '../src/'
```

| Ligne | Signification |
|-------|---------------|
| `autowire: true` | Symfony injecte les dépendances en lisant les types |
| `App\:` + `resource: '../src/'` | Toutes les classes de `src/` sont des services |

Vous créez une classe dans `src/` → Symfony la connaît, sans config supplémentaire.

---

[← Index](./cours-injection-dependances.md) | [Suite : Autowiring →](./02-autowiring-symfony.md)
