const API_BASE = "http://localhost:8000/api";

export interface FileContent {
  content: string;
}

export interface SaveFileRequest {
  name: string;
  content: string;
}

export const api = {
  async listFiles(): Promise<string[]> {
    console.log("Making request to:", `${API_BASE}/files`);
    const response = await fetch(`${API_BASE}/files`);
    console.log("Response status:", response.status);
    if (!response.ok) throw new Error("Failed to list files");
    const data = await response.json();
    console.log("Response data:", data);
    return data;
  },

  async readFile(name: string): Promise<FileContent> {
    const response = await fetch(
      `${API_BASE}/file?name=${encodeURIComponent(name)}`,
    );
    if (!response.ok) throw new Error("Failed to read file");
    return response.json();
  },

  async saveFile(name: string, content: string): Promise<{ ok: boolean }> {
    const response = await fetch(`${API_BASE}/file`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, content }),
    });
    if (!response.ok) throw new Error("Failed to save file");
    return response.json();
  },

  async deleteFile(name: string): Promise<{ ok: boolean }> {
    const response = await fetch(
      `${API_BASE}/file?name=${encodeURIComponent(name)}`,
      {
        method: "DELETE",
      },
    );
    if (!response.ok) throw new Error("Failed to delete file");
    return response.json();
  },
};
