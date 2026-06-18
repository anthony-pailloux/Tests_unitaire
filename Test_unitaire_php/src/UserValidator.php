<?php

namespace App;

use InvalidArgumentException;

class UserValidator
{
    public function user(array $user): bool
    {
        if (!isset($user["email"]) || !isset($user["age"]) || !isset($user["password"])) {
            throw new InvalidArgumentException("un des champs est manquant");
        }

        if (!is_string($user["email"]) || !is_int($user["age"]) || !is_string($user["password"])) {
            return false;
        }

        if (!str_contains($user["email"], '@')) {
            return false;
        }

        if ($user["age"] < 18) {
            return false;
        }

        if (strlen($user["password"]) < 8) {
            return false;
        }

        return true;
    }
}
