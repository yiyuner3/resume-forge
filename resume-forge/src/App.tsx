import { useState, useCallback } from "react";
import { ResumeData, TemplateKey, createEmptyResume } from "./lib/types";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import Toolbar from "./components/Toolbar";
import SettingsModal from "./components/SettingsModal";
import Landing from "./components/Landing";
import Footer from "./components/Footer";

export default function App() {
  const [resume, setResume] = useState<ResumeData>(createEmptyResume);
  const [template, setTemplate] = useState<TemplateKey>("modern");
  const [started, setStarted] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const updateResume = useCallback((fn: (d: ResumeData) => ResumeData) => {
    setResume((prev) => fn(prev));
  }, []);

  if (!started) {
    return <Landing onStart={() => setStarted(true)} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Toolbar template={template} setTemplate={setTemplate} onSettingsOpen={() => setSettingsOpen(true)} />
      <main className="flex-1 flex flex-col lg:flex-row gap-0">
        <div className="w-full lg:w-[480px] lg:min-w-[400px] border-r border-gray-200 bg-white overflow-y-auto" style={{ height: "calc(100vh - 64px)" }}>
          <Editor resume={resume} updateResume={updateResume} />
        </div>
        <div className="flex-1 bg-gray-100 flex items-start justify-center p-6 overflow-y-auto" style={{ height: "calc(100vh - 64px)" }}>
          <Preview resume={resume} template={template} />
        </div>
      </main>
      <Footer />
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}