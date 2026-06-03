<?php

declare(strict_types=1);

namespace App\Routes;

use App\Controllers\EnquiryController;
use App\Controllers\HealthController;
use App\Controllers\ProjectController;
use App\Controllers\ServiceController;

final class ApiRoutes
{
    public static function handle(string $method, string $path): void
    {
        $normalizedPath = rtrim($path, '/');

        // Health check
        if ($method === 'GET' && str_ends_with($normalizedPath, '/health')) {
            (new HealthController())->index();
            return;
        }

        // --- Enquiries ---
        if ($method === 'GET' && str_ends_with($normalizedPath, '/enquiries')) {
            (new EnquiryController())->index();
            return;
        }
        if ($method === 'POST' && str_ends_with($normalizedPath, '/enquiries')) {
            (new EnquiryController())->store();
            return;
        }
        if ($method === 'PUT' && preg_match('#/enquiries/(\d+)$#', $normalizedPath, $matches)) {
            (new EnquiryController())->update((int) $matches[1]);
            return;
        }

        // --- Projects ---
        if ($method === 'GET' && str_ends_with($normalizedPath, '/projects')) {
            (new ProjectController())->index();
            return;
        }
        if ($method === 'GET' && preg_match('#/projects/(\d+)$#', $normalizedPath, $matches)) {
            (new ProjectController())->show((int) $matches[1]);
            return;
        }
        if ($method === 'POST' && str_ends_with($normalizedPath, '/projects')) {
            (new ProjectController())->store();
            return;
        }
        if ($method === 'PUT' && preg_match('#/projects/(\d+)$#', $normalizedPath, $matches)) {
            (new ProjectController())->update((int) $matches[1]);
            return;
        }
        if ($method === 'DELETE' && preg_match('#/projects/(\d+)$#', $normalizedPath, $matches)) {
            (new ProjectController())->destroy((int) $matches[1]);
            return;
        }

        // --- Services ---
        if ($method === 'GET' && str_ends_with($normalizedPath, '/services')) {
            (new ServiceController())->index();
            return;
        }
        if ($method === 'GET' && preg_match('#/services/(\d+)$#', $normalizedPath, $matches)) {
            (new ServiceController())->show((int) $matches[1]);
            return;
        }
        if ($method === 'POST' && str_ends_with($normalizedPath, '/services')) {
            (new ServiceController())->store();
            return;
        }
        if ($method === 'PUT' && preg_match('#/services/(\d+)$#', $normalizedPath, $matches)) {
            (new ServiceController())->update((int) $matches[1]);
            return;
        }
        if ($method === 'DELETE' && preg_match('#/services/(\d+)$#', $normalizedPath, $matches)) {
            (new ServiceController())->destroy((int) $matches[1]);
            return;
        }

        // Not Found
        http_response_code(404);
        echo json_encode(['error' => 'Route not found']);
    }
}
