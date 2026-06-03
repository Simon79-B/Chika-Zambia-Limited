<?php

declare(strict_types=1);

namespace App\Controllers;

final class EnquiryController
{
    public function store(): void
    {
        $payload = json_decode(file_get_contents('php://input'), true) ?? [];

        echo json_encode([
            'message' => 'Enquiry endpoint ready',
            'data' => $payload,
        ]);
    }
}

