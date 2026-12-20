import React from 'react';
import { Script } from 'gatsby';

const year = new Date().getFullYear();

const trim = (path) => path.replace(/\/+$/, '') || '/';

/**
 * The shared shell around every page: the header, the page, the footer, then the theme's script, which
 * Script starts once React has taken over the elements it edits
 * @param {object} props - The page as children, and its location, which marks its own link as current
 */
export default function Layout({ children, location }) {
  const current = (path) => ((path === '/blog/' ? /^\/blog(\/page\/\d+)?\/?$/.test(trim(location.pathname)) : trim(path) === trim(location.pathname)) ? { 'aria-current': 'page' } : {});
  return (
<>
<a className="skip" href="#main">Skip to content</a>

  <header className="site-header">
    <div className="wrap site-header__in">
      <a className="logo" href="/" aria-label="Anther Flower Studio, home">
        <span className="logo__word">Anther</span><span className="logo__sub">Flower studio</span>
      </a>{' '}
      <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu <span aria-hidden="true">+</span></button>
      <nav className="nav" id="site-nav" aria-label="Main">
        <ul>
          <li><a href="/" {...current("/")}>This week</a></li>
          <li><a href="/pricing/" {...current("/pricing/")}>Subscriptions</a></li>
          <li><a href="/about/" {...current("/about/")}>The studio</a></li>
          <li><a href="/blog/" {...current("/blog/")}>Journal</a></li>
          <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
        </ul>
        <a className="btn" href="/pricing/#plans">Subscribe <span className="arrow" aria-hidden="true">&rarr;</span></a>
      </nav>
    </div>
  </header>
{children}
<footer className="site-footer">
    <div className="wrap">
      <div className="footer__grid">
        <div><p className="footer__blurb">A flower studio in Kensington, Philadelphia. Everything we sell was growing within sixty miles of the shop this Monday.</p></div>
        <div><h2>Read</h2><ul><li><a href="/">This week</a></li><li><a href="/pricing/">Subscriptions</a></li><li><a href="/about/">The studio</a></li><li><a href="/blog/">Journal</a></li><li><a href="/contact/">Contact</a></li></ul></div>
        <div><h2>Studio</h2><ul><li>Tue to Sat, 9am to 6pm</li><li>Kensington, Philadelphia</li><li>Deliveries every Wednesday</li></ul></div>
        <div><h2>Write to us</h2><ul><li><a href="mailto:support@dreamr.design">support@dreamr.design</a></li><li><a href="/contact/">Weddings and events</a></li><li><a href="/#workshops">Workshops</a></li></ul></div>
      </div>
      <p className="footer__word" aria-hidden="true">Anther</p>
      <div className="footer__legal"><span>&copy; {year} Anther Flower Studio. All rights reserved.</span><span>Grown close. Cut Monday. Yours by Wednesday.</span></div>
      <p className="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
    </div>
  </footer>
<Script src="/assets/js/main.js" />
</>
  );
}
