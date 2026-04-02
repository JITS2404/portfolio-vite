import { motion } from 'framer-motion';
import './Achievements.css';

const data = [
  { number: '3+', label: 'Production Applications', desc: 'Full-stack apps deployed in real environments' },
  { number: '85%', label: 'AI Accuracy Rate', desc: 'Average accuracy in AI/ML implementations' },
  { number: '75%', label: 'Process Reduction', desc: 'Manual processes automated through solutions' },
  { number: '200+', label: 'Daily AI Interactions', desc: 'Handled by deployed intelligent systems' },
];

const Achievements = () => {
  return (
    <section id="achievements">
      <div className="reveal">
        <h2 className="section-title">Achievements</h2>
        <div className="section-divider" />
      </div>

      <div className="ach-grid">
        {data.map((item, i) => (
          <motion.div
            key={i}
            className="ach-card glass-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -8 }}
          >
            <span className="ach-number">{item.number}</span>
            <span className="ach-label">{item.label}</span>
            <span className="ach-desc">{item.desc}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
