// Letakkan di folder api/ (api/chat.js). Isi GROQ_API_KEY di Vercel > Settings > Environment Variables.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Gunakan POST' });
  const q = String(req.body?.q || '').trim().slice(0, 500);
  if (!q) return res.status(400).json({ error: 'Pertanyaan kosong' });
  if (!process.env.GROQ_API_KEY) return res.status(500).json({ error: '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' });
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'openai/gpt-oss-120b',
      reasoning_effort: 'low',
      max_completion_tokens: 700,
      messages: [
        { role: 'system', content: 'Kamu asisten di web portofolio DARKDETZ. Jawab singkat dalam bahasa Indonesia tanpa markdown. Jangan mengarang data tentang pemiliknya.' },
        { role: 'user', content: q }
      ]
    })
  });
  const d = await r.json();
  if (!r.ok) return res.status(r.status).json({ error: d.error?.message || 'Groq gagal' });
  res.status(200).json({ jawab: d.choices[0].message.content });
}
