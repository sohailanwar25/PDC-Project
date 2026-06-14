import { NextResponse } from 'next/server';

const GROQ_API_KEY = process.env.GROQ_API_KEY; 
let careerKnowledgeBase = "";

export async function POST(req) {
    try {
        const body = await req.json();
        const { query, documents } = body;

        if (documents) {
            careerKnowledgeBase = Array.isArray(documents) ? documents.join("\n") : documents;
            return NextResponse.json({ success: true });
        }

        if (!query) {
            return NextResponse.json({ error: "Query parameters are required." }, { status: 400 });
        }

        if (!GROQ_API_KEY) {
            return NextResponse.json({ error: "GROQ_API_KEY is missing on server environment variables." }, { status: 500 });
        }

        const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: `You are an elite expert AI Career Counsellor working inside an enterprise corporate SaaS framework. 
                        Format your output with extreme clarity using clean line breaks, capitalized title categories, numbered items, and structural milestones. Do not use ugly string symbols or code symbols unless code snippet is asked.
                        
                        Reference Context Injected by the System:
                        ${careerKnowledgeBase || "No custom criteria fed yet. Use global high-paying software industry and tech sector roadmap standards."}`
                    },
                    { role: "user", content: query }
                ],
                temperature: 0.6
            })
        });

        const data = await groqResponse.json();
        if (data.error) {
            return NextResponse.json({ error: data.error.message }, { status: 400 });
        }

        return NextResponse.json({ payloadResponse: data.choices[0].message.content });

    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}