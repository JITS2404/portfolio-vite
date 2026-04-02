import { motion } from 'framer-motion';
import './TechStack.css';

const categories = [
  {
    title: 'Languages & Data',
    color: '#8b5cf6',
    items: [
      { abbr: <img src="/python-logo.jpg" alt="Python" style={{width:'22px',height:'22px',objectFit:'contain',borderRadius:'3px'}} />, name: 'Python', color: '#3776ab' },
      { abbr: <img src="/js.png" alt="JavaScript" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'JavaScript', color: '#f7df1e' },
      { abbr: 'TS', name: 'TypeScript', color: '#3178c6' },
      { abbr: <img src="/sql.png" alt="SQL" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'SQL', color: '#336791' },
      { abbr: <img src="/pandas.png" alt="Pandas" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Pandas', color: '#e70488' },
      { abbr: <img src="/numpy.png" alt="NumPy" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'NumPy', color: '#4dabcf' },
      { abbr: <img src="/git.png" alt="Git" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Git', color: '#f05032' },
    ]
  },
  {
    title: 'Front-End & Back-End',
    color: '#ec4899',
    items: [
      { abbr: <img src="/react.png" alt="React" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'React', color: '#61dafb' },
      { abbr: <img src="/node.png" alt="Node.js" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Node.js', color: '#339933' },
      { abbr: <img src="/express.png" alt="Express.js" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Express.js', color: '#ffffff' },
      { abbr: <img src="/rest.png" alt="REST APIs" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'REST APIs', color: '#ff6b35' },
      { abbr: <img src="/html.png" alt="HTML" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'HTML', color: '#e34f26' },
      { abbr: <img src="/css.png" alt="CSS" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'CSS', color: '#1572b6' },
    ]
  },
  {
    title: 'Databases & Storage',
    color: '#8b5cf6',
    items: [
      { abbr: <img src="/postgresql.png" alt="PostgreSQL" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'PostgreSQL', color: '#336791' },
      { abbr: <img src="/supabase.jpg" alt="Supabase" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Supabase', color: '#3ecf8e' },
    ]
  },
  {
    title: 'AI & Machine Learning',
    color: '#ec4899',
    items: [
      { abbr: <img src="/gen-ai.png" alt="Generative AI" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Generative AI', color: '#8b5cf6' },
      { abbr: <img src="/prompt-eng.png" alt="Prompt Eng." style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Prompt Eng.', color: '#a8e6cf' },
      { abbr: <img src="/agentic-ai.png" alt="Agentic AI" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Agentic AI', color: '#ffd93d' },
      { abbr: <img src="/tensorflow.png" alt="TensorFlow" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'TensorFlow', color: '#ff6f00' },
      { abbr: <img src="/opencv.png" alt="OpenCV" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'OpenCV', color: '#00d4aa' },
      { abbr: <img src="/deepface.png" alt="DeepFace" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'DeepFace', color: '#ec4899' },
    ]
  },
  {
    title: 'Analytics & Tools',
    color: '#8b5cf6',
    items: [
      { abbr: <img src="/powerbi.png" alt="Power BI" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Power BI', color: '#f2c811' },
      { abbr: <img src="/jupyter.png" alt="Jupyter" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Jupyter', color: '#f37626' },
      { abbr: <img src="/postman.png" alt="Postman" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'Postman', color: '#ff6c37' },
      { abbr: <img src="/github.png" alt="GitHub" style={{width:'22px',height:'22px',objectFit:'contain'}} />, name: 'GitHub', color: '#ffffff' },
    ]
  }
];

const TechStack = () => (
  <section id="tech-stack">
    <div className="section-wrap">
      <div className="reveal">
        <span className="pill-badge">TECH STACK</span>
        <h2 className="section-heading">Tools I <span className="pink">work with</span></h2>
      </div>
      <div className="tech-columns">
        {categories.map((cat, ci) => (
          <motion.div key={ci} className="tech-col card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.1, duration: 0.5 }}>
            <h3 className="tech-col-title">{cat.title}</h3>
            <div className="tech-col-line" style={{ background: cat.color }} />
            <div className="tech-items-list">
              {cat.items.map((item, ii) => (
                <motion.div key={ii} className="tech-row-item"
                  whileHover={{ x: 4, backgroundColor: 'rgba(139,92,246,0.08)' }}
                  transition={{ duration: 0.2 }}>
                  <span className="tech-abbr" style={{ color: item.color, borderColor: `${item.color}40` }}>
                    {item.abbr}
                  </span>
                  <span className="tech-item-name">{item.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
