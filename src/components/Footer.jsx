import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const socialLinks = [
  { icon: 'bi-github', label: 'GitHub', href: 'https://github.com/' },
  { icon: 'bi-linkedin', label: 'LinkedIn', href: 'https://linkedin.com/' },
  { icon: 'bi-twitter-x', label: 'Twitter/X', href: 'https://twitter.com/' },
  { icon: 'bi-envelope-fill', label: 'Email', href: 'mailto:hello@josh.dev' },
];

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topBorder} />
      <div className="container py-5">
        <div className="row gy-4">
          {/* Brand column */}
          <div className="col-12 col-lg-5">
            <span className={styles.brand}>
              <span className={styles.bracket}>&lt;</span>
              Josh
              <span className={styles.accent}>.</span>
              <span className={styles.bracket}>/&gt;</span>
            </span>
            <p className={styles.tagline}>
              Building things for the web —<br />
              one commit at a time.
            </p>
            <div className={`d-flex gap-2 mt-3 ${styles.socials}`}>
              {socialLinks.map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialBtn}
                  aria-label={label}
                >
                  <i className={`bi ${icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="col-6 col-md-3 col-lg-2 offset-lg-1">
            <p className={styles.colTitle}>Navigation</p>
            <ul className={styles.linkList}>
              {quickLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} className={styles.footerLink}>
                    <i className="bi bi-arrow-right-short"></i>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="col-6 col-md-4 col-lg-4">
            <p className={styles.colTitle}>Stack</p>
            <div className={styles.techGrid}>
              {['React', 'FastAPI', 'Flutter', 'Python', 'Docker', 'Supabase'].map((tech) => (
                <span key={tech} className={styles.techBadge}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`d-flex flex-column flex-md-row justify-content-between align-items-center mt-5 pt-4 ${styles.bottomBar}`}>
          <p className={styles.copyright}>
            © {year} Josh. All rights reserved.
          </p>
          <p className={styles.builtWith}>
            Built with <span className={styles.accent}>React</span> &amp; <span className={styles.accent}>Bootstrap</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
