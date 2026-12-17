import { LINKS } from '../config.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/logo-full.png" alt="Ondrix" width="120" height="98" className="logo-on-dark" />
          <img src="/logo-full-dark.png" alt="Ondrix" width="120" height="98" className="logo-on-light" />
          <p>The self-custody wallet for a more open financial world.</p>
        </div>

        <div className="footer-cols">
          <div>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#networks">Networks</a>
            <a href="#security">Security</a>
            <a href="#dapps">dApp browser</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#faq">FAQ</a>
            <a href={LINKS.support}>Contact</a>
          </div>
          <div>
            <h4>Legal</h4>
            <a href={LINKS.privacy}>Privacy policy</a>
            <a href={LINKS.terms}>Terms of use</a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Ondrix. All rights reserved.</span>
        <span>Ondrix never asks for your recovery phrase.</span>
      </div>
    </footer>
  )
}
