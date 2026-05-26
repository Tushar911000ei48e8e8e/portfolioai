'use client'

const steps = [
  { num: 1, label: 'Basic Info' },
  { num: 2, label: 'Skills & Exp' },
  { num: 3, label: 'Projects' },
  { num: 4, label: 'Generate' },
]

export default function StepWizard({ currentStep, onGoStep }) {
  return (
    <div className="flex flex-col gap-1 px-6 py-4 border-b border-white/5">
      {steps.map((s) => {
        const isActive = s.num === currentStep
        const isDone = s.num < currentStep
        return (
          <button
            key={s.num}
            onClick={() => isDone && onGoStep(s.num)}
            className="flex items-center gap-3 py-2 text-left group"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 border transition-all
              ${isActive ? 'bg-[#e8c97a] border-[#e8c97a] text-[#080808] font-semibold' :
                isDone ? 'bg-[#4ade80] border-[#4ade80] text-[#080808]' :
                'border-white/10 text-[#5a5550]'}`}>
              {isDone ? '✓' : s.num}
            </div>
            <span className={`text-xs tracking-wide transition-colors
              ${isActive ? 'text-[#ede8e0] font-medium' : isDone ? 'text-[#5a5550]' : 'text-[#333]'}`}>
              {s.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
