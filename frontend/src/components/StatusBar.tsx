interface StatusBarProps {
  currentFile: string | null;
  isSaved: boolean;
}

export const StatusBar = ({ currentFile, isSaved }: StatusBarProps) => {
  return (
    <div className="status-bar">
      {currentFile
        ? `${currentFile} ${isSaved ? "Saved" : "Unsaved"}`
        : "No file selected"}
    </div>
  );
};
