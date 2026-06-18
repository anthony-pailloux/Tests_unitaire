# 4. Projet : CRUD écriture (Create, Update, Delete)

[← Lecture produit](./03-projet-product-lecture.md) | [Index](./cours-injection-dependances.md) | [Suite : Tests →](./05-tests-exercices.md)

---

## Audit du CRUD dans le projet

| Action | Route | Méthode | Dépendance | Template |
|--------|-------|---------|------------|----------|
| **C**reate — liste | `/product/` | `index()` | `ProductService` | `index.html.twig` |
| **R**ead — détail | `/product/{id}` | `show()` | `ProductService` | `show.html.twig` |
| **C**reate — ajout | `/product/new` | `new()` | `EntityManagerInterface` | `new.html.twig` |
| **U**pdate — modifier | `/product/{id}/edit` | `edit()` | `ProductService` + `$em` | `edit.html.twig` |
| **D**elete — supprimer | `/product/{id}/delete` | `delete()` | `ProductService` + `$em` | formulaire dans `show.html.twig` |

**Lecture** → `ProductService` (autowiring).  
**Écriture** → `EntityManagerInterface $em` (autowiring).

---

## Services vs entités

| Objet | Comment l'obtenir | Injectable ? |
|-------|-------------------|--------------|
| `ProductService`, `EntityManagerInterface` | Autowiring | Oui |
| `Product` | `new Product()` ou chargé via `$productService->getProduct($id)` | Non |

---

## Create — ajouter (`new`)

```php
#[Route('/new', name: 'app_product_new', methods: ['GET', 'POST'])]
public function new(Request $request, EntityManagerInterface $em): Response
{
    if ($request->isMethod('POST')) {
        $product = new Product();
        $product
            ->setName((string) $request->request->get('name'))
            ->setPrice((float) $request->request->get('price'))
            ->setStock((int) $request->request->get('stock'));

        $em->persist($product);
        $em->flush();

        return $this->redirectToRoute('app_product');
    }

    return $this->render('product/new.html.twig');
}
```

- `persist()` + `flush()` → INSERT en base.

---

## Update — modifier (`edit`)

```php
#[Route('/{id}/edit', name: 'app_product_edit', methods: ['GET', 'POST'])]
public function edit(int $id, Request $request, ProductService $productService, EntityManagerInterface $em): Response
{
    $product = $productService->getProduct($id);

    if (!$product) {
        throw $this->createNotFoundException('Produit introuvable');
    }

    if ($request->isMethod('POST')) {
        $product
            ->setName((string) $request->request->get('name'))
            ->setPrice((float) $request->request->get('price'))
            ->setStock((int) $request->request->get('stock'));

        $em->flush();

        return $this->redirectToRoute('app_product_show', ['id' => $product->getId()]);
    }

    return $this->render('product/edit.html.twig', ['product' => $product]);
}
```

- Le produit existe déjà → pas de `persist()`, seulement `flush()` → UPDATE.
- GET : formulaire pré-rempli avec `value="{{ product.name }}"`, etc.

Template `edit.html.twig` (même structure que `new.html.twig`, avec les `value`) :

```twig
<form method="post">
    <input name="name" type="text" value="{{ product.name }}">
    <input name="price" type="number" value="{{ product.price }}">
    <input name="stock" type="number" value="{{ product.stock }}">
    <button type="submit">Enregistrer</button>
</form>
```

---

## Delete — supprimer (`delete`)

```php
#[Route('/{id}/delete', name: 'app_product_delete', methods: ['POST'])]
public function delete(int $id, ProductService $productService, EntityManagerInterface $em): Response
{
    $product = $productService->getProduct($id);

    if (!$product) {
        throw $this->createNotFoundException('Produit introuvable');
    }

    $em->remove($product);
    $em->flush();

    return $this->redirectToRoute('app_product');
}
```

Formulaire dans `show.html.twig` :

```twig
<form method="post" action="{{ path('app_product_delete', { id: product.id }) }}">
    <button type="submit">Supprimer</button>
</form>
```

- `remove()` + `flush()` → DELETE en base.
- Méthode **POST** (pas un simple lien GET).

### Pourquoi « Modifier » est un lien et « Supprimer » un bouton ?

| Action | HTML | HTTP | Raison |
|--------|------|------|--------|
| Modifier | `<a href="...">` | GET | ouvre une page, ne change pas la base |
| Supprimer | `<button>` dans `<form method="post">` | POST | action destructive, sécurisée |

Un lien `<a>` envoie toujours un **GET** — on ne supprime jamais avec un simple lien.

---

## Ordre des routes dans le contrôleur

```
/new          → avant /{id}
/             → liste
/{id}/edit    → avant /{id}
/{id}/delete  → avant /{id}
/{id}         → détail (en dernier)
```

---

## Récap `$em`

| Action | Méthodes Doctrine |
|--------|-------------------|
| Ajouter | `persist()` + `flush()` |
| Modifier | `flush()` seul |
| Supprimer | `remove()` + `flush()` |

---

[← Lecture produit](./03-projet-product-lecture.md) | [Index](./cours-injection-dependances.md) | [Suite : Tests →](./05-tests-exercices.md)
