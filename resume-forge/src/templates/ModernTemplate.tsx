import { ResumeData } from "../lib/types";

interface Props {
  resume: ResumeData;
}

export default function ModernTemplate({ resume }: Props) {
  const { personal, experience, education, skills, projects } = resume;
  const initials = personal.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="w-[210mm] bg-white shadow-2xl" style={{ minHeight: "297mm" }}>
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-10 pt-12 pb-8 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">{personal.name || "Your Name"}</h1>
            <p className="text-lg text-indigo-200 mt-1">{personal.title || "Professional Title"}</p>
          </div>
          <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center text-2xl font-bold backdrop-blur-sm">
            {initials || "YN"}
          </div>
        </div>
        {(personal.email || personal.phone || personal.location) && (
          <div className="flex flex-wrap gap-4 mt-6 text-sm text-indigo-200">
            {personal.email && <span>📧 {personal.email}</span>}
            {personal.phone && <span>📱 {personal.phone}</span>}
            {personal.location && <span>📍 {personal.location}</span>}
            {personal.github && <span>🐙 {personal.github}</span>}
            {personal.website && <span>🌐 {personal.website}</span>}
          </div>
        )}
      </div>

      <div className="px-10 py-8 space-y-6">
        {/* Summary */}
        {personal.summary && (
          <section>
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">About</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{personal.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && experience.some((e) => e.company) && (
          <section>
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-3">Experience</h2>
            <div className="space-y-4">
              {experience.filter((e) => e.company).map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-semibold text-gray-800">{exp.position || "Position"}</h3>
                    <span className="text-xs text-gray-400">{exp.startDate}{exp.endDate ? ` — ${exp.endDate}` : exp.current ? " — Present" : ""}</span>
                  </div>
                  <p className="text-sm text-gray-500 font-medium">{exp.company}</p>
                  {exp.description && <p className="text-sm text-gray-600 mt-1">{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && education.some((e) => e.school) && (
          <section>
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-3">Education</h2>
            <div className="space-y-3">
              {education.filter((e) => e.school).map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-semibold text-gray-800">{edu.school}</h3>
                    <span className="text-xs text-gray-400">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <p className="text-sm text-gray-500">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` · GPA: ${edu.gpa}` : ""}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <span key={s} className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs font-medium">{s}</span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && projects.some((p) => p.name) && (
          <section>
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-3">Projects</h2>
            <div className="space-y-3">
              {projects.filter((p) => p.name).map((proj) => (
                <div key={proj.id}>
                  <h3 className="font-semibold text-gray-800 text-sm">
                    {proj.url ? <a href={proj.url} target="_blank" rel="noreferrer" className="hover:text-indigo-600">{proj.name}</a> : proj.name}
                  </h3>
                  {proj.description && <p className="text-xs text-gray-600 mt-0.5">{proj.description}</p>}
                  {proj.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.tech.map((t) => <span key={t} className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{t}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
