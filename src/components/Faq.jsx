import Icon from './Icon.jsx'
import './Faq.css'

const faqs = [
  {
    q: 'Is Ondrix a custodial wallet?',
    a: 'No. Ondrix is fully non-custodial. Your recovery phrase and private keys are created and stored only on your device, and only you can move your funds.',
  },
  {
    q: 'What happens if I lose my phone?',
    a: 'Install Ondrix on a new device and import your 12-word recovery phrase. Your accounts and balances will be restored. Without the phrase, nobody can recover the wallet, including Ondrix.',
  },
  {
    q: 'Can Ondrix support recover my wallet?',
    a: 'No. We never have your recovery phrase or keys. Anyone claiming to be Ondrix support and asking for your phrase is a scammer.',
  },
  {
    q: 'Which networks are supported?',
    a: 'BNB Smart Chain, Ethereum, Polygon, Arbitrum One, Base, Optimism and Avalanche C-Chain, with Tron, Bitcoin and Solana planned next.',
  },
  {
    q: 'Does Ondrix charge fees on sends?',
    a: 'Ondrix does not add a fee to sending or receiving. You only pay the network fee, which goes to the blockchain, not to us.',
  },
  {
    q: 'Is it safe to connect to dApps?',
    a: 'Ondrix shows the exact website, network and details for every request, and warns about unlimited approvals and permit signatures. Only connect to sites you trust, and disconnect any site from the browser menu.',
  },
]

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container faq-grid">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 className="h2">
            Questions, <em>answered.</em>
          </h2>
          <p className="lead">Can’t find what you’re looking for? Reach out to our support team anytime.</p>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span className="faq-icon"><Icon name="plus" size={18} /></span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
