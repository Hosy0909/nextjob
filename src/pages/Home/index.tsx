//import { Link } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

const nearbyJobs = [
  { title: 'Senior Product Designer', salary: '$120k - $150k', location: 'San Francisco, CA', icon: '🏢', tags: [{l:'Visa sponsor',g:true},{l:'Remote'}] },
  { title: 'Data Analyst', salary: '$90k - $110k', location: 'Austin, TX', icon: '📊', tags: [{l:'OPT/H1B',g:true},{l:'Hybrid'}] },
  { title: 'Frontend Engineer', salary: '$100k - $130k', location: 'Seattle, WA', icon: '💻', tags: [{l:'Visa ready',g:true},{l:'Remote'}] },
];
const recJobs = [
  { title: 'Cloud Architect', company: 'Google', location: 'Zurich, CH', logo: '☁️', tags: [{l:'Visa sponsor',c:'green-sm'},{l:'Relocation',c:'blue-sm'}] },
  { title: 'Immigration Lawyer', company: 'Fragomen', location: 'New York, US', logo: '⚖️', tags: [{l:'H1B expert',c:''}] },
];
const recentJobs = [
  { title: 'ML Engineer', company: 'OpenAI', location: 'Remote', badge: 'New', time: '2h ago', initial: 'AI' },
  { title: 'Cybersecurity Analyst', company: 'CrowdStrike', location: 'Sunnyvale', badge: 'Featured', time: '1d ago', initial: '🛡️' },
];

export default function Home() {
  return (
    <div className="app-shell">
      {/* Header + Search */}
      <div className="header-search-section">
        <div className="header-row">
          <div className="logo-group">
            <button className="menu-btn">
              <div className="menu-icon-inner" />
            </button>
            <span className="logo-text">WorkVisa Hub</span>
          </div>
          <div className="avatar-circle">👤</div>
        </div>
        <div className="search-wrapper">
          <input className="search-field" type="text" placeholder="Search jobs, location..." />
          <div className="search-icon-pos" />
        </div>
      </div>

      {/* Main */}
      <div className="main-content">
        {/* Visa Card */}
        <div className="visa-card">
          <div className="visa-card-top">
            <div>
              <div className="visa-label">VISA STATUS</div>
              <div className="visa-value-row">
                <div className="green-dot" />
                <span className="visa-status-text">Eligible</span>
              </div>
            </div>
            <div className="visa-badge-icon">📄</div>
          </div>
          <div className="visa-desc">You're cleared for full-time professional roles in 24 strategic countries including EU & UK.</div>
          <button className="visa-cta" onClick={() => alert('Visa details demo')}>
            Check full details <span>→</span>
          </button>
        </div>

        {/* Nearby Jobs */}
        <div className="section-block">
          <div className="section-head">
            <div className="section-title-group">
              <div className="title-accent" />
              <span className="title-label">Nearby Jobs</span>
            </div>
            <a href="#" className="section-link">See all <div className="link-chevron" /></a>
          </div>
          <div className="scroll-x-container">
            {nearbyJobs.map((j, i) => (
              <div key={i} className="job-card-h">
                <div className="card-top-row">
                  <div className="company-icon-box">{j.icon}</div>
                  <button className="bookmark-circle">🔖</button>
                </div>
                <div className="job-card-title">{j.title}</div>
                <div className="job-card-meta">
                  <span className="meta-salary">{j.salary}</span>
                  <span className="meta-dot" />
                  <span className="meta-loc">{j.location}</span>
                </div>
                <div className="job-tags-row">
                  {j.tags.map((t, k) => (
                    <span key={k} className={`tag-pill ${t.g ? 'green-tag' : ''}`}>{t.l}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended */}
        <div className="section-block">
          <div className="section-head">
            <div className="section-title-group">
              <div className="title-accent" />
              <span className="title-label">Recommended for you</span>
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {recJobs.map((j, i) => (
              <div key={i} className="job-card-v">
                <div className="company-logo-lg">{j.logo}</div>
                <div className="job-info-flex">
                  <div className="job-info-top">
                    <span className="job-name-v">{j.title}</span>
                    <div className="chevron-right-sm" />
                  </div>
                  <div className="company-sub">{j.company} • {j.location}</div>
                  <div className="vertical-tags">
                    {j.tags.map((t, k) => (
                      <span key={k} className={`tag-sm ${t.c}`}>{t.l}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent */}
        <div className="section-block">
          <div className="section-head">
            <div className="section-title-group">
              <div className="title-accent" />
              <span className="title-label">Recently viewed</span>
            </div>
          </div>
          <div className="recent-list-wrap">
            {recentJobs.map((j, i) => (
              <div key={i}>
                {i > 0 && <div className="divider-light" />}
                <div className="recent-row">
                  <div className="recent-left">
                    <div className="recent-icon-sq">{j.initial}</div>
                    <div className="recent-info-col">
                      <span className="recent-title">{j.title}</span>
                      <span className="recent-sub">{j.company} • {j.location}</span>
                    </div>
                  </div>
                  <div className="recent-right-col">
                    <div className="recent-badge">{j.badge}</div>
                    <div className="recent-time">{j.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  );
}
