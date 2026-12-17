import './Steps.css'

const steps = [
  {
    title: 'Create or import',
    text: 'Generate a new wallet in seconds, or bring an existing one with your recovery phrase or private key.',
  },
  {
    title: 'Secure your phrase',
    text: 'Write down your 12 words and keep them offline. Then set a PIN and turn on biometrics.',
  },
  {
    title: 'Send, receive, explore',
    text: 'Move assets across networks, track your history, and step into decentralized apps with confidence.',
  },
]

export default function Steps() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head steps-head">
          <span className="eyebrow">Get started</span>
          <h2 className="h2">
            Ready in <em>under a minute.</em>
          </h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
