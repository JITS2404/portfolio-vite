import { AiFillGithub, AiFillLinkedin, AiFillMail } from 'react-icons/ai';
import './Footer.css';

const Footer = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Jerom_Issac_TS_Resume.pdf';
    link.click();
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">
            <span className="logo-bracket">&lt;</span>JI<span className="logo-bracket">/&gt;</span>
          </span>
          <p className="footer-tagline">
            Building intelligent systems that bridge data, automation, and business impact.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Navigation</h4>
          {['Projects', 'Technologies', 'Experience', 'About'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="footer-link">{link}</a>
          ))}
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Contact</h4>
          <a href="mailto:jeromissac2004@gmail.com" className="footer-link footer-contact">
            <AiFillMail size="1rem" /> jeromissac2004@gmail.com
          </a>
          <a href="https://github.com/JITS2404" target="_blank" rel="noopener noreferrer" className="footer-link footer-contact">
            <AiFillGithub size="1rem" /> github.com/JITS2404
          </a>
          <a href="https://www.linkedin.com/in/jerom-issac-t-s" target="_blank" rel="noopener noreferrer" className="footer-link footer-contact">
            <AiFillLinkedin size="1rem" /> jerom-issac-t-s
          </a>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Resources</h4>
          <p className="footer-open">Open to opportunities in AI development, data analytics, and intelligent system architecture.</p>
          <button className="footer-resume-btn" onClick={handleDownload}>
            📄 Download Resume
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Jerom Issac T S. All rights reserved.</p>
        <p>AI Developer · Data Engineer · Full-Stack Developer</p>
      </div>
    </footer>
  );
};

export default Footer;
