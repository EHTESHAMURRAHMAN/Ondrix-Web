import Icon from './Icon.jsx'
import { LINKS } from '../config.js'
import './Hero.css'

const tokens = [
  { sym: 'BNB', name: 'BNB Smart Chain', amt: '2.4180', tone: '#F3BA2F' },
  { sym: 'USDT', name: 'Tether USD', amt: '1,250.00', tone: '#26A17B' },
  { sym: 'ETH', name: 'Ethereum', amt: '0.3125', tone: '#8C8CF5' },
  { sym: 'POL', name: 'Polygon', amt: '420.75', tone: '#A879F2' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Self-custody wallet</span>
          <h1 className="hero-title">
            Your keys.
            <br />
            <em>Your</em> crypto.
            <br />
            Nothing in between.
          </h1>
          <p className="lead hero-lead">
            Ondrix is a non-custodial wallet for people who take ownership seriously. Hold, send and receive across
            leading networks, and connect to decentralized apps with full clarity on every approval.
          </p>
          <div className="hero-actions">
            <a href={LINKS.playStore} className="btn btn-primary">
              <Icon name="android" size={20} />
              Download for Android
            </a>
            <a href="#features" className="btn btn-ghost">
              Explore features
              <Icon name="arrow" size={18} />
            </a>
          </div>
          <ul className="hero-trust">
            <li><Icon name="check" size={16} stroke={2.2} />Keys never leave your device</li>
            <li><Icon name="check" size={16} stroke={2.2} />7 networks</li>
            <li><Icon name="check" size={16} stroke={2.2} />Built-in dApp browser</li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="phone" role="img" aria-label="Ondrix wallet app home screen">
            <div className="phone-screen">
              <div className="ph-top">
                <span className="ph-account">Account 1</span>
                <span className="ph-net"><i />BNB Smart Chain</span>
              </div>
              <div className="ph-balance">
                <span className="ph-label">Total balance</span>
                <span className="ph-value">$4,281.<small>20</small></span>
                <span className="ph-addr">0x8f3a…c21e</span>
              </div>
              <div className="ph-actions">
                <span><b><Icon name="send" size={18} /></b>Send</span>
                <span><b><Icon name="receive" size={18} /></b>Receive</span>
                <span><b><Icon name="globe" size={18} /></b>Browser</span>
              </div>
              <div className="ph-list">
                <span className="ph-list-title">Tokens</span>
                {tokens.map((t) => (
                  <div className="ph-token" key={t.sym}>
                    <span className="ph-coin" style={{ background: t.tone }}>{t.sym[0]}</span>
                    <span className="ph-token-name">
                      <b>{t.sym}</b>
                      <small>{t.name}</small>
                    </span>
                    <span className="ph-token-amt">{t.amt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-card">
            <span className="hero-card-icon"><Icon name="shield" size={20} /></span>
            <span>
              <b>pancakeswap.finance</b>
              <small>Approval checked · Limited amount</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
