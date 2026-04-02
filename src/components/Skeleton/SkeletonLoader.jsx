import './Skeleton.css';

const orbitPositions = [0, 45, 90, 135, 180, 225, 270, 315];

const SkeletonLoader = () => {
  return (
    <div className="skeleton-page">

      {/* Navbar */}
      <div className="sk-navbar">
        <div className="sk sk-logo" />
        <div className="sk-nav-links">
          {[1,2,3,4,5,6,7].map(i => <div key={i} className="sk sk-nav-link" />)}
        </div>
        <div className="sk sk-hire-btn" />
      </div>

      {/* Hero */}
      <div className="sk-hero">
        <div className="sk-hero-left">
          <div className="sk sk-tag" />
          <div className="sk sk-name" />
          <div className="sk sk-role" />
          <div className="sk sk-desc-1" />
          <div className="sk sk-desc-2" />
          <div className="sk sk-desc-3" />
          <div className="sk-btns">
            <div className="sk sk-btn sk-btn-1" />
            <div className="sk sk-btn sk-btn-2" />
            <div className="sk sk-btn sk-btn-3" />
          </div>
        </div>
        <div className="sk-hero-right">
          <div className="sk-orbit">
            <div className="sk sk-profile-circle" />
            {orbitPositions.map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const r = 160;
              const x = Math.cos(rad) * r;
              const y = Math.sin(rad) * r;
              return (
                <div key={i} className="sk sk-orbit-dot"
                  style={{ left: `calc(50% + ${x}px - 22px)`, top: `calc(50% + ${y}px - 22px)` }} />
              );
            })}
          </div>
        </div>
        <div className="sk-stats">
          {[1,2,3].map(i => (
            <div key={i} className="sk-stat">
              <div className="sk sk-stat-num" />
              <div className="sk sk-stat-label" />
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <div className="sk-section">
        <div className="sk sk-pill" />
        <div className="sk sk-heading" />
        <div className="sk-about-lines">
          {['full','90','80','full','70','90','full','80'].map((w, i) => (
            <div key={i} className={`sk sk-line sk-line-${w}`} />
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="sk-section">
        <div className="sk sk-heading" style={{ width: '30%' }} />
        <div className="sk-exp-timeline">
          <div className="sk-exp-line" />
          {[1,2].map(i => (
            <div key={i} className="sk-exp-row">
              <div className="sk sk-exp-dot" />
              <div className="sk-exp-card">
                <div className="sk sk-badge" />
                <div className="sk sk-exp-title" />
                <div className="sk sk-exp-company" />
                <div className="sk sk-exp-meta" />
                <div className="sk sk-line sk-line-full" />
                <div className="sk sk-line sk-line-90" />
                <div className="sk sk-line sk-line-80" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="sk-section">
        <div className="sk sk-pill" />
        <div className="sk sk-heading" />
        <div className="sk-tech-cols">
          {[1,2,3,4,5].map(ci => (
            <div key={ci} className="sk-tech-col">
              <div className="sk sk-tech-title" />
              <div className="sk sk-tech-line" />
              {[1,2,3,4,5].map(ii => <div key={ii} className="sk sk-tech-item" />)}
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="sk-section">
        <div className="sk sk-pill" />
        <div className="sk sk-heading" />
        <div className="sk-projects-grid">
          {[1,2,3].map(i => (
            <div key={i} className="sk-project-card">
              <div className="sk-proj-top">
                <div className="sk sk-proj-icon" />
                <div className="sk sk-proj-num" />
              </div>
              <div className="sk sk-proj-title" />
              <div className="sk sk-proj-desc-1" />
              <div className="sk sk-proj-desc-2" />
              <div className="sk sk-proj-desc-3" />
              <div className="sk-proj-tags">
                {[1,2,3].map(j => <div key={j} className="sk sk-proj-tag" />)}
              </div>
              <div className="sk sk-proj-link" />
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="sk-section">
        <div className="sk sk-pill" />
        <div className="sk sk-heading" />
        <div className="sk-certs-grid">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="sk-cert-card">
              <div className="sk sk-cert-medal" />
              <div className="sk sk-cert-icon" />
              <div className="sk sk-cert-title" />
              <div className="sk sk-cert-issuer" />
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="sk-section">
        <div className="sk sk-pill" style={{ margin: '0 auto 20px', display: 'block' }} />
        <div className="sk sk-heading" style={{ margin: '0 auto 50px', display: 'block' }} />
        <div className="sk-contact-cards">
          {[1,2,3].map(i => (
            <div key={i} className="sk-contact-card">
              <div className="sk sk-contact-icon" />
              <div className="sk sk-contact-label" />
              <div className="sk sk-contact-val" />
            </div>
          ))}
        </div>
        <div className="sk-footer">
          <div>
            <div className="sk sk-footer-name" />
            <div className="sk sk-footer-tag-1" />
            <div className="sk sk-footer-tag-2" style={{ marginTop: 8 }} />
          </div>
          <div className="sk-footer-col">
            <div className="sk sk-footer-col-title" />
            {['link-1','link-2','link-3','link-4','link-5'].map(c => (
              <div key={c} className={`sk sk-footer-link sk-footer-${c}`} />
            ))}
          </div>
          <div className="sk-footer-col">
            <div className="sk sk-footer-col-title" />
            <div className="sk-footer-socials">
              {[1,2,3].map(i => <div key={i} className="sk sk-footer-social" />)}
            </div>
            <div className="sk sk-footer-resume" />
          </div>
        </div>
      </div>

    </div>
  );
};

export default SkeletonLoader;
