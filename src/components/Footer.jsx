import { footerLinks } from '../data/homeData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <a href="#" className="footer__logo">
            <span>🛒</span>
            <span>Top<strong>Market</strong></span>
          </a>
          <p className="footer__tagline">
            Your one-stop shop for everything you need. Quality products, unbeatable prices.
          </p>
          <div className="footer__socials">
            {['Twitter', 'Instagram', 'Facebook', 'YouTube'].map(name => (
              <a key={name} href="#" className="footer__social" aria-label={name}>
                {name === 'Twitter' && '𝕏'}
                {name === 'Instagram' && '📷'}
                {name === 'Facebook' && '📘'}
                {name === 'YouTube' && '▶️'}
              </a>
            ))}
          </div>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title} className="footer__col">
            <h4 className="footer__col-title">{title.charAt(0).toUpperCase() + title.slice(1)}</h4>
            <ul className="footer__col-links">
              {links.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <p>© 2026 TopMarket. All rights reserved.</p>
      </div>
    </footer>
  );
}