<?php

declare(strict_types=1);

namespace App\Models;

use PDO;

final class Project extends Model
{
    public function getAll(): array
    {
        $stmt = $this->db->query('SELECT * FROM projects ORDER BY created_at DESC');
        return $stmt->fetchAll();
    }

    public function getById(int $id): ?array
    {
        $stmt = $this->db->prepare('SELECT * FROM projects WHERE id = :id');
        $stmt->execute(['id' => $id]);
        $result = $stmt->fetch();
        return $result ?: null;
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare('
            INSERT INTO projects (title, location, description, status, started_at, completed_at) 
            VALUES (:title, :location, :description, :status, :started_at, :completed_at)
        ');
        
        $stmt->execute([
            'title' => $data['title'],
            'location' => $data['location'] ?? null,
            'description' => $data['description'] ?? null,
            'status' => $data['status'] ?? 'planned',
            'started_at' => $data['started_at'] ?? null,
            'completed_at' => $data['completed_at'] ?? null,
        ]);

        return (int) $this->db->lastInsertId();
    }

    public function update(int $id, array $data): bool
    {
        $stmt = $this->db->prepare('
            UPDATE projects 
            SET title = :title, location = :location, description = :description, 
                status = :status, started_at = :started_at, completed_at = :completed_at
            WHERE id = :id
        ');
        
        return $stmt->execute([
            'title' => $data['title'],
            'location' => $data['location'] ?? null,
            'description' => $data['description'] ?? null,
            'status' => $data['status'] ?? 'planned',
            'started_at' => $data['started_at'] ?? null,
            'completed_at' => $data['completed_at'] ?? null,
            'id' => $id,
        ]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare('DELETE FROM projects WHERE id = :id');
        return $stmt->execute(['id' => $id]);
    }
}
