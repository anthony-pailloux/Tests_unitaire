<?php

namespace App\Service;

use App\Entity\Product;
use App\Repository\ProductRepository;

class ProductService
{
    // Autowiring par constructeur :
    // Symfony lit le type ProductRepository et injecte $repository automatiquement.
    // C'est la forme la plus courante pour les dépendances obligatoires d'un service.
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
