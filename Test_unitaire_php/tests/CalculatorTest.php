<?php
// Déclaration du  namespace du fichier de test
namespace Test;

// import de la class de test de php unit
use PHPUnit\Framework\TestCase;

// import de la class à tester
use App\Calculator;

// chaque test doit avoir au debut le mot "test" equivalent du it()
class CalculatorTest extends TestCase
{
    public function testAddReturnTest(): void
    {
        // on creer une instance de la class à tester
        $calculator = new Calculator;

        // appel de la methode à tester
        $result = $calculator->add(33, 2);

        // assert: assertSame
        // 1-> la value attendu
        // 2-> la value obtenue
        $this->assertSame(35, $result);
    }

    // Une somme avec un 0 dans le calcul
    public function testAddWithZero(): void 
    {
        $calculator = new Calculator();

        $this->assertSAme(5, $calculator->add(0, 5));
    }

    // La somme de deux nbr négatif
    public function testAddWithNegatif(): void
    {
        $calculator = new Calculator();

        $this->assertSame(-5, $calculator->add(-2, -3));
    }

    public function testmultiplyReturnTest(): void
    {
        $calculator = new Calculator;

        $result = $calculator->multiply(33, 2);

        $this->assertSame(66, $result);
    }

    public function testsubtractReturnTest()
    {
        $calculator = new Calculator();

        $result = $calculator->subtract(33, 2);

        $this->assertSame(31, $result);
    }
}

