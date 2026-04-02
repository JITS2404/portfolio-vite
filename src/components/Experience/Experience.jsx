import { motion } from 'framer-motion';
import './Experience.css';

const experiences = [
  {
    type: 'INTERNSHIP',
    title: 'AI Application Developer',
    company: 'Rathinam Group of Institutions',
    duration: 'Aug 2025 – Feb 2026',
    location: 'Coimbatore, India',
    summary: 'Developed AI-enabled full-stack applications to reduce workflow bottlenecks and replace manual processes with scalable automated systems.',
    points: [
      'AI-enabled internal applications replaced manual workflows and reduced operational turnaround time by 35–40%, improving how information was accessed and processed across teams.',
      'Built end-to-end generative AI assistants integrated with organizational data sources, enabling natural language query interfaces for executive stakeholders and reducing report generation time by 60%.',
      'Business requirements were discussed directly with executive stakeholders and translated into practical system logic rather than theoretical designs.',
      'Designed and deployed KPI decision intelligence systems processing 50K+ data points monthly, providing real-time performance visibility and predictive analytics for strategic planning.',
    ]
  },
  {
    type: 'INTERNSHIP',
    title: 'Data Analytics Intern',
    company: 'Rathinam Technical Campus — Digital Learning & Professional Society',
    duration: 'Jan 2025 – July 2025',
    location: 'Coimbatore, India',
    summary: 'Cleaned, analyzed, and visualized academic datasets using Python and Power BI to improve reporting accuracy and support institutional decision-making.',
    points: [
      'Academic performance data was consolidated, cleaned, and analyzed using Python and Power BI to improve reporting accuracy by 25–30%.',
      'KPI structures helped standardize performance evaluation across departments, creating consistent visibility into outcomes and trends.',
      'Dashboards and visual reports enabled leadership to identify learning patterns and adjust academic planning accordingly.',
      'Regular interaction with academic and administrative teams ensured analytics outputs aligned with real operational needs.',
    ]
  }
];

const Experience = () => (
  <section id="experience">
    <div className="section-wrap">
      <div className="reveal">
        <h2 className="section-heading">My <span className="pink">journey</span></h2>
      </div>
      <div className="exp-timeline">
        <div className="exp-line" />
        {experiences.map((exp, i) => (
          <motion.div key={i} className="exp-row"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.15 }}>
            <div className="exp-dot" />
            <div className="exp-card card">
              <span className="exp-type-badge">{exp.type}</span>
              <h3 className="exp-title">{exp.title}</h3>
              <p className="exp-company">{exp.company}</p>
              <p className="exp-meta">
                <strong>{exp.duration}</strong>&nbsp;&nbsp;{exp.location}
              </p>
              <p className="exp-summary">{exp.summary}</p>
              <ul className="exp-points">
                {exp.points.map((pt, j) => (
                  <li key={j}><span className="exp-bullet" />{pt}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
