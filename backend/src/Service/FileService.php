<?php
namespace App\Service;

class FileService {
    private string $dir;
    
    public function __construct() {
        $this->dir = __DIR__ . '/../../data/markdown';
        if (!is_dir($this->dir)) {
            mkdir($this->dir, 0755, true);
        }
    }
    
    public function listFiles(): array {
        $files = scandir($this->dir);
        return array_values(array_filter($files, fn($f) => str_ends_with($f, '.md')));
    }
    
    public function readFile(string $name): string {
        $path = $this->dir . '/' . basename($name);
        return file_exists($path) ? file_get_contents($path) : '';
    }
    
    public function saveFile(string $name, string $content): void {
        $path = $this->dir . '/' . basename($name);
        file_put_contents($path, $content);
    }
    
    public function deleteFile(string $name): void {
        $path = $this->dir . '/' . basename($name);
        if (file_exists($path)) {
            unlink($path);
        }
    }
}
