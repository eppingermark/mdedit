<?php
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use App\Service\FileService;

class FileController {
    private FileService $service;
    
    public function __construct(FileService $service) {
        $this->service = $service;
    }

    #[Route('/api/files', methods:['GET'])]
    public function list(): JsonResponse {
        return new JsonResponse($this->service->listFiles());
    }

    #[Route('/api/file', methods:['GET'])]
    public function read(Request $r): JsonResponse {
        $name = $r->query->get('name');
        return new JsonResponse(['content' => $this->service->readFile($name)]);
    }

    #[Route('/api/file', methods:['POST'])]
    public function save(Request $r): JsonResponse {
        $data = json_decode($r->getContent(), true);
        $this->service->saveFile($data['name'], $data['content']);
        return new JsonResponse(['ok' => true]);
    }

    #[Route('/api/file', methods:['DELETE'])]
    public function delete(Request $r): JsonResponse {
        $name = $r->query->get('name');
        $this->service->deleteFile($name);
        return new JsonResponse(['ok' => true]);
    }
}
