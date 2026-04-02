import { motion } from 'framer-motion';
import './About.css';

const paragraphs = [
  { text: 'I build intelligent, full-stack systems where data, automation, and business logic come together to solve real operational problems.', dir: 'left' },
  { text: 'My work sits at the intersection of applied AI, data analytics, and software engineering. Rather than focusing on isolated features or models, I design end-to-end solutions that translate complex requirements into scalable systems used in real environments.', dir: 'right' },
  { text: 'I enjoy working on problems that demand both technical depth and business understanding, especially where data integrity and decision quality matter.', dir: 'left' },
  { text: "I'm particularly interested in AI-enabled applications, analytics-driven platforms, and decision-support systems that improve efficiency, transparency, and outcomes. My approach is pragmatic, impact-oriented, and grounded in building systems that are useful, explainable, and reliable.", dir: 'right' },
  { text: 'Currently, I am focused on expanding my expertise in data science for business and applied AI, with the goal of contributing to teams that build intelligent products and data-driven solutions at scale.', dir: 'left' },
];

const variants = {
  left:  { hidden: { x: -60, opacity: 0 }, visible: { x: 0, opacity: 1 } },
  right: { hidden: { x: 60, opacity: 0 },  visible: { x: 0, opacity: 1 } },
};

const About = () => (
  <section id="about">
    <div className="section-wrap">
      <div className="reveal">
        <span className="pill-badge">ABOUT ME</span>
        <h2 className="section-heading">
          Passionate about building <br />
          <span className="pink">intelligent systems</span>
        </h2>
      </div>
      <div className="about-body">
        {paragraphs.map((p, i) => (
          <motion.p key={i} className="about-para"
            variants={variants[p.dir]}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}>
            {p.text}
          </motion.p>
        ))}
      </div>
    </div>
  </section>
);

export default About;
