import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Paywall from '../components/Paywall'
import styles from './Tool.module.css'

const FEATURES = [
  'Sea View', 'Pool', 'Gym', 'Parking', 'Balcony', 'Furnished',
  'Smart Home', 'Pet Friendly', 'City View', "Maid's Room",
  'Private Garden', 'Concierge', 'Beach Access', 'Golf View', 'Kids Area'
]

const TONES = [
  { id: 'luxury', label: 'Luxury & Premium' },
  { id: 'friendly', label: 'Friendly & Warm' },
  { id: 'concise', label: 'Concise & Direct' },
  { id: 'investment', label: 'Investment Focus' },
]

const TRIES_KEY = 'listingai_tries'

function getTriesLeft() {
  const stored = localStorage.getItem(TRIES_KEY)
  if (stored === null) return 3
  return parseInt(stored, 10)
}

function decrementTries() {
  const current = getTriesLeft()
  const next = Math.max(0, current - 1)
  localStorage.setItem(TRIES_KEY, next)
  return next
}

export default function Tool() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    type: 'Apartment',
    location: '',
    beds: '2',
    size: '',
    price: '',
    listingType: 'For Sale',
    language: 'English',
  })
  const [selectedFeatures, setSelectedFeatures] = useState([])
  const [tone, setTone] = useState('luxury')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [triesLeft, setTriesLeft] = useState(getTriesLeft)
  const [showPaywall, setShowPaywall] = useState(false)
  const [copied, setCopied] = useState(false)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function toggleFeature(feat) {
    setSelectedFeatures(prev =>
      prev.includes(feat) ? prev.filter(f => f !== feat) : [...prev, feat]
    )
  }

async function generate() {
    if (triesLeft === 0) {
      setShowPaywall(true)
      return
    }

    if (!form.location.trim()) {
      setError('Please enter a location.')
      return
    }

    setError('')
    setLoading(true)
    setResult('')

    const prompt = `Write a professional real estate listing description for the following property:

Property type: ${form.type}
Location: ${form.location}
Bedrooms: ${form.beds}
Size: ${form.size ? form.size + ' sqft' : 'not specified'}
Price: ${form.price || 'available on request'}
Listing type: ${form.listingType}
Key features: ${selectedFeatures.length ? selectedFeatures.join(', ') : 'modern finishes'}
Tone: ${TONES.find(t => t.id === tone)?.label}
Language: ${form.language}

Write a compelling 3-paragraph listing description in the specified tone and language.
Start with a strong attention-grabbing headline (on its own line), then two paragraphs describing the property and lifestyle, then end with a punchy call to action sentence.
Keep it between 150-200 words total. Do not use bullet points.
If Arabic is requested, write the entire response in Arabic.`

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-5',
          max_tokens: 1024,
          system: 'You are an expert real estate copywriter specializing in UAE and Gulf property markets.',
          messages: [{ role: 'user', content: prompt }],
        })
      })

      if (!res.ok) throw new Error('API error')

      const data = await res.json()
      setResult(data.content[0].text)

      const newTries = decrementTries()
      setTriesLeft(newTries)
      if (newTries === 0) {
        setTimeout(() => setShowPaywall(true), 1200)
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function copy() {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={styles.page}>
      {showPaywall && <Paywall onClose={() => setShowPaywall(false)} />}

      <header className={styles.header}>
        <button className={styles.back} onClick={() => navigate('/')}>← Back</button>
        <div className={styles.logo}>ListingAI</div>
        <div className={styles.triesBar}>
          {triesLeft > 0
            ? <span>{triesLeft} free {triesLeft === 1 ? 'generation' : 'generations'} left</span>
            : <span className={styles.triesEmpty}>Upgrade to continue</span>
          }
          <button className={styles.upgradeBtn} onClick={() => setShowPaywall(true)}>
            Upgrade — AED 109/mo
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.left}>
          <div className={styles.section}>
            <div className={styles.sectionTitle}>Property details</div>
            <div className={styles.row2}>
              <div className={styles.field}>
                <label>Type</label>
                <select name="type" value={form.type} onChange={handleChange}>
                  {['Apartment','Villa','Townhouse','Penthouse','Studio','Office','Warehouse','Land'].map(t => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label>Listing</label>
                <select name="listingType" value={form.listingType} onChange={handleChange}>
                  <option>For Sale</option>
                  <option>For Rent</option>
                  <option>Off-Plan</option>
                </select>
              </div>
            </div>
            <div className={styles.field}>
              <label>Location *</label>
              <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Dubai Marina, Palm Jumeirah" />
            </div>
            <div className={styles.row3}>
              <div className={styles.field}>
                <label>Bedrooms</label>
                <select name="beds" value={form.beds} onChange={handleChange}>
                  {['Studio','1','2','3','4','5','6+'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className={styles.field}>
                <label>Size (sqft)</label>
                <input name="size" type="number" value={form.size} onChange={handleChange} placeholder="e.g. 1200" />
              </div>
              <div className={styles.field}>
                <label>Price</label>
                <input name="price" value={form.price} onChange={handleChange} placeholder="e.g. AED 1.8M" />
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>Key features</div>
            <div className={styles.tags}>
              {FEATURES.map(f => (
                <button
                  key={f}
                  className={`${styles.tag} ${selectedFeatures.includes(f) ? styles.tagActive : ''}`}
                  onClick={() => toggleFeature(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>Tone</div>
            <div className={styles.tones}>
              {TONES.map(t => (
                <button
                  key={t.id}
                  className={`${styles.toneBtn} ${tone === t.id ? styles.toneBtnActive : ''}`}
                  onClick={() => setTone(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>Language</div>
            <div className={styles.tones}>
              {['English', 'Arabic', 'Both'].map(l => (
                <button
                  key={l}
                  className={`${styles.toneBtn} ${form.language === l ? styles.toneBtnActive : ''}`}
                  onClick={() => setForm(f => ({ ...f, language: l }))}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button
            className={styles.generateBtn}
            onClick={generate}
            disabled={loading}
          >
            {loading ? (
              <><span className={styles.spinner}></span> Generating...</>
            ) : (
              <>✨ Generate listing</>
            )}
          </button>
        </div>

        <div className={styles.right}>
          <div className={styles.resultHeader}>
            <span className={styles.sectionTitle}>Your listing</span>
            {result && (
              <button className={styles.copyBtn} onClick={copy}>
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            )}
          </div>

          {!result && !loading && (
            <div className={styles.placeholder}>
              <div className={styles.placeholderIcon}>✍️</div>
              <p>Fill in the details on the left and hit <strong>Generate listing</strong></p>
              <p>Your professional listing will appear here in seconds.</p>
            </div>
          )}

          {loading && (
            <div className={styles.loadingResult}>
              <div className={styles.shimmer}></div>
              <div className={styles.shimmer} style={{ width: '80%' }}></div>
              <div className={styles.shimmer} style={{ width: '90%' }}></div>
              <div className={styles.shimmer} style={{ width: '60%' }}></div>
            </div>
          )}

          {result && !loading && (
            <div className={styles.resultText}>{result}</div>
          )}

          {result && (
            <div className={styles.resultActions}>
              <button className={styles.regenBtn} onClick={generate} disabled={loading}>
                ↺ Regenerate
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
