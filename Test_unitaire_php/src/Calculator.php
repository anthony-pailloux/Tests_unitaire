<?php

namespace App;

// class
class Calculator {
    // Methode
    public function add(int $a, int $b): int
    {
        return $a + $b;
    }

   public function multiply(int $a, int $b): int
   {
        return $a * $b;
   } 
    
   public function subtract(int $a, int $b): int
   {
        return $a - $b;
   }
}   

