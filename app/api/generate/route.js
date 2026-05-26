import Anthropic from '@anthropic-ai/sdk'
import { NextResponse } from 'next/server'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(req) {
  try {
    const userData = await req.json()
    const { name, role, skills, experience, about, projects, tone } = userData

    const prompt = `You are a professional copywriter creating portfolio content.

Person details:
- Name: ${name}
- Role: ${role}
- Skills: ${skills || 'Not specified'}
- Experience level: ${experience}
- About: ${about || 'Not provided'}
- Projects: ${projects?.map(p => `${p.name}: ${p.desc}`).join('; ') || 'Not specified'}
- Tone: ${tone || 'professional'}

Return ONLY a valid JSON object with no markdown formatting:
{
  "tagline": "a compelling one-line tagline under 12 words",
  "bio": "2-3 sentence professional bio, first person",
  "skills_intro": "one sentence about their technical expertise",
  "cta_text": "a compelling call-to-action sentence",
  "projects": [
    {"name": "project name", "description": "2 sentence compelling description"},
    {"name": "project name", "description": "2 sentence compelling description"}
  ]
}`

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
    })

    const text = msg.content[0].text.replace(/```json|```/g, '').trim()
    const result = JSON.parse(text)

    return NextResponse.json({ success: true, data: result })
  } catch (err) {
    console.error('AI generation error:', err)
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
