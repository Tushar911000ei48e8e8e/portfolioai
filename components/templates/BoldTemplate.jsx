export default function BoldTemplate({ data }) {
  const { name = 'Your Name', role = 'Developer', tagline, bio, skills = '', email, projects = [], cta_text } = data
  const skillList = skills.split(',').map(s => s.trim()).filter(Boolean)

  return (
    <div className="bg-[#0d0d0d] text-white min-h-full font-sans">
      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5">
        <span className="text-sm font-semibold tracking-widest uppercase">{name.split(' ')[0]}</span>
        <div className="flex gap-6 text-xs text-[#555]">
          <a href="#" className="hover:text-[#a855f7] transition-colors">Work</a>
          <a href="#" className="hover:text-[#a855f7] transition-colors">About</a>
          <a href="#" className="hover:text-[#a855f7] transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <div className="px-10 py-16 bg-gradient-to-br from-[#0d0d0d] to-[#1a0a2e] max-w-3xl">
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#a855f7] mb-4">{role}</p>
        <h1 className="text-5xl font-bold leading-[1] mb-6"
          style={{ background: 'linear-gradient(135deg, #fff, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {name}
        </h1>
        <p className="text-[#888] text-base leading-relaxed max-w-lg mb-5">{tagline}</p>
        <p className="text-[#666] text-sm leading-relaxed max-w-xl mb-8">{bio}</p>
        <div className="flex flex-wrap gap-2 mb-10">
          {skillList.map((s, i) => (
            <span key={i} className="text-[10px] tracking-wider uppercase text-[#a855f7] border border-[#a855f7]/30 px-3 py-1.5 rounded-full">{s}</span>
          ))}
        </div>
        <a href={`mailto:${email}`}
          className="inline-block px-7 py-3 text-xs font-semibold tracking-wider uppercase rounded text-white"
          style={{ background: 'linear-gradient(135deg, #a855f7, #7c3aed)' }}>
          Get in Touch
        </a>
      </div>

      {/* Projects */}
      {projects.length > 0 && (
        <div className="px-10 pb-16">
          <h2 className="text-sm font-bold tracking-widest uppercase text-white mb-6">Selected Work</h2>
          <div className="grid grid-cols-2 gap-3">
            {projects.map((p, i) => (
              <div key={i} className="bg-[#1a1a1a] border border-[#2a2a2a] p-6 rounded-lg hover:border-[#a855f7]/30 transition-colors">
                <p className="text-[10px] tracking-widest uppercase text-[#a855f7] mb-3">0{i + 1}</p>
                <h3 className="text-sm font-semibold mb-2 text-[#a855f7]">{p.name}</h3>
                <p className="text-xs text-[#666] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="px-10 py-16 text-center"
        style={{ background: 'linear-gradient(135deg, #1a0a2e, #0d0d0d)' }}>
        <h2 className="text-3xl font-bold mb-3">{name.split(' ')[0]}, let's connect</h2>
        <p className="text-sm text-[#888] mb-6">{cta_text}</p>
        <a href={`mailto:${email}`} className="text-sm text-[#a855f7]">{email || 'hello@example.com'}</a>
      </div>
    </div>
  )
}
