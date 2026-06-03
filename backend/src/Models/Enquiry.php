<?php

declare(strict_types=1);

namespace App\Models;

use PDO;

final class Enquiry extends Model
{
    public function getAll(): array
    {
        $stmt = $this->db->query('SELECT * FROM enquiries ORDER BY created_at DESC');
        return $stmt->fetchAll();
    }

    public function getById(int $id): ?array
    {
        $stmt = $this->db->prepare('SELECT * FROM enquiries WHERE id = :id');
        $stmt->execute(['id' => $id]);
        $result = $stmt->fetch();
        return $result ?: null;
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare('
            INSERT INTO enquiries (full_name, email, phone, service_required, message, status) 
            VALUES (:full_name, :email, :phone, :service_required, :message, :status)
        ');
        
        $stmt->execute([
            'full_name' => $data['full_name'],
            'email' => $data['email'] ?? null,
            'phone' => $data['phone'],
            'service_required' => $data['service_required'] ?? null,
            'message' => $data['message'],
            'status' => $data['status'] ?? 'new',
        ]);

        return (int) $this->db->lastInsertId();
    }

    public function updateStatus(int $id, string $status): bool
    {
        $stmt = $this->db->prepare('UPDATE enquiries SET status = :status WHERE id = :id');
        return $stmt->execute([
            'status' => $status,
            'id' => $id,
        ]);
    }
}
