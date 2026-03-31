import { useEffect, useState } from "react";
import EntryScreen from "./components/EntryScreen";
import SummaryScreen from "./components/SummaryScreen";
import HomeScreen from "./components/HomeScreen";
import HistoryScreen from "./components/HistoryScreen";
import InfoScreen from "./components/InfoScreen";
import ConfirmModal from "./components/ConfirmModal";
import { HoleEntry, StoredRound } from "./data/models";
import { loadRound, saveRound, loadHistory, saveHistory } from "./data/storage";
import AdminPasswordModal from "./components/AdminPasswordModal";
import AppHeader from "./components/AppHeader";
import CourseNameModal from "./components/CourseNameModal";


type Screen = "home" | "entry" | "summary" | "history" | "info";


export default function App() {
  const stored = loadRound();

  const [screen, setScreen] = useState<Screen>("home");
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [screen]);
  const [currentHole, setCurrentHole] = useState(stored?.currentHole ?? 1);
  const [isFinalized, setIsFinalized] = useState(stored?.isFinalized ?? false);

  const [showNewRoundConfirm, setShowNewRoundConfirm] = useState(false);

  const [showFinalizeConfirm, setShowFinalizeConfirm] = useState(false);
  const [showNoStrokeWarning, setShowNoStrokeWarning] = useState(false);
  const [showClearHistoryConfirm, setShowClearHistoryConfirm] = useState(false);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  
  const [courseName, setCourseName] = useState("");

  const [activeCourse, setActiveCourse] = useState("");

  const [holes, setHoles] = useState<HoleEntry[]>(
    stored?.holes ?? [{
      hole: 1,
      par: 4,
      strokes: 0,
      putts: 0,
      penalties: 0,
    }]
  );

  useEffect(() => {
  }, [courseName]);

  const [roundHistory, setRoundHistory] =
    useState<StoredRound[]>(() => loadHistory() ?? []);

    const handleFinalizeRound = () => {

      const hasStrokes = holes.some(h => (h.strokes ?? 0) > 0);
    
      if (!hasStrokes) {
        setShowNoStrokeWarning(true);
        return;
      }
    
      const storedRound: StoredRound = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        course: activeCourse || "Home Course",
        holes: holes.map(h => ({ ...h })),
      };
    
      setRoundHistory(prev => [...prev, storedRound]);
      setIsFinalized(true);
    };

  const handleClearRound = () => {
    
    
      const fresh: HoleEntry = {
      hole: 1,
      par: 4,
      strokes: 0,
      putts: 0,
      penalties: 0,
    };
  
    setHoles([fresh]);
    setCurrentHole(1);
    setIsFinalized(false);
    setCourseName("");
  };

   useEffect(() => {
    saveRound({ holes, currentHole, isFinalized });
  }, [holes, currentHole, isFinalized]);

  useEffect(() => {
    saveHistory(roundHistory);
  }, [roundHistory]);

  const validRounds = roundHistory.filter(
    r => r.holes?.some(h => (h.strokes ?? 0) > 0)
  );

  return (
    <div
  style={{
    minHeight: "100vh",
    background: "#f4f6f8",
    display: "flex",
    justifyContent: "center",
    padding: 16
  }}
>
  <div
    style={{
      width: "100%",
      maxWidth: 420,
      background: "white",
      borderRadius: 12,
      boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
      padding: 16
    }}
  >
    {screen !== "home" && (
  <AppHeader screen={screen} courseName={courseName} />
)}

  {screen === "entry" && (
        <EntryScreen
        holes={holes}
        setHoles={setHoles}
        currentHole={currentHole}
        setCurrentHole={setCurrentHole}
        onShowSummary={() => setScreen("summary")}
        isFinalized={isFinalized}
        jumpToHole={null}
      />
        
      )}
      
      {screen === "history" && ( 
      <HistoryScreen
  history={roundHistory}
  setHistory={setRoundHistory}
  setScreen={setScreen}
/>
 )}

{screen === "home" && (
  <HomeScreen
  onStartNew={() => setShowNewRoundConfirm(true)}
  onResume={() => setScreen("entry")}
  onGoSummary={() => setScreen("summary")}
  onGoHistory={() => setScreen("history")}
  onGoInfo={() => setScreen("info")}
  
  
/>
)}

{screen === "info" && (
  <InfoScreen
  roundsCount={validRounds.length}
    onBack={() => setScreen("home")}
    onClearHistory={() => setShowAdminModal(true)}
  />
)}

      {screen === "summary" && (
        <SummaryScreen
          holes={holes}
          isFinalized={isFinalized}
          onFinalizeRound={() => setShowFinalizeConfirm(true)}
          onClearRound={handleClearRound}
          onSelectHole={(n) => {
            if (isFinalized) return;
            setCurrentHole(n);
            setScreen("entry");
          }}
          setScreen={setScreen}
        />
      )}
      
      <ConfirmModal
  open={showNewRoundConfirm}
  title="Start a NEW round?"
  message={
    "This will erase the current round in progress.\n\nRound history will NOT be affected."
  }
  confirmText="Start New Round"
  cancelText="Cancel"
  onCancel={() => setShowNewRoundConfirm(false)}
  onConfirm={() => {
    setShowNewRoundConfirm(false);
    setShowCourseModal(true);
  }}
/>
<ConfirmModal
  open={showNoStrokeWarning}
  title="No Strokes Recorded"
  message={
    "This round has no recorded strokes.\n\nEnter at least one hole before finalizing."
  }
  confirmText="OK"
  cancelText=""
  onCancel={() => setShowNoStrokeWarning(false)}
  onConfirm={() => setShowNoStrokeWarning(false)}
/>
<CourseNameModal
  open={showCourseModal}
  onCancel={() => setShowCourseModal(false)}
  onConfirm={(course) => {
    const name = course.trim();
   
    setActiveCourse(name);
    setCourseName(name);   // keeps UI working if used elsewhere
    setShowCourseModal(false);
    handleClearRound();
    setScreen("entry");
  }}
/>
  
  <ConfirmModal
  open={showFinalizeConfirm}
  title="Finalize Round?"
  message={
    "This will lock the round and save it to history.\n\nYou will no longer be able to edit this round."
  }
  confirmText="Finalize Round"
  cancelText="Cancel"
  onCancel={() => setShowFinalizeConfirm(false)}
    onConfirm={() => {
    setShowFinalizeConfirm(false);
    handleFinalizeRound();
  }}
/>
<ConfirmModal
  open={showClearHistoryConfirm}
  title="Delete All History?"
  message={
    "This will permanently erase all stored rounds.\n\nThis action cannot be undone."
  }
  confirmText="Delete History"
  cancelText="Cancel"
  onCancel={() => setShowClearHistoryConfirm(false)}
  onConfirm={() => {
    setShowClearHistoryConfirm(false);
    setRoundHistory([]);
    saveHistory([]);
    setScreen("home");
  }}
/>
<AdminPasswordModal
  open={showAdminModal}
  onCancel={() => setShowAdminModal(false)}
  onSuccess={() => {
    setShowAdminModal(false);
    setRoundHistory([]);
    saveHistory([]);
    setScreen("home");
  }}
/>
</div>
</div>
);
}