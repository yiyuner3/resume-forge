import { useState } from "react";
import { ResumeData, Experience, Education, Project, newId } from "../lib/types";
import { importFromGitHub } from "../lib/github";
import { aiEnhance } from "../lib/ai";
import { Plus, Trash2, Github, Sparkles, Loader2 } from "lucide-react";

interface Props {
  resume: ResumeData;
  updateResume: (fn: (d: ResumeData) => ResumeData) => void;
}

export default function Editor({ resume, updateResume }: Props) {
  const { personal, experience, education, skills, projects } = resume;
  const [ghUsername, setGhUsername] = useState("");
  const [importing, setImporting] = useState(false);
  const [enhancing, setEnhancing] = useState<string | null>(null);

  const setPersonal = (key: string, val: string) =>
    updateResume((d) => ({ ...d, personal: { ...d.personal, [key]: val } }));

  const handleGitHubImport = async () => {
    if (!ghUsername.trim()) return;
    setImporting(true);
    try {
      const data = await importFromGitHub(ghUsername.trim());
      updateResume((d) => ({
        ...d,
        personal: { ...d.personal, ...data.personal },
        projects: [...d.projects, ...(data.projects || [])],
      }));
    } catch (err) {
      console.error("GitHub import failed:", err);
    } finally {
      setImporting(false);
    }
  };

  const handleEnhance = async (id: string, type: "summary" | "experience" | "project", currentText: string) => {
    if (!currentText.trim()) return;
    setEnhancing(id);
    try {
      const result = await aiEnhance(currentText, type);
      if (type === "summary") {
        updateResume((d) => ({ ...d, personal: { ...d.personal, summary: result } }));
      } else if (type === "experience") {
        updateResume((d) => ({
          ...d,
          experience: d.experience.map((e) => (e.id === id ? { ...e, description: result } : e)),
        }));
      } else if (type === "project") {
        updateResume((d) => ({
          ...d,
          projects: d.projects.map((p) => (p.id === id ? { ...p, description: result } : p)),
        }));
      }
    } catch (err) {
      console.error("AI enhance failed:", err);
      alert("AI enhancement failed. Check your API key in Settings.");
    } finally {
      setEnhancing(null);
    }
  };

  const addExperience = () =>
    updateResume((d) => ({
      ...d,
      experience: [...d.experience, { id: newId(), company: "", position: "", startDate: "", endDate: "", current: false, description: "", highlights: [] }],
    }));

  const updateExperience = (id: string, key: string, val: string | boolean) =>
    updateResume((d) => ({
      ...d,
      experience: d.experience.map((e) => (e.id === id ? { ...e, [key]: val } : e)),
    }));

  const removeExperience = (id: string) =>
    updateResume((d) => ({ ...d, experience: d.experience.filter((e) => e.id !== id) }));

  const addEducation = () =>
    updateResume((d) => ({
      ...d,
      education: [...d.education, { id: newId(), school: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" }],
    }));

  const updateEducation = (id: string, key: string, val: string) =>
    updateResume((d) => ({
      ...d,
      education: d.education.map((e) => (e.id === id ? { ...e, [key]: val } : e)),
    }));

  const removeEducation = (id: string) =>
    updateResume((d) => ({ ...d, education: d.education.filter((e) => e.id !== id) }));

  const setSkills = (val: string) =>
    updateResume((d) => ({ ...d, skills: val.split(",").map((s) => s.trim()).filter(Boolean) }));

  const addProject = () =>
    updateResume((d) => ({
      ...d,
      projects: [...d.projects, { id: newId(), name: "", description: "", url: "", tech: [] }],
    }));

  const updateProject = (id: string, key: string, val: string) =>
    updateResume((d) => ({
      ...d,
      projects: d.projects.map((p) => (p.id === id ? { ...p, [key]: val } : p)),
    }));

  const updateProjectTech = (id: string, val: string) =>
    updateResume((d) => ({
      ...d,
      projects: d.projects.map((p) => (p.id === id ? { ...p, tech: val.split(",").map((s) => s.trim()).filter(Boolean) } : p)),
    }));

  const removeProject = (id: string) =>
    updateResume((d) => ({ ...d, projects: d.projects.filter((p) => p.id !== id) }));

  const EnhanceBtn = ({ id, type, text }: { id: string; type: "summary" | "experience" | "project"; text: string }) => (
    <button
      onClick={() => handleEnhance(id, type, text)}
      disabled={!!enhancing}
      className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors disabled:opacity-50"
      title="AI Enhance"
    >
      {enhancing === id ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
      {enhancing === id ? "Enhancing..." : "AI Enhance"}
    </button>
  );

  const inputClass = "w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all";
  const labelClass = "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1";

  return (
    <div className="p-6 space-y-8">
      {/* GitHub Import */}
      <section className="p-4 bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl">
        <div className="flex items-center gap-2 mb-3">
          <Github size={18} className="text-white" />
          <h2 className="text-sm font-bold text-white">Import from GitHub</h2>
        </div>
        <div className="flex gap-2">
          <input
            className="flex-1 px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400"
            placeholder="Enter GitHub username..."
            value={ghUsername}
            onChange={(e) => setGhUsername(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGitHubImport()}
          />
          <button
            onClick={handleGitHubImport}
            disabled={importing}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 disabled:bg-gray-600 text-white text-sm font-medium rounded-lg transition-colors"
          >
            {importing ? "..." : "Import"}
          </button>
        </div>
      </section>

      {/* Personal Info */}
      <section>
        <h2 className="text-lg font-bold text-gray-800 mb-4">📋 Personal Info</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["name", "Full Name"], ["title", "Professional Title"], ["email", "Email"], ["phone", "Phone"],
            ["location", "Location"], ["website", "Website"], ["github", "GitHub Username"], ["linkedin", "LinkedIn URL"],
          ].map(([key, placeholder]) => (
            <div key={key} className={key === "name" || key === "title" ? "col-span-2" : ""}>
              <label className={labelClass}>{placeholder}</label>
              <input
                className={inputClass}
                placeholder={placeholder}
                value={(personal as unknown as Record<string, string>)[key]}
                onChange={(e) => setPersonal(key, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <label className={labelClass}>Professional Summary</label>
            <EnhanceBtn id="summary" type="summary" text={personal.summary} />
          </div>
          <textarea
            className={inputClass + " h-24 resize-none"}
            placeholder="Brief summary of your professional background..."
            value={personal.summary}
            onChange={(e) => setPersonal("summary", e.target.value)}
          />
        </div>
      </section>

      {/* Experience */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">💼 Experience</h2>
          <button onClick={addExperience} className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
            <Plus size={14} /> Add
          </button>
        </div>
        {experience.map((exp: Experience) => (
          <div key={exp.id} className="mb-4 p-4 border border-gray-200 rounded-xl space-y-3 relative">
            <button onClick={() => removeExperience(exp.id)} className="absolute top-3 right-3 text-gray-300 hover:text-red-400 transition-colors">
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Company</label>
                <input className={inputClass} placeholder="Company" value={exp.company} onChange={(e) => updateExperience(exp.id, "company", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Position</label>
                <input className={inputClass} placeholder="Position" value={exp.position} onChange={(e) => updateExperience(exp.id, "position", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Start Date</label>
                <input className={inputClass} placeholder="2020-01" value={exp.startDate} onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>End Date</label>
                <input className={inputClass} placeholder="2023-12" disabled={exp.current} value={exp.current ? "" : exp.endDate} onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)} />
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-500">
              <input type="checkbox" checked={exp.current} onChange={(e) => updateExperience(exp.id, "current", e.target.checked)} />
              I currently work here
            </label>
            <div className="flex items-center justify-between">
              <label className={labelClass}>Description</label>
              <EnhanceBtn id={exp.id} type="experience" text={exp.description} />
            </div>
            <textarea className={inputClass + " h-20 resize-none"} placeholder="Describe your responsibilities and achievements..." value={exp.description} onChange={(e) => updateExperience(exp.id, "description", e.target.value)} />
          </div>
        ))}
      </section>

      {/* Education */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">🎓 Education</h2>
          <button onClick={addEducation} className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
            <Plus size={14} /> Add
          </button>
        </div>
        {education.map((edu: Education) => (
          <div key={edu.id} className="mb-4 p-4 border border-gray-200 rounded-xl space-y-3 relative">
            <button onClick={() => removeEducation(edu.id)} className="absolute top-3 right-3 text-gray-300 hover:text-red-400 transition-colors">
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>School</label>
                <input className={inputClass} placeholder="University" value={edu.school} onChange={(e) => updateEducation(edu.id, "school", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Degree</label>
                <input className={inputClass} placeholder="Bachelor's" value={edu.degree} onChange={(e) => updateEducation(edu.id, "degree", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Field of Study</label>
                <input className={inputClass} placeholder="Computer Science" value={edu.field} onChange={(e) => updateEducation(edu.id, "field", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>GPA</label>
                <input className={inputClass} placeholder="3.8/4.0" value={edu.gpa} onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Start</label>
                <input className={inputClass} placeholder="2020" value={edu.startDate} onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>End</label>
                <input className={inputClass} placeholder="2024" value={edu.endDate} onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)} />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-lg font-bold text-gray-800 mb-4">🛠️ Skills</h2>
        <div>
          <label className={labelClass}>Enter skills (comma-separated)</label>
          <input
            className={inputClass}
            placeholder="React, TypeScript, Python, Docker..."
            value={skills.join(", ")}
            onChange={(e) => setSkills(e.target.value)}
          />
        </div>
      </section>

      {/* Projects */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">🚀 Projects</h2>
          <button onClick={addProject} className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
            <Plus size={14} /> Add
          </button>
        </div>
        {projects.map((proj: Project) => (
          <div key={proj.id} className="mb-4 p-4 border border-gray-200 rounded-xl space-y-3 relative">
            <button onClick={() => removeProject(proj.id)} className="absolute top-3 right-3 text-gray-300 hover:text-red-400 transition-colors">
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Project Name</label>
                <input className={inputClass} placeholder="My Project" value={proj.name} onChange={(e) => updateProject(proj.id, "name", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>URL</label>
                <input className={inputClass} placeholder="https://github.com/..." value={proj.url} onChange={(e) => updateProject(proj.id, "url", e.target.value)} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Tech Stack (comma-separated)</label>
              <input
                className={inputClass}
                placeholder="React, Node.js, MongoDB"
                value={proj.tech.join(", ")}
                onChange={(e) => updateProjectTech(proj.id, e.target.value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <label className={labelClass}>Description</label>
              <EnhanceBtn id={proj.id} type="project" text={proj.description} />
            </div>
            <textarea className={inputClass + " h-16 resize-none"} placeholder="Brief project description..." value={proj.description} onChange={(e) => updateProject(proj.id, "description", e.target.value)} />
          </div>
        ))}
      </section>
    </div>
  );
}