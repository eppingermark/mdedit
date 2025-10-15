interface TopbarProps {
  onSave: () => void;
  isSaving: boolean;
}

export const Topbar = ({ onSave, isSaving }: TopbarProps) => {
  return (
    <div className="topbar">
      <h1 style={{ margin: 0, fontSize: "18px", fontWeight: "600" }}>
        MD Editor
      </h1>
      <button className="btn primary" onClick={onSave} disabled={isSaving}>
        {isSaving ? "Saving..." : "Save"}
      </button>
    </div>
  );
};
