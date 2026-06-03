<?php

declare(strict_types=1);

namespace App\Routes;

use App\Controllers\EnquiryController;
use App\Controllers\HealthController;

final class ApiRoutes
{
    public static function handle(string $method, string $path): void
    {
        $normalizedPath = rtrim($path, '/');

        if ($method === 'GET' && str_ends_with($normalizedPath, '/health')) {
            (new HealthController())->index();
            return;
        }

        if ($method === 'POST' && str_ends_with($normalizedPath, '/enquiries')) {
            (new EnquiryController())->store();
            return;
        }

        http_response_code(404);
        echo json_encode(['error' => 'Route not found']);
    }
}

