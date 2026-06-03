import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function VisaCheck() {
  const navigate = useNavigate();
  const [visaType, setVisaType] = useState('Working Holiday (Subclass 417)');
  const [hours, setHours] = useState('');
  const [showResult, setShowResult] = useState(false);

  return (
    <div className="app-shell">
      {/* Top Bar */}
      <div className="visacheck-top-bar">
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ width:20,height:20,background:'#000',borderRadius:2 }} />
          <span style={{ fontWeight:700,fontSize:20,color:'#000' }}>WorkVisa Hub</span>
        </div>
        <button onClick={() => navigate('/')} style={{ background:'none', border:'none', cursor:'pointer', fontSize:18, fontWeight:700, color:'#000' }}>←</button>
      </div>

      {/* Main */}
      <div style={{ padding:'24px 16px 0', display:'flex', flexDirection:'column', gap:32 }}>
        {/* Input */}
        <div className="visacheck-input-section">
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            <div className="field-label">Select visa type</div>
            <div className="select-dropdown" onClick={() => {
              const types = ['Working Holiday (Subclass 417)', 'Student Visa (Subclass 500)', 'Skilled Graduate (Subclass 485)', 'F-2-7 (Points-based)', 'H-1 Working Holiday'];
              const idx = types.indexOf(visaType);
              setVisaType(types[(idx + 1) % types.length]);
            }}>
              <span>{visaType}</span>
              <div className="arrow-down-sm" />
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            <div className="field-label">Work hours / conditions (Optional)</div>
            <input className="text-input-box" type="text" placeholder="e.g. 40 hours per fortnight" value={hours} onChange={e => setHours(e.target.value)} />
          </div>
          <button className="check-full-btn" onClick={() => setShowResult(true)}>Check eligibility</button>
        </div>

        {/* Result Card */}
        {showResult && (
          <div className="result-card">
            <div className="progress-ring">
              <div className="ring-inner-icon" />
              <div className="check-badge-sm">✓</div>
            </div>
            <div style={{ textAlign:'center' }}>
              <div className="eligible-badge">ELIGIBLE</div>
              <div className="result-title-big">Work Visa Approved</div>
              <div className="result-desc-text" style={{ marginTop:8 }}>
                You can work up to 40 hours per fortnight<br />during semester break.
              </div>
            </div>
            <div className="details-divider">
              <div className="info-row-w">
                <div className="info-left-w">
                  <div className="info-icon-sq" />
                  <span className="info-label-w">Maximum hours</span>
                </div>
                <span className="info-val-w">40h / fortnight</span>
              </div>
              <div className="info-row-w">
                <div className="info-left-w">
                  <div className="info-icon-sq" />
                  <span className="info-label-w">Visa condition</span>
                </div>
                <span className="info-val-w">8107 – Work limited</span>
              </div>
              <button className="outline-cta">View full conditions →</button>
            </div>
          </div>
        )}

        {/* Illustration Card */}
        <div className="illust-card">
          <div className="illust-text">Explore job opportunities<br />with your visa type</div>
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  );
}
