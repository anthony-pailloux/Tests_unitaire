<?php

namespace App\Tests\Service;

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
}