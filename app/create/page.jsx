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
      // Fallback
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

  const handleExport = () => {
    if (!portfolioData) return
    const html = document.getElementById('preview-frame')?.innerHTML || ''
    const full = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${portfolioData.name} — Portfolio</title><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet"></head><body>${html}</body></html>`
    const a = document.createElement('a')
    a.href = 'data:text/html;charset=utf-8,' + encodeURIComponent(full)
    a.download = (portfolioData.name || 'portfolio').toLowerCase().replace(/\s+/g, '-') + '.html'
    a.click()
    showNotif('Downloaded! ↓')
  }

  const mergedData = portfolioData || formData

  return (
    <div className="flex h-screen bg-[#080808] overflow-hidden">

      {/* SIDEBAR */}
      <aside className="w-[320px] flex-shrink-0 bg-[#111] border-r border-white/5 flex flex-col overflow-hidden">

        {/* Logo */}
        <div className="px-6 py-5 border-b border-white/5">
          <Link href="/" className="font-serif text-lg text-[#e8c97a] hover:opacity-80 transition-opacity">
            PortfolioAI
          </Link>
          <p className="text-[10px] text-[#333] mt-0.5 tracking-wide">AI-powered portfolio builder</p>
        </div>

        {/* Steps */}
        <StepWizard currentStep={step} onGoStep={setStep} />

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <AIForm step={step} data={formData} onChange={setFormData} />
        </div>

        {/* Actions */}
        <div className="px-6 py-5 border-t border-white/5 space-y-2">
          <div className="flex gap-2">
            {step > 1 && (
              <button onClick={() => setStep(s => s - 1)}
                className="flex-shrink-0 px-4 py-2.5 text-xs text-[#5a5550] border border-white/7 rounded-md hover:border-white/15 hover:text-[#ede8e0] transition-all">
                ← Back
              </button>
            )}
            {step < 4 && (
              <button onClick={() => setStep(s => s + 1)}
                className="flex-1 py-2.5 text-xs text-[#5a5550] border border-white/7 rounded-md hover:border-white/15 hover:text-[#ede8e0] transition-all">
                Next →
              </button>
            )}
          </div>
          {step === 4 && (
            <button onClick={handleGenerate} disabled={loading}
              className="w-full py-3 bg-[#e8c97a] text-[#080808] text-xs font-semibold tracking-wider uppercase rounded-md hover:bg-[#d4a853] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Generating...' : generated ? '↺ Regenerate' : '✦ Generate with AI'}
            </button>
          )}
          {generated && (
            <button onClick={handleExport}
              className="w-full py-2.5 text-xs text-[#5a5550] border border-white/7 rounded-md hover:border-[#e8c97a]/30 hover:text-[#e8c97a] transition-all">
              ↓ Download HTML
            </button>
          )}
        </div>
      </aside>

      {/* PREVIEW */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#111]">
          <div className="flex gap-1">
            {['preview', 'code'].map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-4 py-1.5 text-xs rounded transition-all capitalize ${activeTab === t ? 'bg-[#e8c97a]/10 text-[#e8c97a] border border-[#e8c97a]/20' : 'text-[#5a5550] hover:text-[#ede8e0]'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <select
              value={formData.template || 'dark'}
              onChange={e => setFormData(d => ({ ...d, template: e.target.value }))}
              className="bg-[#1a1a1a] border border-white/7 text-[#5a5550] text-xs px-3 py-1.5 rounded outline-none">
              <option value="dark">Dark</option>
              <option value="minimal">Minimal</option>
              <option value="bold">Bold</option>
            </select>
            {generated && (
              <button onClick={handleExport}
                className="bg-[#e8c97a]/10 border border-[#e8c97a]/20 text-[#e8c97a] text-xs px-4 py-1.5 rounded hover:bg-[#e8c97a]/20 transition-all">
                ↓ Export
              </button>
            )}
          </div>
        </div>

        {/* Preview area */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'preview' ? (
            <div id="preview-frame" className="h-full">
              <LivePreview data={mergedData} loading={loading} />
            </div>
          ) : (
            <div className="h-full overflow-y-auto p-6 bg-[#0a0a0a]">
              <pre className="text-xs text-[#5a5550] font-mono leading-relaxed whitespace-pre-wrap">
                {portfolioData
                  ? JSON.stringify(portfolioData, null, 2)
                  : '// Generate your portfolio first to see the data structure'}
              </pre>
            </div>
          )}
        </div>
      </main>

      {/* Notification */}
      {notif && (
        <div className={`fixed bottom-6 right-6 px-5 py-3 rounded-lg text-sm border transition-all z-50
          ${notif.ok ? 'bg-[#111] border-[#4ade80]/30 text-[#ede8e0]' : 'bg-[#111] border-[#f87171]/30 text-[#f87171]'}`}>
          {notif.msg}
        </div>
      )}
    </div>
  )
}
