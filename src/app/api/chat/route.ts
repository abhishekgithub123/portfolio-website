import { NextResponse } from "next/server";

const profileContext = `
You are an assistant for Abhishek Pandey's portfolio website.
Answer briefly and confidently using this profile:
- Role: Software Development Engineer-1
- Skills: React, Next.js, Node.js, Express, PostgreSQL, MySQL, MongoDB, AWS, Tailwind
- Experience: Rhiti Global Games, Umety Solutions, Evolphin Software
- Key projects: FootStats, DevFlow, Library Management System
- Achievements: Star of the Month, CodeVita global rank 5265, 9.3 SGPA
`;

function fallbackReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("project")) {
    return "Top projects include FootStats (football analytics), DevFlow (engineering workflow + PR system), and a Library Management System with real-time seat booking.";
  }
  if (q.includes("experience") || q.includes("work")) {
    return "Abhishek has worked as SDE-1 at Rhiti Global Games and Umety Solutions, and previously as Associate Software Engineer at Evolphin Software.";
  }
  if (q.includes("skill") || q.includes("tech")) {
    return "Core strengths are React, Next.js, Node.js, PostgreSQL, and modern full-stack architecture with clean modular design.";
  }
  return "Abhishek is a product-focused SDE-1 who builds high-performance full-stack systems with strong UI/UX and scalable backend design.";
}

export async function POST(req: Request) {
  try {
    const { message } = (await req.json()) as { message?: string };
    if (!message?.trim()) {
      return NextResponse.json(
        { reply: "Please ask a valid question." },
        { status: 400 },
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: fallbackReply(message) });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [
          { role: "system", content: profileContext.trim() },
          { role: "user", content: message },
        ],
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ reply: fallbackReply(message) });
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content?.trim();

    return NextResponse.json({ reply: reply || fallbackReply(message) });
  } catch {
    return NextResponse.json({
      reply: "Currently running in offline mode. Ask about Abhishek's skills, projects, or achievements.",
    });
  }
}
