interface SidebarProps {
  files: string[];
  currentFile: string | null;
  onFileSelect: (fileName: string) => void;
  onNewFile: () => void;
}

export const Sidebar = ({
  files,
  currentFile,
  onFileSelect,
  onNewFile,
}: SidebarProps) => {
  return (
    <div className="sidebar">
      <div className="file-list">
        <button
          className="btn primary"
          onClick={onNewFile}
          style={{ width: "100%", marginBottom: "12px" }}
        >
          New File
        </button>
        {files.map((file) => (
          <div
            key={file}
            className={`file-item ${currentFile === file ? "active" : ""}`}
            onClick={() => onFileSelect(file)}
          >
            {file}
          </div>
        ))}
      </div>
    </div>
  );
};
