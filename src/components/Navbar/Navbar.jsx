import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Home', 'About', 'Experience', 'Tech Stack', 'Projects', 'Certifications', 'Contact'];

  return (
    <motion.nav className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <a href="#home" className="nav-logo">&lt;JI/&gt;</a>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map((link, i) => (
          <li key={link}>
            <a href={`#${link.toLowerCase().replace(' ', '-')}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          </li>
        ))}
      </ul>

      <a href="mailto:jeromissacts@gmail.com" className="hire-btn">Hire Me</a>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
    </motion.nav>
  );
};

export default Navbar;
