import { motion } from 'framer-motion';
import { AiFillGithub, AiFillLinkedin, AiOutlineMail } from 'react-icons/ai';
import './Contact.css';

const contactCards = [
  {
    icon: <AiOutlineMail size="2rem" />,
    label: 'Email',
    value: 'jeromissac2004@gmail.com',
    href: 'mailto:jeromissac2004@gmail.com',
  },
  {
    icon: <AiFillLinkedin size="2rem" />,
    label: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://www.linkedin.com/in/jerom-issac-t-s',
  },
  {
    icon: <AiFillGithub size="2rem" />,
    label: 'GitHub',
    value: 'Check my repos',
    href: 'https://github.com/JITS2404',
  },
];

const handleDownload = () => {
  const link = document.createElement('a');
  link.href = '/resume.pdf';
  link.download = 'Jerom_Issac_TS_Resume.pdf';
  link.click();
};

const Contact = () => (
  <section id="contact">
    <div className="section-wrap">
      <div className="reveal" style={{ textAlign: 'center' }}>
        <span className="pill-badge">CONTACT</span>
        <h2 className="section-heading">Let's <span className="pink">connect</span></h2>
        <p className="contact-sub">
          Interested in working together? I'm always open to discussing new projects,
          creative ideas, or opportunities to be part of your vision.
        </p>
      </div>

      <div className="contact-cards">
        {contactCards.map((c, i) => (
          <motion.a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
            className="contact-card card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}>
            <div className="contact-icon">{c.icon}</div>
            <p className="contact-label">{c.label}</p>
            <p className="contact-value">{c.value}</p>
          </motion.a>
        ))}
      </div>

      {/* Footer */}
      <div className="footer-box">
        <div className="footer-brand">
          <h3 className="footer-name">Jerom Issac T S</h3>
          <p className="footer-tagline">
            Full-stack developer building intelligent systems with AI, data analytics, and scalable architectures.
          </p>
        </div>

        <div className="footer-links-col">
          <p className="footer-col-title">QUICK LINKS</p>
          {['Home', 'About', 'Experience', 'Projects', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="footer-link">{link}</a>
          ))}
        </div>

        <div className="footer-connect-col">
          <p className="footer-col-title">CONNECT</p>
          <div className="footer-social">
            <a href="https://github.com/JITS2404" target="_blank" rel="noopener noreferrer" className="footer-social-btn">
              <AiFillGithub size="1.3rem" />
            </a>
            <a href="https://www.linkedin.com/in/jerom-issac-t-s" target="_blank" rel="noopener noreferrer" className="footer-social-btn">
              <AiFillLinkedin size="1.3rem" />
            </a>
            <a href="mailto:jeromissac2004@gmail.com" className="footer-social-btn">
              <AiOutlineMail size="1.3rem" />
            </a>
          </div>
          <button className="footer-resume-btn" onClick={handleDownload}>📄 Download Resume</button>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} <span className="pink">Jerom Issac T S</span>. All rights reserved.</p>
          <p>Designed & Built by Jerom Issac T S</p>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
