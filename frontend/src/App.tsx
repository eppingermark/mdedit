import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { EditorArea } from "./components/EditorArea";
import { Topbar } from "./components/Topbar";
import { StatusBar } from "./components/StatusBar";
import { Toast } from "./components/Toast";
import { api } from "./api/client";
import "./styles/layout.scss";

interface ToastState {
  show: boolean;
  message: string;
  type: "success" | "error";
}

export default function App() {
  const [files, setFiles] = useState<string[]>([]);
  const [currentFile, setCurrentFile] = useState<string | null>(null);
  const [content, setContent] = useState<string>("");
  const [isSaved, setIsSaved] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: "",
    type: "success",
  });

  const loadFiles = async () => {
    try {
      console.log("Loading files...");
      const fileList = await api.listFiles();
      console.log("Files loaded:", fileList);
      setFiles(fileList);
    } catch (error) {
      console.error("Failed to load files:", error);
      showToast("Failed to load files", "error");
    }
  };

  const loadFile = async (fileName: string) => {
    try {
      const response = await api.readFile(fileName);
      setContent(response.content);
      setCurrentFile(fileName);
      setIsSaved(true);
    } catch (error) {
      showToast("Failed to load file", "error");
    }
  };

  const saveFile = async () => {
    if (!currentFile) return;

    setIsSaving(true);
    try {
      await api.saveFile(currentFile, content);
      setIsSaved(true);
      showToast("File saved successfully", "success");
    } catch (error) {
      showToast("Failed to save file", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const createNewFile = () => {
    let fileName = prompt("Enter file name:");
    if (fileName && !fileName.endsWith(".md")) {
      fileName += ".md";
    }
    if (fileName) {
      setCurrentFile(fileName);
      setContent("");
      setIsSaved(false);
    }
  };

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ show: true, message, type });
  };

  const hideToast = () => {
    setToast({ show: false, message: "", type: "success" });
  };

  useEffect(() => {
    loadFiles();
  }, []);

  useEffect(() => {
    if (content !== "") {
      setIsSaved(false);
    }
  }, [content]);

  return (
    <div className="app">
      <Sidebar
        files={files}
        currentFile={currentFile}
        onFileSelect={loadFile}
        onNewFile={createNewFile}
      />
      <div className="main">
        <Topbar onSave={saveFile} isSaving={isSaving} />
        <EditorArea content={content} onChange={setContent} />
        <StatusBar currentFile={currentFile} isSaved={isSaved} />
      </div>
      {toast.show && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}
    </div>
  );
}
