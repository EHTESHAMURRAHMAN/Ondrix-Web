import Icon from './Icon.jsx'
import { LINKS } from '../config.js'
import './Download.css'

export default function Download() {
  return (
    <section className="download" id="download">
      <div className="container">
        <div className="download-card">
          <img src="/logo-mark.png" alt="" className="download-mark" width="72" height="72" />
          <h2 className="h2">
            Take custody of <em>what’s yours.</em>
          </h2>
          <p className="lead">Download Ondrix and set up your self-custody wallet in under a minute.</p>
          <div className="download-actions">
            <a href={LINKS.playStore} className="btn btn-primary">
              <Icon name="android" size={20} />
              Get it on Google Play
            </a>
            {LINKS.appStore ? (
              <a href={LINKS.appStore} className="btn btn-ghost">
                <Icon name="apple" size={20} />
                Download on the App Store
              </a>
            ) : (
              <span className="btn btn-ghost" aria-disabled="true">
                <Icon name="apple" size={20} />
                iOS coming soon
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
