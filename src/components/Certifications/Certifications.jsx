import { motion } from 'framer-motion';
import './Certifications.css';

const certs = [
  { icon: '🤖', title: 'Generative AI for Business', issuer: 'IBM' },
  { icon: '🧠', title: 'Gen AI and ChatGPT', issuer: 'Coursera' },
  { icon: '✍️', title: 'Prompt Engineering for ChatGPT', issuer: 'Coursera' },
  { icon: '🎯', title: 'Art of Prompting', issuer: 'Coursera' },
  { icon: '📊', title: 'Business Analysis & Process Management', issuer: 'Coursera' },
  { icon: '💹', title: 'Financial Markets', issuer: 'Coursera' },
  { icon: '📈', title: 'Investment Risk Management', issuer: 'Coursera' },
  { icon: <img src="/python-logo.jpg" alt="Python" style={{width:'28px',height:'28px',objectFit:'contain'}} />, title: 'Python for Data Science', issuer: 'Coursera' },
  { icon: '📉', title: 'Data Visualization using Python', issuer: 'IBM' },
  { icon: '🔢', title: 'Working with Data', issuer: 'IBM' },
  { icon: '🔥', title: 'Deep Learning using PyTorch', issuer: 'Coursera' },
  { icon: '🌐', title: 'Google Introduction to AI', issuer: 'Google' },
  { icon: '⚛️', title: 'Front End Apps with React', issuer: 'IBM' },
  { icon: '🖥️', title: 'Full Stack Development', issuer: 'Coursera' },
  { icon: '🔙', title: 'Back End with Node.js & Express', issuer: 'IBM' },
  { icon: '🛡️', title: 'Cybersecurity', issuer: 'Coursera' },
  { icon: '☁️', title: 'Cloud Computing', issuer: 'Coursera' },
  { icon: '🏢', title: 'Microsoft Enterprise Product Management', issuer: 'Microsoft' },
];

const Certifications = () => (
  <section id="certifications">
    <div className="section-wrap">
      <div className="reveal">
        <span className="pill-badge">CERTIFICATIONS</span>
        <h2 className="section-heading">Professional <span className="pink">credentials</span></h2>
      </div>
      <div className="certs-grid">
        {certs.map((cert, i) => (
          <motion.div key={i} className="cert-card card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -5 }}>
            <div className="cert-medal">🏅</div>
            <div className="cert-icon-box">{cert.icon}</div>
            <h3 className="cert-title">{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;
