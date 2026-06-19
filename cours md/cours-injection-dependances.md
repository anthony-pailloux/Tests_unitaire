# Cours : injection de dépendances et autowiring (Symfony)

> **Niveau : débutant** — Projet **cours-test**  
> Des bases PHP (classes, constructeurs, `new`) et une initiation Symfony suffisent.

Ce cours est découpé en **plusieurs fichiers** à lire dans l'ordre.

---

## Parcours recommandé

| # | Fichier | Contenu |
|---|---------|---------|
| 1 | [01-bases-injection-dependances.md](./01-bases-injection-dependances.md) | Dépendances, DI, conteneur Symfony |
| 2 | [02-autowiring-symfony.md](./02-autowiring-symfony.md) | Autowiring, cascade, limites |
| 3 | [03-projet-product-lecture.md](./03-projet-product-lecture.md) | Liste et détail produit (`index`, `show`) |
| 4 | [04-projet-product-ajout.md](./04-projet-product-ajout.md) | CRUD écriture : ajout, modification, suppression |
| 5 | [05-tests-exercices.md](./05-tests-exercices.md) | Services vs entités, tests, exercices, commandes |

---

## Fichiers du projet

```
cours-test/
├── config/services.yaml
├── src/
│   ├── Controller/ProductController.php
│   ├── Entity/Product.php
│   ├── Repository/ProductRepository.php
│   └── Service/ProductService.php    ← namespace App\Service
├── tests/Service/ProductServiceTest.php
└── templates/product/
    ├── index.html.twig
    ├── show.html.twig
    ├── new.html.twig
    └── edit.html.twig
```

> **Important (PSR-4) :** le namespace est `App\Service` → le fichier est dans **`src/Service/`** (dossier `Service`, sans **s**).  
> Ne pas confondre avec `App\Services` (avec un **s**), qui provoque des erreurs d'autowiring.

---

## Correspondance des noms

| Élément | Valeur dans le code |
|---------|---------------------|
| Namespace du service | `App\Service` |
| Propriété injectée | `$repository` |
| Routes | `/product`, `/product/new`, `/product/{id}`, `/product/{id}/edit`, `/product/{id}/delete` |
| Noms de routes | `app_product`, `app_product_new`, `app_product_show`, `app_product_edit`, `app_product_delete` |

---

## Ce que vous saurez à la fin

- injecter une dépendance (constructeur ou paramètre d'action) ;
- comprendre l'**autowiring** Symfony ;
- distinguer **service injecté** vs **entité créée avec `new`** ;
- CRUD produit complet : **lire**, **ajouter**, **modifier**, **supprimer** ;
- écrire un test **KernelTestCase** (pattern AAA, base test SQLite).

---

## Audit rapide — code vs cours

| Sujet | Code (`cours-test`) | Documenté ? |
|-------|---------------------|-------------|
| DI / autowiring / `services.yaml` | oui | fichiers 01, 02 |
| `index` + `show` + `ProductService` | oui | fichier 03 |
| `new` + `$em->persist()` | oui | fichier 04 |
| `edit` + `$em->flush()` | oui | fichier 04 |
| `delete` + `$em->remove()` | oui | fichier 04 |
| Templates Twig (4 fichiers) | oui | fichiers 03 et 04 |
| Lien GET vs bouton POST (supprimer) | oui | fichier 04 |
| `getOutOfStockProduct()` | **non** (exercice) | fichier 05 |
| `ProductServiceTest` + `KernelTestCase` | oui (`testIsAvailableReturnsFalseWhenStockIsZero`) | fichier 05 |
