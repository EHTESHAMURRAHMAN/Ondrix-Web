import Icon from './Icon.jsx'
import './Security.css'

const points = [
  { title: 'Encrypted on your device', text: 'Your recovery phrase lives in the phone’s secure storage, protected by the system keystore.' },
  { title: 'Never shared with websites', text: 'dApps only ever receive your public address and the signatures you approve. Never your keys.' },
  { title: 'Every request shows its source', text: 'Connections, signatures and transactions always display the exact domain asking for them.' },
  { title: 'Risky approvals flagged', text: 'Unlimited token approvals and permit signatures carry a clear warning before you continue.' },
  { title: 'Blind signing blocked', text: 'Dangerous legacy signing methods that scams rely on are refused outright.' },
  { title: 'Confirm with your identity', text: 'Every transaction needs your PIN or biometrics, even after the app is unlocked.' },
]

export default function Security() {
  return (
    <section className="section" id="security">
      <div className="container security-grid">
        <div className="security-intro">
          <span className="eyebrow">Security</span>
          <h2 className="h2">
            Built so that <em>only you</em> can move your funds.
          </h2>
          <p className="lead">
            Security in Ondrix isn’t a feature list. It’s the architecture. Your private keys are created, stored and used
            on your device alone.
          </p>
          <div className="security-badge">
            <Icon name="shield" size={28} />
            <span>
              <b>Non-custodial by design</b>
              <small>Not even Ondrix can access your wallet.</small>
            </span>
          </div>
        </div>

        <ol className="security-list">
          {points.map((p, i) => (
            <li key={p.title}>
              <span className="security-num">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
