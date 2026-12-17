import Icon from './Icon.jsx'
import './Dapps.css'

const apps = ['PancakeSwap', 'Uniswap', '1inch', 'Aave', 'Venus', 'Curve', 'Lido', 'OpenSea']

export default function Dapps() {
  return (
    <section className="section dapps" id="dapps">
      <div className="container dapps-grid">
        <div className="dapps-visual">
          <div className="sheet" role="img" aria-label="Ondrix connection request for pancakeswap.finance">
            <span className="sheet-handle" aria-hidden="true" />
            <span className="sheet-title">Connect request</span>
            <span className="sheet-site">pancakeswap.finance</span>
            <span className="sheet-secure">
              <Icon name="shield" size={14} stroke={2} />
              https://pancakeswap.finance
            </span>
            <div className="sheet-rows">
              <div><span>Account</span><b>Account 1 · 0x8f3a…c21e</b></div>
              <div><span>Network</span><b>BNB Smart Chain</b></div>
            </div>
            <p className="sheet-note">This site will see your address and can ask you to approve transactions.</p>
            <div className="sheet-buttons">
              <span className="sheet-btn ghost">Reject</span>
              <span className="sheet-btn solid">Connect</span>
            </div>
          </div>
        </div>

        <div>
          <span className="eyebrow">dApp browser</span>
          <h2 className="h2">
            The open web of finance, <em>in your pocket.</em>
          </h2>
          <p className="lead">
            Ondrix speaks the same language as the apps you already use. Connect with one tap, and know exactly what you’re
            agreeing to before anything happens.
          </p>
          <ul className="dapps-points">
            <li><Icon name="check" size={18} stroke={2.2} />Works with MetaMask-compatible and EIP-6963 dApps</li>
            <li><Icon name="check" size={18} stroke={2.2} />Per-site permissions you can disconnect anytime</li>
            <li><Icon name="check" size={18} stroke={2.2} />Network switches always ask for your approval</li>
            <li><Icon name="check" size={18} stroke={2.2} />Bookmarks, recents and your own saved sites</li>
          </ul>
          <div className="dapps-apps" aria-label="Works with apps like">
            {apps.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
