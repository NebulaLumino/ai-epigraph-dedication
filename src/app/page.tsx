"use client";
import { useState } from "react";
export default function Home() {
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ bookTheme: "", tone: "", dedicationRecipient: "", quotePreference: "" });
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setOutput(""); try { const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); const data = await res.json(); setOutput(data.result || "No output."); } catch { setOutput("Error."); } finally { setLoading(false); } };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setForm({ ...form, [e.target.name]: e.target.value }); };
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: "hsl(105deg, 70%, 55%)" }}>📜 Epigraph & Dedication Generator</h1>
        <p className="text-gray-400 text-center mb-8">Craft meaningful book epigraphs and dedications that resonate</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Book Theme</label>
            <textarea name="bookTheme" value={form.bookTheme} onChange={handleChange} required rows={2} placeholder="What are the core themes of your book? (e.g., grief, redemption, the cost of ambition, found family)"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 placeholder-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Book Tone</label>
            <select name="tone" value={form.tone} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400">
              <option value="">Select tone</option>
              <option value="Dark & Melancholic">Dark & Melancholic</option>
              <option value="Hopeful & Uplifting">Hopeful & Uplifting</option>
              <option value="Epic & Grand">Epic & Grand</option>
              <option value="Intimate & Personal">Intimate & Personal</option>
              <option value="Witty & Light">Witty & Light</option>
              <option value="Romantic">Romantic</option>
              <option value="Mysterious">Mysterious</option>
              <option value=".raw & Unfiltered">Raw & Unfiltered</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Dedication Recipient (optional)</label>
            <textarea name="dedicationRecipient" value={form.dedicationRecipient} onChange={handleChange} rows={2} placeholder="Who is this book for? (e.g., 'My grandmother who taught me to read, and my husband who lets me write')"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400 placeholder-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Quote Preference</label>
            <select name="quotePreference" value={form.quotePreference} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-400">
              <option value="">Select preference</option>
              <option value="Famous quotes only (public domain)">Famous quotes only (public domain)</option>
              <option value="Original quotes only">Original quotes only</option>
              <option value="Mix of famous and original">Mix of famous and original</option>
              <option value="Song lyrics / pop culture">Song lyrics / Pop culture</option>
              <option value="Poetry (classic or original)">Poetry (classic or original)</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(105deg, 70%, 45%)" }}>
            {loading ? "Generating..." : "Generate Epigraph & Dedication"}
          </button>
        </form>
        {output && <div className="mt-8 bg-gray-800/80 border border-gray-700 rounded-xl p-6"><h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(105deg, 70%, 55%)" }}>Epigraph & Dedication</h2><pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono">{output}</pre></div>}
      </div>
    </main>
  );
}
