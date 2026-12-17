import Icon from './Icon.jsx'
import './Features.css'

const items = [
  {
    icon: 'key',
    title: 'True self-custody',
    text: 'Your recovery phrase is generated and encrypted on your device. Ondrix never sees it, stores it or sends it anywhere.',
  },
  {
    icon: 'layers',
    title: 'One wallet, many networks',
    text: 'BNB Smart Chain, Ethereum, Polygon, Arbitrum, Base, Optimism and Avalanche, all from a single recovery phrase.',
  },
  {
    icon: 'radar',
    title: 'Tokens found for you',
    text: 'Ondrix detects the tokens you hold automatically, with logos, so your portfolio is complete without manual setup.',
  },
  {
    icon: 'globe',
    title: 'Built-in dApp browser',
    text: 'Swap, lend and stake on decentralized apps directly inside the wallet, with connections you can review and revoke.',
  },
  {
    icon: 'eye',
    title: 'Approvals in plain sight',
    text: 'Every request shows the site, network, amount and contract. Unlimited approvals and permits are flagged before you sign.',
  },
  {
    icon: 'finger',
    title: 'Biometric protection',
    text: 'Lock the app with a PIN or biometrics, and confirm every transaction with your fingerprint or face.',
  },
]

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-head features-head">
          <div>
            <span className="eyebrow">Features</span>
            <h2 className="h2">
              Everything a wallet should be.
              <br />
              <em>Nothing it shouldn’t.</em>
            </h2>
          </div>
          <p className="lead">
            Designed around one principle: you stay in control of your assets and your decisions, at every step.
          </p>
        </div>

        <div className="features-grid">
          {items.map((f) => (
            <article className="feature" key={f.title}>
              <span className="feature-icon">
                <Icon name={f.icon} size={24} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
