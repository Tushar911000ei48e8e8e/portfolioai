export default function DarkTemplate({ data }) {
  const { name = 'Your Name', role = 'Developer', tagline, bio, skills = '', email, projects = [], cta_text } = data
  const skillList = skills.split(',').map(s => s.trim()).filter(Boolean)
  const [first, ...rest] = name.split(' ')

  return (
    <div className="bg-[#080808] text-[#ede8e0] min-h-full font-sans">
      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-white/5">
        <span className="font-serif text-xl text-[#e8c97a]">
          {name.split(' ').map(w => w[0]).join('')}
        </span>
        <div className="flex gap-6 text-xs text-[#5a5550]">
          <a href="#" className="hover:text-[#e8c97a] transition-colors">Work</a>
          <a href="#" className="hover:text-[#e8c97a] transition-colors">About</a>
          <a href="#" className="hover:text-[#e8c97a] transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <div className="px-10 py-20 max-w-3xl">
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#e8c97a] flex items-center gap-2 mb-5">
          <span className="w-5 h-px bg-[#e8c97a]" />{role}
        </p>
        <h1 className="font-serif text-6xl font-light leading-[1.05] mb-5">
          {first}<br /><em className="text-[#e8c97a]">{rest.join(' ') || 'Portfolio'}</em>
        </h1>
        <p className="text-[#5a5550] text-base leading-relaxed max-w-lg mb-5">{tagline}</p>
        <p className="text-[#6a6560] text-sm leading-relaxed max-w-xl mb-8">{bio}</p>
        <div className="flex flex-wrap gap-2 mb-10">
          {skillList.map((s, i) => (
            <span key={i} className="text-[10px] tracking-wider uppercase text-[#e8c97a] border border-[#e8c97a]/20 px-3 py-1">{s}</span>
          ))}
        </div>
        <a href={`mailto:${email}`} className="inline-block bg-[#e8c97a] text-[#080808] px-7 py-3 text-xs font-medium tracking-wider uppercase rounded-sm">
          Get in Touch
        </a>
      </div>

      {/* Projects */}
      {projects.length > 0 && (
        <div className="px-10 pb-16">
          <h2 className="font-serif text-2xl mb-6">Selected Work</h2>
          <div className="grid grid-cols-2 gap-px bg-white/5 border border-white/5">
            {projects.map((p, i) => (
              <div key={i} className="bg-[#0f0f0f] p-7">
                <p className="text-[10px] tracking-widest uppercase text-[#333] mb-4">0{i + 1}</p>
                <h3 className="text-base font-medium mb-3">{p.name}</h3>
                <p className="text-xs text-[#5a5550] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="px-10 py-16 bg-[#0f0f0f] border-t border-white/5">
        <h2 className="font-serif text-4xl font-light mb-3">
          Let's <em className="text-[#e8c97a]">work</em> together
        </h2>
        <p className="text-sm text-[#5a5550] mb-6">{cta_text}</p>
        <a href={`mailto:${email}`} className="text-sm text-[#e8c97a]">{email || 'hello@example.com'}</a>
      </div>
    </div>
  )
}
