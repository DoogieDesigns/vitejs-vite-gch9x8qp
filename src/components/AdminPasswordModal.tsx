import React, { useState } from "react";

interface Props {
  open: boolean;
  onCancel: () => void;
  onSuccess: () => void;
}

export default function AdminPasswordModal({
  open,
  onCancel,
  onSuccess,
}: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (password === "golf123") {
      setPassword("");
      setError("");
      onSuccess();
    } else {
      setError("Incorrect code");
    }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
      <p style={{ textAlign: "center" }}>
        <h3>Admin Access</h3>
        
  Enter admin code
</p>

<p
  style={{
    textAlign: "center",
    color: "#c62828",
    fontWeight: "bold",
    fontSize: 14,
    marginTop: 6
  }}
>
  Warning: Pressing Enter will delete all stored round history.
  This action cannot be undone.
</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        {error && <div style={{ color: "red", fontSize: 14 }}>{error}</div>}

        <div style={buttons}>
          <button onClick={onCancel}>Cancel</button>
          <button
  onClick={handleSubmit}
  style={{
    background: "#c62828",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: 6,
    fontWeight: "bold"
  }}
>
  Enter
</button>
        </div>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modal: React.CSSProperties = {
  background: "#fff",
  padding: 20,
  borderRadius: 10,
  width: 260,
  display: "flex",
  flexDirection: "column",
  gap: 10,
};

const input = {
  padding: 8,
  fontSize: 16,
};

const buttons = {
  display: "flex",
  justifyContent: "space-between",
};