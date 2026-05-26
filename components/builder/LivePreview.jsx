'use client'
import DarkTemplate from '../templates/DarkTemplate'
import MinimalTemplate from '../templates/MinimalTemplate'
import BoldTemplate from '../templates/BoldTemplate'

const templates = {
  dark: DarkTemplate,
  minimal: MinimalTemplate,
  bold: BoldTemplate,
}

export default function LivePreview({ data, loading }) {
  const Template = templates[data?.template || 'dark']

  if (loading) return (
    <div className="h-full flex flex-col items-center justify-center gap-5">
      <div className="w-10 h-10 border-2 border-white/10 border-t-[#e8c97a] rounded-full animate-spin" />
      <div className="text-center">
        <p className="text-sm text-[#5a5550] mb-4">AI is crafting your portfolio...</p>
        <div className="flex flex-col gap-2 text-left">
          {['Analyzing your profile', 'Writing your bio', 'Crafting descriptions', 'Building portfolio'].map((s, i) => (
            <p key={i} className="text-xs text-[#333] flex items-center gap-2">
              <span className="text-[#e8c97a]">⬡</span> {s}
            </p>
          ))}
        </div>
      </div>
    </div>
  )

  if (!data?.name) return (
    <div className="h-full flex flex-col items-center justify-center gap-4 text-center px-8">
      <span className="text-4xl opacity-20">✦</span>
      <p className="font-serif text-xl text-[#5a5550]">Your portfolio lives here</p>
      <p className="text-xs text-[#333] max-w-xs leading-relaxed">Fill in your details on the left and click "Generate with AI" to create your portfolio instantly.</p>
    </div>
  )

  return (
    <div className="h-full overflow-y-auto">
      <Template data={data} />
    </div>
  )
}
