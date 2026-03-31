type Props = {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({
  open,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}: Props) {
  if (!open) return null;

  const overlay: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  };

  const box: React.CSSProperties = {
    background: "white",
    padding: 24,
    borderRadius: 10,
    width: "90%",
    maxWidth: 360,
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
  };

  const btnRow: React.CSSProperties = {
    marginTop: 20,
    display: "flex",
    gap: 10,
    justifyContent: "center",
  };

  return (
    <div style={overlay}>
      <div style={box}>
        <h3 style={{ marginBottom: 12 }}>{title}</h3>

        <p style={{ whiteSpace: "pre-line" }}>{message}</p>

        <div style={btnRow}>
          <button onClick={onCancel}>{cancelText}</button>

          <button
            onClick={onConfirm}
            style={{
              background: "#d32f2f",
              color: "white",
              border: "none",
              padding: "8px 14px",
              borderRadius: 4,
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}