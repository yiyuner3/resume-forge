interface Props {
  onStart: () => void;
}

export default function Landing({ onStart }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

      <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-32">
        <nav className="flex items-center justify-between mb-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-xl font-bold">R</div>
            <span className="text-xl font-bold tracking-tight">ResumeForge</span>
          </div>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">GitHub →</a>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/20 rounded-full text-indigo-300 text-sm mb-8 border border-indigo-500/30">
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
            Powered by AI · Open Source
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6">
            Craft Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Perfect Resume</span>
          </h1>

          <p className="text-lg lg:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
            AI-powered resume builder with stunning templates, smart content suggestions,
            and one-click GitHub import. Land your dream job in minutes.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={onStart}
              className="px-8 py-4 bg-indigo-500 hover:bg-indigo-400 rounded-xl font-semibold text-lg transition-all hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/30"
            >
              Build Your Resume →
            </button>
            <a
              href="#features"
              className="px-8 py-4 border border-gray-700 hover:border-gray-500 rounded-xl font-semibold text-lg transition-all"
            >
              View Features
            </a>
          </div>
        </div>

        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32">
          {[
            { icon: "🤖", title: "AI-Powered", desc: "Smart content suggestions and resume optimization powered by GPT." },
            { icon: "🎨", title: "3 Stunning Templates", desc: "Modern, classic, and minimal designs — all ATS-friendly." },
            { icon: "🔗", title: "GitHub Import", desc: "Pull your repos and profile data with one click." },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
