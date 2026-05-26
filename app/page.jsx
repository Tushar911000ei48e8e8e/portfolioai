'use client'
import { useState } from 'react'
import Link from 'next/link'
import StepWizard from '@/components/builder/StepWizard'
import AIForm from '@/components/builder/AIForm'
import LivePreview from '@/components/builder/LivePreview'

export default function CreatePage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({ template: 'dark', tone: 'professional', projects: [{}, {}] })
  const [portfolioData, setPortfolioData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [generated, setGenerated] = useState(false)
  const [activeTab, setActiveTab] = useState('preview')
  const [notif, setNotif] = useState(null)

  const showNotif = (msg, ok = true) => {
    setNotif({ msg, ok })
    setTimeout(() => setNotif(null), 3000)
  }

  const handleGenerate = async () => {
    if (!formData.name || !formData.role) {
      showNotif('Please fill Name and Role first!', false)
      setStep(1)
      return
    }
    setLoading(true)
    setActiveTab('preview')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const json = await res.json()
      if (json.success) {
        setPortfolioData({ ...formData, ...json.data })
        setGenerated(true)
        showNotif('Portfolio generated! ✦')
      } else throw new Error(json.error)
    } catch {
      const fallback = {
        tagline: `${formData.role} crafting digital experiences`,
        bio: `I'm ${formData.name}, a ${formData.role}${formData.location ? ' based in ' + formData.location : ''}. ${formData.about || 'I build clean, functional, and beautiful web experiences.'}`,
        skills_intro: `Specialized in ${formData.skills || 'modern web technologies'}.`,
        cta_text: "Let's build something great together",
        projects: (formData.projects || []).filter(p => p.name).map(p => ({ name: p.name, description: p.desc || 'A carefully crafted project showcasing technical skills.' }))
      }
      setPortfolioData({ ...formData, ...fallback })
      setGenerated(true)
      showNotif('Portfolio generated!', true)
    } finally {
      setLoading(false)
    }
  }

  const getTemplateCSS = (template) => {
    if (template === 'dark') return `
      body{margin:0;font-family:'Outfit',sans-serif;font-weight:300;background:#080808;color:#ede8e0}
      nav{display:flex;align-items:center;justify-content:space-between;padding:20px 40px;border-bottom:1px solid rgba(255,255,255,0.05)}
      .logo{font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#e8c97a}
      .nav-links{display:flex;gap:24px}.nav-links a{font-size:0.75rem;color:#5a5550;text-decoration:none}
      .hero{padding:80px 40px;max-width:800px}
      .tag{font-size:0.65rem;letter-spacing:0.25em;text-transform:uppercase;color:#e8c97a;display:flex;align-items:center;gap:8px;margin-bottom:20px}
      .tag::before{content:'';width:20px;height:1px;background:#e8c97a}
      h1{font-family:'Cormorant Garamond',serif;font-size:4rem;font-weight:300;line-height:1.05;margin-bottom:16px}
      h1 em{font-style:italic;color:#e8c97a}
      .tagline{font-size:1rem;color:#5a5550;line-height:1.7;max-width:500px;margin-bottom:16px}
      .bio{font-size:0.9rem;color:#6a6560;line-height:1.8;max-width:600px;margin-bottom:32px}
      .skills{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:40px}
      .skill{font-size:0.7rem;letter-spacing:0.1em;text-transform:uppercase;color:#e8c97a;border:1px solid rgba(232,201,122,0.2);padding:5px 12px}
      .cta-btn{display:inline-block;background:#e8c97a;color:#080808;padding:12px 28px;font-size:0.78rem;font-weight:500;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;border-radius:2px}
      .section-title{font-family:'Cormorant Garamond',serif;font-size:2rem;margin:0 40px 24px;padding-top:20px}
      .projects{margin:0 40px 60px;display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.05)}
      .project{background:#0f0f0f;padding:28px}
      .proj-num{font-size:0.65rem;letter-spacing:0.2em;text-transform:uppercase;color:#333;margin-bottom:16px}
      .proj-name{font-size:1rem;font-weight:500;margin-bottom:8px}
      .proj-desc{font-size:0.8rem;color:#5a5550;line-height:1.7}
      .contact{padding:60px 40px;background:#0f0f0f;border-top:1px solid rgba(255,255,255,0.05)}
      .contact h2{font-family:'Cormorant Garamond',serif;font-size:3rem;font-weight:300;margin-bottom:12px}
      .contact h2 em{font-style:italic;color:#e8c97a}
      .contact p{font-size:0.85rem;color:#5a5550;margin-bottom:16px}
      .contact a{font-size:0.85rem;color:#e8c97a;text-decoration:none}
    `
    if (template === 'minimal') return `
      body{margin:0;font-family:'Outfit',sans-serif;font-weight:300;background:#fafaf9;color:#1a1a1a}
      nav{display:flex;align-items:center;justify-content:space-between;padding:24px 48px;border-bottom:1px solid #e8e8e4}
      .logo{font-family:'Cormorant Garamond',serif;font-size:1.2rem}
      .nav-links{display:flex;gap:28px}.nav-links a{font-size:0.78rem;color:#888;text-decoration:none}
      .hero{padding:100px 48px 60px;max-width:700px}
      .tag{font-size:0.65rem;letter-spacing:0.2em;text-transform:uppercase;color:#888;margin-bottom:20px}
      h1{font-family:'Cormorant Garamond',serif;font-size:3.5rem;font-weight:300;line-height:1.1;margin-bottom:20px}
      .tagline{font-size:1.05rem;color:#666;line-height:1.7;max-width:480px;margin-bottom:20px}
      .bio{font-size:0.88rem;color:#777;line-height:1.8;max-width:560px;margin-bottom:32px}
      .skills{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:40px}
      .skill{font-size:0.72rem;color:#555;background:#f0f0ec;padding:5px 14px;border-radius:20px}
      .cta-btn{display:inline-block;background:#1a1a1a;color:#fff;padding:12px 28px;font-size:0.78rem;text-decoration:none;border-radius:2px}
      .section-title{font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#333;margin:0 48px 24px;padding-top:20px}
      .projects{margin:0 48px 60px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
      .project{border:1px solid #e8e8e4;padding:24px;border-radius:4px}
      .proj-num{font-size:0.65rem;letter-spacing:0.2em;color:#ccc;margin-bottom:12px}
      .proj-name{font-size:0.95rem;font-weight:500;margin-bottom:8px}
      .proj-desc{font-size:0.8rem;color:#888;line-height:1.7}
      .contact{padding:60px 48px;background:#f4f4f0;border-top:1px solid #e8e8e4}
      .contact h2{font-family:'Cormorant Garamond',serif;font-size:2.5rem;font-weight:300;margin-bottom:12px}
      .contact p{font-size:0.85rem;color:#888;margin-bottom:16px}
      .contact a{font-size:0.85rem;color:#555;text-decoration:none}
    `
    return `
      body{margin:0;font-family:'Outfit',sans-serif;background:#0d0d0d;color:#fff}
      nav{display:flex;align-items:center;justify-content:space-between;padding:20px 40px}
      .logo{font-size:1rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase}
      .nav-links{display:flex;gap:24px}.nav-links a{font-size:0.75rem;color:#555;text-decoration:none}
      .hero{padding:60px 40px;background:linear-gradient(135deg,#0d0d0d,#1a0a2e);max-width:800px}
      .tag{font-size:0.65rem;letter-spacing:0.25em;text-transform:uppercase;color:#a855f7;margin-bottom:16px}
      h1{font-size:4rem;font-weight:700;line-height:1;margin-bottom:20px;background:linear-gradient(135deg,#fff,#a855f7);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
      .tagline{font-size:1rem;color:#888;line-height:1.7;max-width:500px;margin-bottom:20px}
      .bio{font-size:0.88rem;color:#666;line-height:1.8;max-width:560px;margin-bottom:32px}
      .skills{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:40px}
      .skill{font-size:0.7rem;text-transform:uppercase;color:#a855f7;border:1px solid rgba(168,85,247,0.3);padding:5px 12px;border-radius:20px}
      .cta-btn{display:inline-block;background:linear-gradient(135deg,#a855f7,#7c3aed);color:#fff;padding:12px 32px;font-size:0.82rem;font-weight:600;text-decoration:none;border-radius:4px}
      .section-title{font-size:1rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin:0 40px 20px;padding-top:20px}
      .projects{margin:0 40px 60px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .project{background:#1a1a1a;border:1px solid #2a2a2a;padding:24px;border-radius:8px}
      .proj-num{font-size:0.65rem;text-transform:uppercase;color:#a855f7;margin-bottom:12px}
      .proj-name{font-size:0.95rem;font-weight:600;color:#a855f7;margin-bottom:8px}
      .proj-desc{font-size:0.8rem;color:#666;line-height:1.7}
      .contact{padding:60px 40px;text-align:center;background:linear-gradient(135deg,#1a0a2e,#0d0d0d)}
      .contact h2{font-size:2.5rem;font-weight:700;margin-bottom:12px}
      .contact p{font-size:0.85rem;color:#888;margin-bottom:16px}
      .contact a{font-size:0.85rem;color:#a855f7;text-decoration:none}
    `
  }

  const handleExport = () => {
    if (!portfolioData) return
    const { name='', role='', tagline='', bio='', skills='', email='', projects=[], cta_text='' } = portfolioData
    const template = portfolioData.template || 'dark'
    const skillList = skills.split(',').map(s => s.trim()).filter(Boolean)
    const nameParts = name.split(' ')
    const first = nameParts[0]
    const last = nameParts.slice(1).join(' ')
    const initials = name.split(' ').map(w=>w[0]).join('')

    const nameHTML = template === 'dark'
      ? `${first}<br><em>${last || 'Portfolio'}</em>`
      : name

    const projectsHTML = projects.map((p, i) => `
      <div class="project">
        <div class="proj-num">0${i+1}</div>
        <div class="proj-name">${p.name||''}</div>
        <div class="proj-desc">${p.description||''}</div>
      </div>
    `).join('')

    const skillsHTML = skillList.map(s => `<span class="skill">${s}</span>`).join('')

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name} — Portfolio</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>${getTemplateCSS(template)}</style>
</head>
<body>
<nav>
  <div class="logo">${initials}</div>
  <div class="nav-links">
    <a href="#">Work</a>
    <a href="#">About</a>
    <a href="#">Contact</a>
  </div>
</nav>
<div class="hero">
  <div class="tag">${role}</div>
  <h1>${nameHTML}</h1>
  <p class="tagline">${tagline}</p>
  <p class="bio">${bio}</p>
  <div class="skills">${skillsHTML}</div>
  <a href="mailto:${email}" class="cta-btn">Get in Touch</a>
</div>
${projects.length > 0 ? `
<div class="section-title">Selected Work</div>
<div class="projects">${projectsHTML}</div>
` : ''}
<div class="contact">
  <h2>Let's <em>work</em> together</h2>
  <p>${cta_text}</p>
  <a href="mailto:${email}">${email}</a>
</div>
</body>
</html>`

    const a = document.createElement('a')
    a.href = 'data:text/html;charset=utf-8,' + encodeURIComponent(html)
    a.download = name.toLowerCase().replace(/\s+/g,'-') + '-portfolio.html'
    a.click()
    showNotif('Downloaded with CSS! ✦')
  }

  const mergedData = portfolioData || formData

  return (
    <div className="flex h-screen bg-[#080808] overflow-hidden">
      <aside className="w-[320px] flex-shrink-0 bg-[#111] border-r border-white/5 flex flex-col overflow-hidden">
        <div className="px-6 py-5 border-b border-white/5">
          <Link href="/" className="font-serif text-lg text-[#e8c97a] hover:opacity-80 transition-opacity">PortfolioAI</Link>
          <p className="text-[10px] text-[#333] mt-0.5 tracking-wide">AI-powered portfolio builder</p>
        </div>
        <StepWizard currentStep={step} onGoStep={setStep} />
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <AIForm step={step} data={formData} onChange={setFormData} />
        </div>
        <div className="px-6 py-5 border-t border-white/5 space-y-2">
          <div className="flex gap-2">
            {step > 1 && (
              <button onClick={() => setStep(s => s - 1)} className="flex-shrink-0 px-4 py-2.5 text-xs text-[#5a5550] border border-white/7 rounded-md hover:border-white/15 hover:text-[#ede8e0] transition-all">← Back</button>
            )}
            {step < 4 && (
              <button onClick={() => setStep(s => s + 1)} className="flex-1 py-2.5 text-xs text-[#5a5550] border border-white/7 rounded-md hover:border-white/15 hover:text-[#ede8e0] transition-all">Next →</button>
            )}
          </div>
          {step === 4 && (
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 bg-[#e8c97a] text-[#080808] text-xs font-semibold tracking-wider uppercase rounded-md hover:bg-[#d4a853] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Generating...' : generated ? '↺ Regenerate' : '✦ Generate with AI'}
            </button>
          )}
          {generated && (
            <button onClick={handleExport} className="w-full py-2.5 text-xs text-[#5a5550] border border-white/7 rounded-md hover:border-[#e8c97a]/30 hover:text-[#e8c97a] transition-all">
              ↓ Download HTML (with CSS)
            </button>
          )}
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#111]">
          <div className="flex gap-1">
            {['preview', 'code'].map(t => (
              <button key={t} onClick={() => setActiveTab(t)} className={`px-4 py-1.5 text-xs rounded transition-all capitalize ${activeTab === t ? 'bg-[#e8c97a]/10 text-[#e8c97a] border border-[#e8c97a]/20' : 'text-[#5a5550] hover:text-[#ede8e0]'}`}>{t}</button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <select value={formData.template || 'dark'} onChange={e => setFormData(d => ({ ...d, template: e.target.value }))} className="bg-[#1a1a1a] border border-white/7 text-[#5a5550] text-xs px-3 py-1.5 rounded outline-none">
              <option value="dark">Dark</option>
              <option value="minimal">Minimal</option>
              <option value="bold">Bold</option>
            </select>
            {generated && (
              <button onClick={handleExport} className="bg-[#e8c97a]/10 border border-[#e8c97a]/20 text-[#e8c97a] text-xs px-4 py-1.5 rounded hover:bg-[#e8c97a]/20 transition-all">↓ Export</button>
            )}
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          {activeTab === 'preview' ? (
            <div className="h-full"><LivePreview data={mergedData} loading={loading} /></div>
          ) : (
            <div className="h-full overflow-y-auto p-6 bg-[#0a0a0a]">
              <pre className="text-xs text-[#5a5550] font-mono leading-relaxed whitespace-pre-wrap">
                {portfolioData ? JSON.stringify(portfolioData, null, 2) : '// Generate your portfolio first'}
              </pre>
            </div>
          )}
        </div>
      </main>

      {notif && (
        <div className={`fixed bottom-6 right-6 px-5 py-3 rounded-lg text-sm border z-50 ${notif.ok ? 'bg-[#111] border-[#4ade80]/30 text-[#ede8e0]' : 'bg-[#111] border-[#f87171]/30 text-[#f87171]'}`}>
          {notif.msg}
        </div>
      )}
    </div>
  )
}
