<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\Project;
use Exception;

final class ProjectController
{
    private Project $projectModel;

    public function __construct()
    {
        $this->projectModel = new Project();
    }

    public function index(): void
    {
        try {
            $projects = $this->projectModel->getAll();
            echo json_encode(['data' => $projects]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to fetch projects']);
        }
    }

    public function show(int $id): void
    {
        try {
            $project = $this->projectModel->getById($id);
            if ($project) {
                echo json_encode(['data' => $project]);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Project not found']);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to fetch project']);
        }
    }

    public function store(): void
    {
        $payload = json_decode(file_get_contents('php://input'), true) ?? [];

        if (empty($payload['title'])) {
            http_response_code(400);
            echo json_encode(['error' => 'title is a required field']);
            return;
        }

        try {
            $id = $this->projectModel->create($payload);
            http_response_code(201);
            echo json_encode([
                'message' => 'Project created successfully',
                'id' => $id,
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to create project']);
        }
    }

    public function update(int $id): void
    {
        $payload = json_decode(file_get_contents('php://input'), true) ?? [];

        if (empty($payload['title'])) {
            http_response_code(400);
            echo json_encode(['error' => 'title is a required field']);
            return;
        }

        try {
            $success = $this->projectModel->update($id, $payload);
            if ($success) {
                echo json_encode(['message' => 'Project updated successfully']);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Project not found or not updated']);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to update project']);
        }
    }

    public function destroy(int $id): void
    {
        try {
            $success = $this->projectModel->delete($id);
            if ($success) {
                echo json_encode(['message' => 'Project deleted successfully']);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Project not found or already deleted']);
            }
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to delete project']);
        }
    }
}
