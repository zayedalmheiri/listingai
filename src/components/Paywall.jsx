import styles from './Paywall.module.css'

export default function Paywall({ onClose }) {
  function handleUpgrade(plan) {
    // Replace these with your real Stripe payment links
    const links = {
      pro: 'https://buy.stripe.com/YOUR_PRO_LINK',
      agency: 'https://buy.stripe.com/YOUR_AGENCY_LINK',
    }
    window.location.href = links[plan]
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>✕</button>

        <div className={styles.header}>
          <div className={styles.icon}>✨</div>
          <h2>You've used your 3 free listings</h2>
          <p>Upgrade to keep generating unlimited listings for your properties.</p>
        </div>

        <div className={styles.plans}>
          <div className={styles.plan}>
            <div className={styles.planName}>Pro</div>
            <div className={styles.planPrice}>AED 109<span>/month</span></div>
            <ul className={styles.planFeatures}>
              <li>✓ Unlimited listings</li>
              <li>✓ Arabic &amp; English</li>
              <li>✓ All tones</li>
              <li>✓ Export to PDF</li>
              <li>✓ Priority support</li>
            </ul>
            <button className={styles.planBtnPrimary} onClick={() => handleUpgrade('pro')}>
              Get Pro — AED 109/mo
            </button>
          </div>

          <div className={styles.plan}>
            <div className={styles.planName}>Agency</div>
            <div className={styles.planPrice}>AED 349<span>/month</span></div>
            <ul className={styles.planFeatures}>
              <li>✓ Up to 10 agents</li>
              <li>✓ Everything in Pro</li>
              <li>✓ Custom branding</li>
              <li>✓ Bulk generation</li>
            </ul>
            <button className={styles.planBtn} onClick={() => handleUpgrade('agency')}>
              Get Agency — AED 349/mo
            </button>
          </div>
        </div>

        <button className={styles.dismiss} onClick={onClose}>
          Maybe later
        </button>
      </div>
    </div>
  )
}
