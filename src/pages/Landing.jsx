import { useNavigate } from 'react-router-dom'
import styles from './Landing.module.css'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>

      {/* NAV */}
      <nav className={styles.nav}>
        <div className="container">
          <div className={styles.navInner}>
            <div className={styles.logo}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect width="20" height="20" rx="5" fill="#0f0f0f"/>
                <path d="M5 13l3-6 2 4 2-2 3 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              ListingAI
            </div>
            <div className={styles.navLinks}>
              <a href="#how">How it works</a>
              <a href="#pricing">Pricing</a>
            </div>
            <button className={styles.navCta} onClick={() => navigate('/tool')}>
              Try free →
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroBadge}>Built for UAE real estate agents</div>
          <h1 className={styles.heroTitle}>
            Write listings in{' '}
            <span className={styles.heroAccent}>5 seconds,</span>
            <br />not 45 minutes.
          </h1>
          <p className={styles.heroSub}>
            AI generates professional property descriptions for Bayut, Dubizzle &amp; Property Finder —
            tuned for the Gulf market. In English and Arabic.
          </p>
          <div className={styles.heroBtns}>
            <button className={styles.btnPrimary} onClick={() => navigate('/tool')}>
              Try free — no signup
            </button>
            <a href="#how" className={styles.btnGhost}>See how it works</a>
          </div>
          <p className={styles.heroNote}>3 free listings. No credit card required.</p>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className={styles.demo}>
        <div className="container">
          <div className={styles.demoCard}>
            <div className={styles.demoBox}>
              <div className={styles.demoBoxLabel}>You type</div>
              <div className={styles.demoInput}>
                2BR apartment, Dubai Marina, sea view, fully furnished, AED 1,800,000
              </div>
            </div>
            <div className={styles.demoArrow}>→</div>
            <div className={styles.demoBox}>
              <div className={styles.demoBoxLabel}>You get</div>
              <div className={styles.demoOutput}>
                Wake up to breathtaking sea views in this elegantly furnished 2-bedroom apartment
                nestled in the heart of Dubai Marina. Bathed in natural light with premium finishes
                throughout, every detail has been curated for refined living...
              </div>
            </div>
          </div>
          <div className={styles.demoTime}>
            <span>⏱ Before: 45 minutes of writing</span>
            <span>⚡ After: 5 seconds with ListingAI</span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.stat}>
              <div className={styles.statNum}>5 sec</div>
              <div className={styles.statLabel}>Per listing</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>AED 109</div>
              <div className={styles.statLabel}>Per month</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>2 langs</div>
              <div className={styles.statLabel}>English & Arabic</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNum}>∞</div>
              <div className={styles.statLabel}>Listings on Pro</div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.how} id="how">
        <div className="container">
          <div className={styles.sectionLabel}>How it works</div>
          <h2 className={styles.sectionTitle}>Three steps to a perfect listing</h2>
          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.stepNum}>1</div>
              <div>
                <h3>Fill in property details</h3>
                <p>Type, location, bedrooms, size, price. Takes 30 seconds.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNum}>2</div>
              <div>
                <h3>Pick features and tone</h3>
                <p>Tap the amenities and choose how you want to sound — luxury, friendly, or investment-focused.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNum}>3</div>
              <div>
                <h3>Copy and post</h3>
                <p>Your professional listing is ready in seconds. Paste it into Bayut, Dubizzle, WhatsApp or email.</p>
              </div>
            </div>
          </div>
          <div className={styles.howCta}>
            <button className={styles.btnPrimary} onClick={() => navigate('/tool')}>
              Try it now — free
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.sectionLabel}>Features</div>
          <h2 className={styles.sectionTitle}>Everything an agent needs</h2>
          <div className={styles.featGrid}>
            {[
              { icon: '✍️', title: 'Multiple tones', desc: 'Luxury, friendly, investment-focused or concise — match every property.' },
              { icon: '🇦🇪', title: 'Gulf market language', desc: 'Tuned for UAE listings. Uses local terminology agents actually use.' },
              { icon: '📋', title: 'One-click copy', desc: 'Copy your listing and paste it anywhere instantly.' },
              { icon: '🌐', title: 'Arabic & English', desc: 'Generate in both languages to reach every buyer.' },
              { icon: '🔄', title: 'Unlimited rewrites', desc: 'Regenerate with a different tone or details until it\'s perfect.' },
              { icon: '🏢', title: 'Agency plans', desc: 'Team accounts for brokerages. One plan covers your whole office.' },
            ].map((f, i) => (
              <div key={i} className={styles.featCard}>
                <div className={styles.featIcon}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className={styles.testimonials}>
        <div className="container">
          <div className={styles.sectionLabel}>What agents say</div>
          <div className={styles.testiGrid}>
            <div className={styles.testi}>
              <p className={styles.testiText}>
                "I used to spend an hour writing listings after viewings. Now it takes two minutes.
                My clients get their listings posted the same day."
              </p>
              <div className={styles.testiAuthor}>
                <div className={styles.testiAvatar}>KA</div>
                <div>
                  <div className={styles.testiName}>Khalid Al Mansoori</div>
                  <div className={styles.testiRole}>Senior agent, Dubai Marina</div>
                </div>
              </div>
            </div>
            <div className={styles.testi}>
              <p className={styles.testiText}>
                "The Arabic output is surprisingly natural — not translated-sounding at all.
                My listings on Bayut get noticeably more clicks now."
              </p>
              <div className={styles.testiAuthor}>
                <div className={styles.testiAvatar}>SH</div>
                <div>
                  <div className={styles.testiName}>Sara Hassan</div>
                  <div className={styles.testiRole}>Property consultant, Abu Dhabi</div>
                </div>
              </div>
            </div>
            <div className={styles.testi}>
              <p className={styles.testiText}>
                "Our team of 8 agents all use it now. We cut our listing time in half and
                the quality is more consistent across all our posts."
              </p>
              <div className={styles.testiAuthor}>
                <div className={styles.testiAvatar}>RK</div>
                <div>
                  <div className={styles.testiName}>Rami Khalil</div>
                  <div className={styles.testiRole}>Brokerage owner, Jumeirah</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className={styles.pricing} id="pricing">
        <div className="container">
          <div className={styles.sectionLabel}>Pricing</div>
          <h2 className={styles.sectionTitle}>Simple, honest pricing</h2>
          <p className={styles.sectionSub}>No hidden fees. Cancel any time.</p>
          <div className={styles.pricingGrid}>
            <div className={styles.plan}>
              <div className={styles.planName}>Free</div>
              <div className={styles.planPrice}>AED 0 <span>/forever</span></div>
              <div className={styles.planDesc}>Try it with no commitment.</div>
              <ul className={styles.planFeatures}>
                <li>✓ 3 listings per month</li>
                <li>✓ All tones</li>
                <li>✓ English only</li>
              </ul>
              <button className={styles.planBtn} onClick={() => navigate('/tool')}>Get started</button>
            </div>
            <div className={`${styles.plan} ${styles.planFeatured}`}>
              <div className={styles.planBadge}>Most popular</div>
              <div className={styles.planName}>Pro</div>
              <div className={styles.planPrice}>AED 109 <span>/month</span></div>
              <div className={styles.planDesc}>For active agents who list every week.</div>
              <ul className={styles.planFeatures}>
                <li>✓ Unlimited listings</li>
                <li>✓ Arabic &amp; English</li>
                <li>✓ All tones</li>
                <li>✓ Export to PDF</li>
                <li>✓ Priority support</li>
              </ul>
              <button className={styles.planBtnPrimary} onClick={() => navigate('/tool')}>Start free trial</button>
            </div>
            <div className={styles.plan}>
              <div className={styles.planName}>Agency</div>
              <div className={styles.planPrice}>AED 349 <span>/month</span></div>
              <div className={styles.planDesc}>For teams and brokerages.</div>
              <ul className={styles.planFeatures}>
                <li>✓ Up to 10 agents</li>
                <li>✓ Everything in Pro</li>
                <li>✓ Custom branding</li>
                <li>✓ Bulk generation</li>
              </ul>
              <button className={styles.planBtn}>Contact us</button>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className="container">
          <div className={styles.finalCtaBox}>
            <h2>Start writing better listings today</h2>
            <p>3 free listings. No signup. No credit card. Just fill in your property details and go.</p>
            <button className={styles.btnPrimary} onClick={() => navigate('/tool')}>
              Try it free now →
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerInner}>
            <div className={styles.logo}>ListingAI</div>
            <div className={styles.footerLinks}>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="mailto:hello@listingai.ae">Contact</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
