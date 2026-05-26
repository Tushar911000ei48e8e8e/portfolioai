export default function MinimalTemplate({ data }) {
  const { name = 'Your Name', role = 'Developer', tagline, bio, skills = '', email, projects = [], cta_text } = data
  const skillList = skills.split(',').map(s => s.trim()).filter(Boolean)

  return (
    <div className="bg-[#fafaf9] text-[#1a1a1a] min-h-full font-sans">
      {/* Nav */}
      <nav className="flex items-center justify-between px-12 py-6 border-b border-[#e8e8e4]">
        <span className="font-serif text-xl">{name}</span>
        <div className="flex gap-7 text-xs text-[#999]">
          <a href="#" className="hover:text-[#1a1a1a] transition-colors">Work</a>
          <a href="#" className="hover:text-[#1a1a1a] transition-colors">About</a>
          <a href="#" className="hover:text-[#1a1a1a] transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <div className="px-12 py-24 max-w-3xl">
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#999] mb-5">{role}</p>
        <h1 className="font-serif text-5xl font-light leading-[1.1] mb-6">{name}</h1>
        <p className="text-[#666] text-lg leading-relaxed max-w-lg mb-5">{tagline}</p>
        <p className="text-[#888] text-sm leading-relaxed max-w-xl mb-8">{bio}</p>
        <div className="flex flex-wrap gap-2 mb-10">
          {skillList.map((s, i) => (
            <span key={i} className="text-xs text-[#555] bg-[#f0f0ec] px-4 py-1.5 rounded-full">{s}</span>
          ))}
        </div>
        <a href={`mailto:${email}`} className="inline-block bg-[#1a1a1a] text-white px-7 py-3 text-xs font-medium tracking-wider uppercase rounded-sm hover:bg-[#333] transition-colors">
          Get in Touch
        </a>
      </div>

      {/* Projects */}
      {projects.length > 0 && (
        <div className="px-12 pb-16">
          <h2 className="font-serif text-2xl text-[#333] mb-6">Selected Work</h2>
          <div className="grid grid-cols-2 gap-4">
            {projects.map((p, i) => (
              <div key={i} className="border border-[#e8e8e4] p-6 rounded-sm hover:border-[#ccc] transition-colors">
                <p className="text-[10px] tracking-widest uppercase text-[#ccc] mb-3">0{i + 1}</p>
                <h3 className="text-sm font-medium mb-2 text-[#1a1a1a]">{p.name}</h3>
                <p className="text-xs text-[#888] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="px-12 py-16 bg-[#f4f4f0] border-t border-[#e8e8e4]">
        <h2 className="font-serif text-3xl font-light text-[#333] mb-3">Let's work together</h2>
        <p className="text-sm text-[#888] mb-5">{cta_text}</p>
        <a href={`mailto:${email}`} className="text-sm text-[#555]">{email || 'hello@example.com'}</a>
      </div>
    </div>
  )
}
