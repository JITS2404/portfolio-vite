import { motion } from 'framer-motion';
import './Hero.css';

const orbitIcons = [
  { icon: <img src="/python-logo.jpg" alt="Python" style={{width:'24px',height:'24px',objectFit:'contain',borderRadius:'4px'}} />, label: 'Python', angle: 0 },
  { icon: <img src="/react.png" alt="React" style={{width:'24px',height:'24px',objectFit:'contain'}} />, label: 'React', angle: 45 },
  { icon: <img src="/gen-ai.png" alt="AI" style={{width:'24px',height:'24px',objectFit:'contain'}} />, label: 'AI', angle: 90 },
  { icon: <img src="/tensorflow.png" alt="TensorFlow" style={{width:'24px',height:'24px',objectFit:'contain'}} />, label: 'TensorFlow', angle: 135 },
  { icon: <img src="/node.png" alt="Node.js" style={{width:'24px',height:'24px',objectFit:'contain'}} />, label: 'Node.js', angle: 180 },
  { icon: <img src="/powerbi.png" alt="Power BI" style={{width:'24px',height:'24px',objectFit:'contain'}} />, label: 'Power BI', angle: 225 },
  { icon: <img src="/postgresql.png" alt="PostgreSQL" style={{width:'24px',height:'24px',objectFit:'contain'}} />, label: 'PostgreSQL', angle: 270 },
  { icon: <img src="/supabase.jpg" alt="Supabase" style={{width:'24px',height:'24px',objectFit:'contain'}} />, label: 'Supabase', angle: 315 },
];

const stats = [
  { number: '4+', label: 'Projects Built' },
  { number: '2+', label: 'Internships' },
  { number: '18+', label: 'Certifications' },
];

const Hero = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Jerom_Issac_TS_Resume.pdf';
    link.click();
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-left">
        <motion.p className="hero-hello"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          HELLO, I'M
        </motion.p>

        <motion.h1 className="hero-name"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
          Jerom Issac T S
        </motion.h1>

        <motion.p className="hero-role"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          AI Application Developer & Data Engineer
        </motion.p>

        <motion.p className="hero-desc"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
          Full-stack developer skilled in building AI-enabled applications, data analytics platforms, and intelligent systems that turn complex data into actionable business insights.
        </motion.p>

        <motion.div className="hero-btns"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <a href="#projects" className="btn-view">VIEW MY WORK →</a>
          <a href="#contact" className="btn-contact">GET IN TOUCH</a>
          <button className="btn-resume" onClick={handleDownload}>📄 RESUME</button>
        </motion.div>
      </div>

      <div className="hero-right">
        <div className="orbit-container">
          <div className="orbit-ring" />
          <div className="profile-circle">
            <div className="profile-placeholder">
              <span>JI</span>
            </div>
          </div>
          {orbitIcons.map((item, i) => {
            const rad = (item.angle * Math.PI) / 180;
            const r = 180;
            const x = Math.cos(rad) * r;
            const y = Math.sin(rad) * r;
            return (
              <motion.div
                key={i}
                className="orbit-icon"
                style={{ left: `calc(50% + ${x}px - 22px)`, top: `calc(50% + ${y}px - 22px)` }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
              >
                {item.icon}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="stats-bar">
        {stats.map((s, i) => (
          <div key={i} className="stat-item">
            <span className="stat-num">{s.number}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
