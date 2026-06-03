<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\Service;
use Exception;

final class ServiceController
{
    private Service $serviceModel;

    public function __construct()
    {
        $this->serviceModel = new Service();
    }

    public function index(): void
    {
        try {
            $services = $this->serviceModel->getAll();
            echo json_encode(['data' => $services]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to fetch services']);
        }
    }

    public function show(int $id): void
    {
        try {
            $service = $this->serviceModel->getById($id);
            if ($service) {
                echo json_encode(['data' => $service]);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Service not found']);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to fetch service']);
        }
    }

    public function store(): void
    {
        $payload = json_decode(file_get_contents('php://input'), true) ?? [];

        if (empty($payload['name'])) {
            http_response_code(400);
            echo json_encode(['error' => 'name is a required field']);
            return;
        }

        try {
            $id = $this->serviceModel->create($payload);
            http_response_code(201);
            echo json_encode([
                'message' => 'Service created successfully',
                'id' => $id,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to create service']);
        }
    }

    public function update(int $id): void
    {
        $payload = json_decode(file_get_contents('php://input'), true) ?? [];

        if (empty($payload['name'])) {
            http_response_code(400);
            echo json_encode(['error' => 'name is a required field']);
            return;
        }

        try {
            $success = $this->serviceModel->update($id, $payload);
            if ($success) {
                echo json_encode(['message' => 'Service updated successfully']);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Service not found or not updated']);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to update service']);
        }
    }

    public function destroy(int $id): void
    {
        try {
            $success = $this->serviceModel->delete($id);
            if ($success) {
                echo json_encode(['message' => 'Service deleted successfully']);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Service not found or already deleted']);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to delete service']);
        }
    }
}
