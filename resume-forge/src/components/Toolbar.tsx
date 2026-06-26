import { TemplateKey, ResumeData } from "../lib/types";
import { Download, Settings } from "lucide-react";

interface Props {
  template: TemplateKey;
  setTemplate: (t: TemplateKey) => void;
  onSettingsOpen: () => void;
}

const templates: { key: TemplateKey; label: string }[] = [
  { key: "modern", label: "Modern" },
  { key: "classic", label: "Classic" },
  { key: "minimal", label: "Minimal" },
];

export default function Toolbar({ template, setTemplate, onSettingsOpen }: Props) {
  const handlePrint = () => window.print();

  return (
    <header className="no-print sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">R</div>
        <span className="font-semibold text-gray-800 hidden sm:inline">ResumeForge</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex bg-gray-100 rounded-lg p-1">
          {templates.map((t) => (
            <button
              key={t.key}
              onClick={() => setTemplate(t.key)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                template === t.key ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          onClick={onSettingsOpen}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          title="AI Settings"
        >
          <Settings size={18} />
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition-colors"
        >
          <Download size={16} />
          <span className="hidden sm:inline">Download PDF</span>
        </button>
      </div>
    </header>
  );
}