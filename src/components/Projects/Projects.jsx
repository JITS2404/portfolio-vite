import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    icon: '📊',
    number: '01',
    title: 'EchelonX — Economic Simulation Engine',
    desc: 'Simulates how economic shocks propagate across interconnected variables, enabling real-time policy scenario analysis (<2s execution). Processes 10,000+ Monte Carlo iterations to model cascading effects across sectors.',
    tags: ['PostgreSQL', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/JITS2404/echelonx',
  },
  {
    icon: '🎓',
    number: '02',
    title: 'EduMetric — Institutional Placement Intelligence System',
    desc: 'Decision intelligence platform used by institutional leadership (Board of Directors, CEO, AGM, IT Head) to track placement performance. Processed 10,000+ student records annually and reduced reporting turnaround time by ~40%.',
    tags: ['PostgreSQL', 'Express.js', 'React.js', 'Node.js', 'Recharts'],
    github: 'https://github.com/JITS2404/edumetric-placement-intelligence',
  },
  {
    icon: '🏛️',
    number: '03',
    title: 'Operational Governance System',
    desc: 'Reduced approval workflow complexity by structuring multi-role financial systems with audit tracking. Implements role-based access control, financial approval logic, and complete audit trails for operational governance.',
    tags: ['PostgreSQL', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/JITS2404/operational-governance-architecture',
  },
  {
    icon: '💹',
    number: '04',
    title: 'Finverse — Investment Intelligence Engine',
    desc: 'Generated equal-weight portfolios instantly, eliminating manual allocation effort. Converts raw market data into optimized portfolios in seconds by integrating dividend and value investing frameworks to identify undervalued companies.',
    tags: ['Python', 'Pandas', 'NumPy', 'Jupyter'],
    github: 'https://github.com/JITS2404/Finverse-',
  },
  {
    icon: '🤖',
    number: '05',
    title: 'Cerebra — AI Virtual Assistant',
    desc: 'Real-time conversational AI assistant built with Python and LiveKit. Handles dynamic conversations, executes commands, and integrates with external APIs for intelligent, context-aware responses.',
    tags: ['Python', 'LiveKit', 'API Integration', 'Conversational AI'],
    github: 'https://github.com/JITS2404/conversational-ai-assistant',
  },
];

const Projects = () => (
  <section id="projects">
    <div className="section-wrap">
      <div className="reveal" style={{ marginBottom: '2.5rem' }}>
        <span className="pill-badge">PROJECTS</span>
        <h2 className="section-heading">Featured <span className="pink">work</span></h2>
        <p style={{ marginTop: '1rem', fontSize: '1.05rem', color: 'rgba(255,255,255,0.65)', maxWidth: '700px', lineHeight: '1.6' }}>
          I design decision intelligence systems across finance, economics, and real-world operations.
        </p>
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
