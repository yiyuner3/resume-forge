import { useState, useEffect } from "react";
import { Sparkles, X } from "lucide-react";
import { setApiKey, getApiKey } from "../lib/ai";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SettingsModal({ open, onClose }: Props) {
  const [key, setKey] = useState("");

  useEffect(() => {
    setKey(getApiKey());
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={18} />
        </button>
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
          <Sparkles size={18} className="text-indigo-500" /> AI Settings
        </h2>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          OpenAI API Key
        </label>
        <input
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
          type="password"
          placeholder="sk-..."
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
        <p className="text-xs text-gray-400 mt-2">
          Your key is stored locally in your browser and never sent to our servers.
        </p>
        <button
          onClick={() => { setApiKey(key); onClose(); }}
          className="mt-4 w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors"
        >
          Save
        </button>
      </div>
    </div>
  );
}