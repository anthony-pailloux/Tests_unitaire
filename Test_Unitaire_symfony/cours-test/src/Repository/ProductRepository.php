<?php

namespace App\Repository;

use App\Entity\Product;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Product>
 */
class ProductRepository extends ServiceEntityRepository
{
    // Autowiring en cascade :
    // 1. Symfony injecte ManagerRegistry ($registry) dans ce repository
    // 2. Puis injecte ce repository dans ProductService
    // 3. Puis injecte ProductService dans ProductController::index() / show()
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Product::class);
    }

    public function findOutofStock()
    {
        return $this->createQueryBuilder('p')
            ->where('stock = 0')
            ->getQuery()
            ->getResult();
    }
}
