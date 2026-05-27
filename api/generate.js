import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: import.meta.env?.VITE_ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY,
})

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { prompt } = req.body

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' })
  }

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: 'You are an expert real estate copywriter specializing in UAE and Gulf property markets. You write compelling, professional listing descriptions that convert browsers into buyers. Always write in the requested language and tone.',
      messages: [{ role: 'user', content: prompt }],
    })

    return res.status(200).json({ text: message.content[0].text })
  } catch (err) {
    console.error('Error:', err)
    return res.status(500).json({ error: 'Generation failed' })
  }
}