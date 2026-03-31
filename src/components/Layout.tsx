import React from "react";

export default function Layout({
  children,
  footer
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh"
      }}
    >
      {/* Scrollable content */}
      <div
        style={{
          flex: 1,
          overflowY: "auto"
        }}
      >
        {children}
      </div>

      {/* Bottom anchored buttons */}
      {footer && (
        <div
          style={{
            borderTop: "1px solid #ddd",
            padding: 12,
            display: "flex",
            gap: 12,
            background: "#fff"
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}