<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\Enquiry;
use Exception;

final class EnquiryController
{
    private Enquiry $enquiryModel;

    public function __construct()
    {
        $this->enquiryModel = new Enquiry();
    }

    public function index(): void
    {
        try {
            $enquiries = $this->enquiryModel->getAll();
            echo json_encode(['data' => $enquiries]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to fetch enquiries']);
        }
    }

    public function store(): void
    {
        $payload = json_decode(file_get_contents('php://input'), true) ?? [];

        if (empty($payload['full_name']) || empty($payload['phone']) || empty($payload['message'])) {
            http_response_code(400);
            echo json_encode(['error' => 'full_name, phone, and message are required fields']);
            return;
        }

        if (!empty($payload['service']) && empty($payload['service_required'])) {
            $payload['service_required'] = $payload['service'];
        }

        try {
            $id = $this->enquiryModel->create($payload);
            http_response_code(201);
            echo json_encode([
                'message' => 'Enquiry created successfully',
                'id' => $id,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to create enquiry']);
        }
    }

    public function update(int $id): void
    {
        $payload = json_decode(file_get_contents('php://input'), true) ?? [];

        if (empty($payload['status'])) {
            http_response_code(400);
            echo json_encode(['error' => 'status is required']);
            return;
        }

        try {
            $success = $this->enquiryModel->updateStatus($id, $payload['status']);
            if ($success) {
                echo json_encode(['message' => 'Enquiry status updated successfully']);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Enquiry not found or not updated']);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to update enquiry status']);
        }
    }
}
