import { NextResponse } from 'next/server'

const GROQ_API_KEY = process.env.GROQ_API_KEY
let careerKnowledgeBase = ''

export async function POST(req) {
  try {
    const body = await req.json()
    const { documents, query } = body

    if (documents) {
      careerKnowledgeBase = Array.isArray(documents) ? documents.join('\n\n') : String(documents)
      return NextResponse.json({ success: true, storedLength: careerKnowledgeBase.length })
    }

    if (!query) {
      return NextResponse.json({ error: 'Query is required.' }, { status: 400 })
    }

    const model = 'llama-3.3-70b-versatile'
    const systemPrompt = `You are an Elite Corporate Career Strategist. Operate with maximum professional accuracy and strict grounding. Format output in bold title blocks, numbered milestones, bulleted blueprints, and clean line splits. Always reference the injected knowledge below and avoid hallucinations.\n\nINJECTED_CONTEXT:\n${careerKnowledgeBase || 'NO_KB_PROVIDED'}`

    const startTime = Date.now()

    if (!GROQ_API_KEY) {
      const simulated = `**SIMULATED CAREER ADVISOR RESPONSE**\n\nSUMMARY:\n- This is a simulated response because GROQ_API_KEY is not configured.\n\nQUERY:\n${query}\n\nGROUNDING SNIPPET:\n${careerKnowledgeBase || 'No injected context loaded.'}`
      return NextResponse.json({ payloadResponse: simulated, model, latency: Date.now() - startTime })
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: query },
        ],
        temperature: 0.0,
      }),
    })

    const data = await response.json()
    if (data.error) {
      return NextResponse.json({ error: data.error.message || 'Inference error.' }, { status: 500 })
    }

    const content = data.choices?.[0]?.message?.content || data.choices?.[0]?.text || ''
    return NextResponse.json({ payloadResponse: content, model, latency: Date.now() - startTime })
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Unexpected server error.' }, { status: 500 })
  }
}
