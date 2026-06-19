<?php

namespace App\Tests\Service;

use App\Entity\Product;
use App\Service\ProductService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;



class ProductServiceTest extends KernelTestCase
{
    private ProductService $productService;
    private EntityManagerInterface $em;

    // on prepare les parametres que nos tests auront besoin
    protected function setUp(): void
    {
        // demarre le kernel en mode test
        self::bootKernel();

        // on recupere nos services (et leurs injections de dependances) dans le container
        $container = static::getContainer();

        $this->productService = $container->get(ProductService::class);
        $this->em = $container->get(EntityManagerInterface::class);
    }

    // démontage du des tests
    protected function tearDown(): void
    {
        // ferme le mode test
        parent::tearDown();
        $this->em->close();
    }


    // une methode pour tester que isAvailable renvoie false quand le stock est à 0
    public function testIsAvailableReturnsFalseWhenStockIsZero(): void
    {
        // créer un vrais produit en db test
        $product = new Product();
        $product
            ->setName('Clavier')
            ->setPrice(79.99)
            ->setStock(0);

        $this->em->persist($product);
        $this->em->flush();

        // ACT (trouver la methode à tester)
        $result = $this->productService->isAvailable($product);

        // ASSERT
        $this->assertFalse($result);
    }

    // une methode pour tester que isAvailable renvoie true quand le stock est à positif
    public function testIsAvailableReturnsTrueWhenStockIsPositif()
    {
        $product = new Product();
        $product
            ->setName('Souris')
            ->setPrice(15.00)
            ->setStock(5);

        $this->em->persist($product);
        $this->em->flush();

        $result = $this->productService->isAvailable($product);

        $this->assertTrue($result);
    }
}
