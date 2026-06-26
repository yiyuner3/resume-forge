import { ResumeData } from "../lib/types";

interface Props {
  resume: ResumeData;
}

export default function ClassicTemplate({ resume }: Props) {
  const { personal, experience, education, skills, projects } = resume;

  return (
    <div className="w-[210mm] bg-white shadow-2xl font-serif" style={{ minHeight: "297mm" }}>
      {/* Header */}
      <div className="px-12 pt-12 pb-6 border-b-2 border-gray-800 text-center">
        <h1 className="text-3xl font-bold tracking-wide text-gray-900 uppercase">{personal.name || "Your Name"}</h1>
        <p className="text-sm text-gray-600 mt-1">{personal.title || "Professional Title"}</p>
        {(personal.email || personal.phone || personal.location) && (
          <div className="flex justify-center flex-wrap gap-x-6 gap-y-1 mt-3 text-xs text-gray-500">
            {personal.email && <span>{personal.email}</span>}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.location && <span>{personal.location}</span>}
            {personal.github && <span>github.com/{personal.github}</span>}
            {personal.linkedin && <span>linkedin.com/in/{personal.linkedin}</span>}
            {personal.website && <span>{personal.website}</span>}
          </div>
        )}
      </div>

      <div className="px-12 py-6 space-y-5">
        {/* Summary */}
        {personal.summary && (
          <section>
            <h2 className="text-xs font-bold text-gray-800 uppercase tracking-[0.2em] border-b border-gray-300 pb-1 mb-3">Professional Summary</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{personal.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && experience.some((e) => e.company) && (
          <section>
            <h2 className="text-xs font-bold text-gray-800 uppercase tracking-[0.2em] border-b border-gray-300 pb-1 mb-3">Professional Experience</h2>
            <div className="space-y-4">
              {experience.filter((e) => e.company).map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-bold text-gray-800 text-sm">{exp.company}</h3>
                    <span className="text-xs text-gray-500">{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                  </div>
                  <p className="text-sm text-gray-600 italic">{exp.position}</p>
                  {exp.description && <p className="text-sm text-gray-700 mt-1">{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && education.some((e) => e.school) && (
          <section>
            <h2 className="text-xs font-bold text-gray-800 uppercase tracking-[0.2em] border-b border-gray-300 pb-1 mb-3">Education</h2>
            <div className="space-y-3">
              {education.filter((e) => e.school).map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-bold text-gray-800 text-sm">{edu.school}</h3>
                    <span className="text-xs text-gray-500">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <p className="text-sm text-gray-600">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` | GPA: ${edu.gpa}` : ""}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-xs font-bold text-gray-800 uppercase tracking-[0.2em] border-b border-gray-300 pb-1 mb-3">Skills</h2>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700">
              {skills.map((s, i) => (
                <span key={s}>{s}{i < skills.length - 1 ? " ·" : ""}</span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && projects.some((p) => p.name) && (
          <section>
            <h2 className="text-xs font-bold text-gray-800 uppercase tracking-[0.2em] border-b border-gray-300 pb-1 mb-3">Projects</h2>
            <div className="space-y-3">
              {projects.filter((p) => p.name).map((proj) => (
                <div key={proj.id}>
                  <h3 className="font-bold text-gray-800 text-sm">
                    {proj.url ? <a href={proj.url} target="_blank" rel="noreferrer">{proj.name}</a> : proj.name}
                  </h3>
                  {proj.tech.length > 0 && <p className="text-xs text-gray-500 italic">{proj.tech.join(", ")}</p>}
                  {proj.description && <p className="text-sm text-gray-700 mt-0.5">{proj.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
