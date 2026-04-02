import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    icon: '📊',
    number: '01',
    title: 'Simulating Economic Shock Propagation Using Graph-Based Architecture',
    desc: 'Data-driven macroeconomic simulation platform with real-world data ingestion, Monte Carlo modeling, and policy scenario analysis.',
    tags: ['PostgreSQL', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/JITS2404/echelonx',
  },
  {
    icon: '🏛️',
    number: '02',
    title: 'Operational Governance Architecture',
    desc: 'Full-stack PERN architecture implementing structured multi-role workflows, financial approval logic, and audit-controlled operational governance.',
    tags: ['PostgreSQL', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/JITS2404/operational-governance-architecture',
  },
  {
    icon: '🤖',
    number: '03',
    title: 'Cerebra',
    desc: 'AI-driven virtual assistant built using Python, LiveKit sandbox, and API integrations to enable real-time communication and intelligent interactions. Simulates a personal AI companion capable of handling conversations, executing commands, and integrating with APIs for dynamic responses.',
    tags: ['Python', 'LiveKit', 'API Integration', 'Conversational AI'],
    github: 'https://github.com/JITS2404/conversational-ai-assistant',
  },
  {
    icon: '💹',
    number: '04',
    title: 'AI-Driven Financial Analytics & Investment Modeling',
    desc: 'Data-driven FinTech platform that converts raw market data into optimized portfolios in seconds, eliminating manual analysis. Integrates dividend and value investing frameworks to systematically identify undervalued, financially strong companies.',
    tags: ['Python', 'Pandas', 'NumPy', 'Jupyter'],
    github: 'https://github.com/JITS2404/Finverse-',
  },
];

const Projects = () => (
  <section id="projects">
    <div className="section-wrap">
      <div className="reveal">
        <span className="pill-badge">PROJECTS</span>
        <h2 className="section-heading">Featured <span className="pink">work</span></h2>
      </div>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <motion.div key={i} className="project-card card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -6 }}>
            <div className="project-top">
              <div className="project-icon-box">{p.icon}</div>
              <span className="project-number">{p.number}</span>
            </div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tags">
              {p.tags.map((tag, j) => (
                <span key={j} className="project-tag">{tag}</span>
              ))}
            </div>
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-github">
              View on GitHub →
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
