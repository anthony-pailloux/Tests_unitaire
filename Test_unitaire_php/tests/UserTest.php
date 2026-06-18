<?php

namespace Test;

use App\UserValidator;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

class UserTest extends TestCase
{
    private UserValidator $userValidator;

    protected function setUp(): void
    {
        $this->userValidator = new UserValidator();
    }

    public function testValidUser(): void
    {
        $user = [
            "email" => "toto@gmail.com",
            "age" => 55,
            "password" => "totototo",
        ];

        $this->assertTrue($this->userValidator->user($user));
    }

    public function testUserEmail(): void
    {
        $user = [
            "email" => "totogmail.com",
            "age" => 55,
            "password" => "totototo",
        ];

        $this->assertFalse($this->userValidator->user($user));
    }

    public function testUserAge(): void
    {
        $user = [
            "email" => "toto@gmail.com",
            "age" => 8,
            "password" => "totototo",
        ];

        $this->assertFalse($this->userValidator->user($user));
    }

    public function testUserpassword(): void
    {
        $user = [
            "email" => "toto@gmail.com",
            "age" => 19,
            "password" => "toto",
        ];

        $this->assertFalse($this->userValidator->user($user));
    }

    public function testUserMissingField(): void
    {
        $user = [
            "email" => "toto@gmail.com",
            "password" => "totototo",
        ];

        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage("un des champs est manquant");

        $this->userValidator->user($user);
    }
}
