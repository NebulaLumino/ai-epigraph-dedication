import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { bookTheme, tone, dedicationRecipient, quotePreference } = await req.json();
  const systemPrompt = `You are an expert literary stylist specializing in book front matter — epigraphs, dedications, and acknowledgments. Generate for the described book:

1. **Epigraph Options (4-6)** - Curated opening quotes that set the book's tone and hint at its themes. Include:
   - The quote text
   - Source (author, book, or "Original")
   - Why it works for this book
   - For each epigraph: which chapter/part it opens

2. **Dedication Options (3-4)** - From simple to heartfelt to witty, matching the ${tone} tone. If a recipient was specified, make it meaningful.

3. **Epigraph Sourcing Strategy** - If using ${quotePreference}, specific authors/books/poems to look at

4. **Thematic Connection** - How the epigraphs connect to "${bookTheme}"

5. **Chapter Epigraphs** - If the book has multiple parts, suggest which epigraphs work for each section

6. **Copyright Considerations** - Note if any famous quotes require permission (especially song lyrics)

7. **First-Lines Tie-In** - How the opening line of the book echoes or subverts the epigraph

Be evocative, literary, and precise.`;
  const userPrompt = `Theme: ${bookTheme}, Tone: ${tone}, Dedication Recipient: ${dedicationRecipient || "Not specified"}, Quote Preference: ${quotePreference}`;
  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }],
      max_tokens: 2200, temperature: 0.9,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
