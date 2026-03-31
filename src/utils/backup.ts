// src/utils/backup.js

export function exportBackup() {
  const backupData = {
    currentRound: JSON.parse(localStorage.getItem("golf-current-round") || "null"),
    roundHistory: JSON.parse(localStorage.getItem("golf-round-history") || "[]"),
    exportDate: new Date().toISOString(),
    appVersion: "1.0"
  };

  const blob = new Blob([JSON.stringify(backupData, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `golf-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();

  URL.revokeObjectURL(url);
}

export function importBackup(file: File, onSuccess: () => void) {
  const reader = new FileReader();

  reader.onload = (event) => {
    try {
      const text = event?.target?.result;
      if (typeof text !== "string") {
        alert("Invalid backup file.");
        return;
      }
  
      const data = JSON.parse(text);
  
      if (!data.roundHistory) {
        alert("Invalid backup file.");
        return;
      }
  
      localStorage.setItem(
        "golf-round-history",
        JSON.stringify(data.roundHistory)
      );
  
      onSuccess();
    } catch {
      alert("Invalid backup file.");
    }
  };

  reader.readAsText(file);
}
