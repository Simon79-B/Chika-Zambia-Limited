<?php

declare(strict_types=1);

namespace App\Controllers;

final class HealthController
{
    public function index(): void
    {
        echo json_encode([
            'status' => 'ok',
            'service' => 'Chika Zambia Limited API',
        ]);
    }
}

