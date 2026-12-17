import './Networks.css'

const nets = [
  { name: 'BNB Smart Chain', sym: 'BNB', tone: '#F3BA2F' },
  { name: 'Ethereum', sym: 'ETH', tone: '#8C8CF5' },
  { name: 'Polygon', sym: 'POL', tone: '#A879F2' },
  { name: 'Arbitrum One', sym: 'ETH', tone: '#4DA3FF' },
  { name: 'Base', sym: 'ETH', tone: '#3D7BFF' },
  { name: 'Optimism', sym: 'ETH', tone: '#FF5A5A' },
  { name: 'Avalanche', sym: 'AVAX', tone: '#F25C5C' },
]

export default function Networks() {
  return (
    <section className="section networks" id="networks">
      <div className="container">
        <div className="section-head networks-head">
          <span className="eyebrow">Networks</span>
          <h2 className="h2">
            One phrase. <em>Seven chains.</em>
          </h2>
          <p className="lead">
            The same address works across every supported EVM network. Switch in a tap, and your tokens and history follow.
          </p>
        </div>

        <ul className="net-list">
          {nets.map((n) => (
            <li key={n.name}>
              <span className="net-dot" style={{ background: n.tone }} />
              <span className="net-name">{n.name}</span>
              <span className="net-sym">{n.sym}</span>
            </li>
          ))}
          <li className="net-more">
            <span className="net-name">Tron, Bitcoin, Solana</span>
            <span className="net-sym">Coming next</span>
          </li>
        </ul>
      </div>
    </section>
  )
}
