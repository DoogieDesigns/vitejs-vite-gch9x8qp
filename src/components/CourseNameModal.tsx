import React, { useState } from "react";

export default function CourseNameModal({
  open,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  onCancel: () => void;
  onConfirm: (course: string) => void;
}) {
  const [course, setCourse] = useState("");

  if (!open) return null;

  const overlay: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  };

  const modal: React.CSSProperties = {
    background: "#fff",
    padding: 24,
    borderRadius: 10,
    width: "90%",
    maxWidth: 360,
    textAlign: "center",
  };

  const input: React.CSSProperties = {
    width: "100%",
    padding: 10,
    fontSize: 16,
    marginTop: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>Enter Course Name</h3>

        <input
          autoFocus
          placeholder="Course name"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && course.trim()) {
              onConfirm(course.trim());
              setCourse("");
            }
          }}
          style={input}
        />

        <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
          <button
            onClick={onCancel}
            style={{ flex: 1, padding: 10 }}
          >
            Cancel
          </button>

          <button
            onClick={() => {
              onConfirm(course.trim());
              setCourse("");
            }}
            disabled={!course.trim()}
            style={{
              flex: 1,
              padding: 10,
              background: "#2e7d32",
              color: "#fff",
              border: "none",
              borderRadius: 6,
            }}
          >
            Start Round
          </button>
        </div>
      </div>
    </div>
  );
}