import { ResumeData } from "../lib/types";

interface Props {
  resume: ResumeData;
}

export default function MinimalTemplate({ resume }: Props) {
  const { personal, experience, education, skills, projects } = resume;

  return (
    <div className="w-[210mm] bg-white shadow-2xl" style={{ minHeight: "297mm" }}>
      <div className="px-12 py-12 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-light text-gray-900 tracking-tight">{personal.name || "Your Name"}</h1>
          <p className="text-base text-gray-500 font-light mt-1">{personal.title || "Professional Title"}</p>
          {(personal.email || personal.phone || personal.location) && (
            <div className="flex flex-wrap gap-x-5 gap-y-0.5 mt-3 text-xs text-gray-400">
              {personal.email && <span>{personal.email}</span>}
              {personal.phone && <span>{personal.phone}</span>}
              {personal.location && <span>{personal.location}</span>}
              {personal.github && <span>gh/{personal.github}</span>}
              {personal.website && <span>{personal.website}</span>}
            </div>
          )}
        </div>

        {/* Summary */}
        {personal.summary && (
          <p className="text-sm text-gray-600 leading-relaxed max-w-prose">{personal.summary}</p>
        )}

        {/* Experience */}
        {experience.length > 0 && experience.some((e) => e.company) && (
          <section>
            <h2 className="text-xs font-medium text-gray-400 uppercase tracking-[0.25em] mb-5">Experience</h2>
            <div className="space-y-6">
              {experience.filter((e) => e.company).map((exp) => (
                <div key={exp.id} className="flex gap-6">
                  <div className="text-xs text-gray-300 font-light w-24 flex-shrink-0 pt-0.5">
                    {exp.startDate} — {exp.current ? "Now" : exp.endDate}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">{exp.position || "Position"} <span className="font-light text-gray-400">at {exp.company}</span></h3>
                    {exp.description && <p className="text-sm text-gray-500 mt-1 leading-relaxed">{exp.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && education.some((e) => e.school) && (
          <section>
            <h2 className="text-xs font-medium text-gray-400 uppercase tracking-[0.25em] mb-5">Education</h2>
            <div className="space-y-4">
              {education.filter((e) => e.school).map((edu) => (
                <div key={edu.id} className="flex gap-6">
                  <div className="text-xs text-gray-300 font-light w-24 flex-shrink-0 pt-0.5">
                    {edu.startDate} — {edu.endDate}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">{edu.school}</h3>
                    <p className="text-sm text-gray-500">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` · ${edu.gpa}` : ""}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-xs font-medium text-gray-400 uppercase tracking-[0.25em] mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="text-xs text-gray-600 px-3 py-1 bg-gray-50 rounded-full">{s}</span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && projects.some((p) => p.name) && (
          <section>
            <h2 className="text-xs font-medium text-gray-400 uppercase tracking-[0.25em] mb-5">Projects</h2>
            <div className="space-y-4">
              {projects.filter((p) => p.name).map((proj) => (
                <div key={proj.id}>
                  <h3 className="font-medium text-gray-800 text-sm">
                    {proj.url ? <a href={proj.url} target="_blank" rel="noreferrer" className="hover:underline">{proj.name}</a> : proj.name}
                    {proj.tech.length > 0 && <span className="font-light text-gray-400 ml-2">— {proj.tech.join(", ")}</span>}
                  </h3>
                  {proj.description && <p className="text-sm text-gray-500 mt-0.5">{proj.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
