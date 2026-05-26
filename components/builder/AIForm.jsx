'use client'

const Field = ({ label, children }) => (
  <div className="mb-4">
    <label className="block text-[10px] tracking-[0.15em] uppercase text-[#5a5550] mb-2">{label}</label>
    {children}
  </div>
)

const inputCls = "w-full bg-[#1a1a1a] border border-white/7 rounded-md px-3 py-2.5 text-sm text-[#ede8e0] font-light placeholder:text-[#333] focus:outline-none focus:border-[#e8c97a]/40 transition-colors"

export default function AIForm({ step, data, onChange }) {
  const set = (key) => (e) => onChange({ ...data, [key]: e.target.value })
  const setProject = (idx, key) => (e) => {
    const projects = [...(data.projects || [{}, {}])]
    projects[idx] = { ...projects[idx], [key]: e.target.value }
    onChange({ ...data, projects })
  }

  if (step === 1) return (
    <div>
      <Field label="Full Name *">
        <input className={inputCls} placeholder="e.g. Raj Samani" value={data.name || ''} onChange={set('name')} />
      </Field>
      <Field label="Job Title / Role *">
        <input className={inputCls} placeholder="e.g. Frontend Developer" value={data.role || ''} onChange={set('role')} />
      </Field>
      <Field label="Email">
        <input className={inputCls} type="email" placeholder="raj@example.com" value={data.email || ''} onChange={set('email')} />
      </Field>
      <Field label="Location">
        <input className={inputCls} placeholder="e.g. Ahmedabad, India" value={data.location || ''} onChange={set('location')} />
      </Field>
    </div>
  )

  if (step === 2) return (
    <div>
      <Field label="Skills (comma separated) *">
        <input className={inputCls} placeholder="React, Next.js, Tailwind, UI Design" value={data.skills || ''} onChange={set('skills')} />
      </Field>
      <Field label="Experience Level">
        <select className={inputCls} value={data.experience || 'junior'} onChange={set('experience')}>
          <option value="beginner">Beginner (0–1 years)</option>
          <option value="junior">Junior (1–2 years)</option>
          <option value="mid">Mid-level (2–4 years)</option>
          <option value="senior">Senior (4+ years)</option>
        </select>
      </Field>
      <Field label="About You">
        <textarea className={inputCls + ' min-h-[90px] resize-none'} placeholder="What do you love building? What makes you unique?" value={data.about || ''} onChange={set('about')} />
      </Field>
    </div>
  )

  if (step === 3) {
    const projects = data.projects || [{}, {}]
    return (
      <div>
        {[0, 1].map((i) => (
          <div key={i} className="mb-6">
            <p className="text-[10px] tracking-[0.15em] uppercase text-[#e8c97a] mb-3">Project {i + 1}</p>
            <Field label="Project Name">
              <input className={inputCls} placeholder={`e.g. ${i === 0 ? 'Maaya Fashion Store' : 'FitTrack Pro'}`} value={projects[i]?.name || ''} onChange={setProject(i, 'name')} />
            </Field>
            <Field label="Description">
              <textarea className={inputCls + ' min-h-[70px] resize-none'} placeholder="What did you build? What tech did you use?" value={projects[i]?.desc || ''} onChange={setProject(i, 'desc')} />
            </Field>
          </div>
        ))}
      </div>
    )
  }

  if (step === 4) return (
    <div>
      <Field label="Template">
        <select className={inputCls} value={data.template || 'dark'} onChange={set('template')}>
          <option value="dark">Dark Premium</option>
          <option value="minimal">Minimal Clean</option>
          <option value="bold">Bold & Colorful</option>
        </select>
      </Field>
      <Field label="Writing Tone">
        <select className={inputCls} value={data.tone || 'professional'} onChange={set('tone')}>
          <option value="professional">Professional</option>
          <option value="creative">Creative & Bold</option>
          <option value="friendly">Friendly & Approachable</option>
        </select>
      </Field>
      <div className="mt-6 p-4 bg-[#e8c97a]/5 border border-[#e8c97a]/15 rounded-md">
        <p className="text-xs text-[#e8c97a] mb-2 font-medium">Ready to generate!</p>
        <p className="text-xs text-[#5a5550] leading-relaxed">Claude AI will write your bio, tagline, and project descriptions. Takes about 5 seconds.</p>
      </div>
    </div>
  )

  return null
}
