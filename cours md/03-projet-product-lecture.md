# 3. Projet : lire les produits (index + show)

[← Autowiring](./02-autowiring-symfony.md) | [Index](./cours-injection-dependances.md) | [Suite : Ajout produit →](./04-projet-product-ajout.md)

---

## Les 3 couches (lecture)

| Couche | Fichier | Rôle |
|--------|---------|------|
| Contrôleur | `ProductController.php` | Reçoit la requête, appelle le service, affiche Twig |
| Service | `ProductService.php` | Logique métier |
| Repository | `ProductRepository.php` | Accès base de données |

Le contrôleur ne contient **pas** de SQL.

---

## ProductService (autowiring constructeur)

Fichier : `src/Service/ProductService.php`

```php
namespace App\Service;

use App\Entity\Product;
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

    public function getProduct(int $id): ?Product
    {
        return $this->repository->find($id);
    }

    public function isAvailible(Product $product): bool
    {
        return $product->getStock() > 0;
    }
}
```

Symfony injecte `$repository` automatiquement.

---

## ProductController — liste (`index`)

```php
#[Route('/', name: 'app_product')]
public function index(ProductService $productService): Response
{
    $products = $productService->getAllProduct();

    return $this->render('product/index.html.twig', ['products' => $products]);
}
```

- `ProductService $productService` → **autowiring** dans le paramètre d'action ;
- `$productService->getAllProduct()` → délégation au service ;
- `['products' => $products]` → variable passée à Twig.

URL : `/product`

---

## ProductController — détail (`show`)

```php
#[Route('/{id}', name: 'app_product_show', methods: ['GET'])]
public function show(int $id, ProductService $productService): Response
{
    $product = $productService->getProduct($id);

    if (!$product) {
        throw $this->createNotFoundException('Produit introuvable');
    }

    return $this->render('product/show.html.twig', [
        'product' => $product,
        'isAvaillible' => $productService->isAvailible($product),
    ]);
}
```

- `$id` vient de l'URL (`/product/1`) ;
- `$productService` est injecté par Symfony ;
- la règle « disponible si stock > 0 » est dans le **service**, pas dans le contrôleur.

URL : `/product/1`

---

## Templates — liste (`index.html.twig`)

```twig
<p><a href="{{ path('app_product_new') }}">Ajouter un produit</a></p>

{% for product in products %}
    <a href="{{ path('app_product_show', { id: product.id }) }}">{{ product.name }}</a>
{% endfor %}
```

- lien vers l'ajout ;
- chaque nom de produit mène au détail.

---

## Templates — détail (`show.html.twig`)

```twig
<p>{{ isAvaillible ? 'dispo' : 'non dispo' }}</p>

<a href="{{ path('app_product_edit', { id: product.id }) }}">Modifier</a>

<form method="post" action="{{ path('app_product_delete', { id: product.id }) }}">
    <button type="submit">Supprimer</button>
</form>
```

- **Modifier** = lien `<a>` (navigation GET vers `/edit`) ;
- **Supprimer** = `<form method="post">` (action destructive, pas un simple lien).

> **Ordre des routes :** `/new`, `/{id}/edit`, `/{id}/delete` doivent être **avant** `/{id}` dans le contrôleur.

---

## Alternative : injection dans le constructeur du contrôleur

```php
public function __construct(private ProductService $productService) {}

public function index(): Response
{
    $products = $this->productService->getAllProduct();
    // ...
}
```

Les deux approches fonctionnent. Le projet utilise les **paramètres d'action** : chaque méthode déclare ce dont elle a besoin.

---

[← Autowiring](./02-autowiring-symfony.md) | [Index](./cours-injection-dependances.md) | [Suite : Ajout produit →](./04-projet-product-ajout.md)
