import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface EntryItem { id: number; text: string; }

export default function Resume() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('Min-jun Kim');
  const [nationality, setNationality] = useState('South Korea');
  const [visa, setVisa] = useState('F-2-7 (Points-based)');
  const [email, setEmail] = useState('minjun.kim@example.com');
  const [education, setEducation] = useState<EntryItem[]>([{ id:1, text:'Seoul National University - Computer Science (2020-2024)' }]);
  const [experience, setExperience] = useState<EntryItem[]>([{ id:1, text:'Software Intern - Tech Corp (2023.06-2023.12)' }]);
  const [skills, setSkills] = useState<EntryItem[]>([{ id:1, text:'Python, JavaScript, React' }, { id:2, text:'Korean (Fluent), English (TOEIC 950)' }]);
  const [nextId, setNextId] = useState(10);

  const addItem = (setter: React.Dispatch<React.SetStateAction<EntryItem[]>>) => {
    const text = prompt('Enter details:');
    if (text) { setter(prev => [...prev, { id: nextId, text }]); setNextId(n => n+1); }
  };
  const delItem = (setter: React.Dispatch<React.SetStateAction<EntryItem[]>>, id: number) => {
    setter(prev => prev.filter(e => e.id !== id));
  };

  const previewHtml = `
    <div style="font-family:Manrope,sans-serif;padding:32px;">
      <div style="margin-bottom:16px;">
        <div style="font-size:20px;font-weight:700;margin-bottom:8px;">${name}</div>
        <div style="font-size:14px;color:#45464D;margin-bottom:4px;">${nationality} · ${visa}</div>
        <div style="font-size:14px;color:#45464D;">${email}</div>
      </div>
      <div style="margin-top:16px;border-top:1px solid #F1F5F9;padding-top:12px;">
        <div style="font-weight:600;margin-bottom:8px;">Education</div>
        <ul>${education.map(e => `<li>${e.text}</li>`).join('')}</ul>
      </div>
      <div style="margin-top:16px;border-top:1px solid #F1F5F9;padding-top:12px;">
        <div style="font-weight:600;margin-bottom:8px;">Work Experience</div>
        <ul>${experience.map(e => `<li>${e.text}</li>`).join('')}</ul>
      </div>
      <div style="margin-top:16px;border-top:1px solid #F1F5F9;padding-top:12px;">
        <div style="font-weight:600;margin-bottom:8px;">Skills & Languages</div>
        <div>${skills.map(s => s.text.split(',').map(p => `<span style="display:inline-block;background:rgba(108,248,187,0.4);border-radius:9999px;padding:4px 12px;font-size:12px;margin:0 8px 8px 0;">${p.trim()}</span>`).join('')).join('')}</div>
      </div>
    </div>
  `;

  const copyPreview = () => {
    const div = document.getElementById('resumePreview');
    if (div) navigator.clipboard.writeText(div.innerText).then(() => alert('Preview copied!'));
  };
  const downloadPreview = () => {
    const blob = new Blob([previewHtml], {type:'text/html'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'resume_preview.html';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const steps = [
    { n:1, label:'Personal' },
    { n:2, label:'Education' },
    { n:3, label:'Experience' },
    { n:4, label:'Skills' },
  ];

  return (
    <div className="app-shell" style={{ paddingBottom:100 }}>
      {/* Top Bar */}
      <div className="resume-top-bar">
        <div className="resume-logo-area">
          <div className="resume-menu-icon" />
          <span className="resume-logo-text">WorkVisa Hub</span>
        </div>
        <button onClick={() => navigate('/')} style={{ background:'none', border:'none', cursor:'pointer', fontSize:18, fontWeight:700, color:'#000' }}>←</button>
      </div>

      <div className="resume-main-pad">
        {/* Progress Steps */}
        <div className="progress-steps">
          <div className="progress-line-bg" />
          {steps.map(s => (
            <button key={s.n} className={`step-item ${step === s.n ? 'active' : ''}`} onClick={() => setStep(s.n)}>
              <div className="step-circle">{s.n}</div>
              <div className="step-label-text">{s.label}</div>
            </button>
          ))}
        </div>

        {/* Step 1: Personal */}
        <div className={step === 1 ? '' : 'hidden'}>
          <div className="form-section">
            <div className="form-section-title">Personal Information</div>
            <div className="form-group"><label>Full Name</label><input className="form-input" value={name} onChange={e => setName(e.target.value)} /></div>
            <div className="form-row-2">
              <div className="form-group"><label>Nationality</label><input className="form-input" value={nationality} onChange={e => setNationality(e.target.value)} /></div>
              <div className="form-group">
                <label>Current Visa</label>
                <select className="form-select" value={visa} onChange={e => setVisa(e.target.value)}>
                  <option>F-2-7 (Points-based)</option>
                  <option>D-2 Student</option>
                  <option>H-1 Working Holiday</option>
                </select>
              </div>
            </div>
            <div className="form-group"><label>Email Address</label><input className="form-input" value={email} onChange={e => setEmail(e.target.value)} /></div>
          </div>
        </div>

        {/* Step 2: Education */}
        <div className={step === 2 ? '' : 'hidden'}>
          <div className="form-section">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div className="form-section-title">Education</div>
              <button className="add-btn" onClick={() => addItem(setEducation)}>Add</button>
            </div>
            {education.length === 0 ? (
              <div className="dashed-empty"><div style={{ width:36,height:36,background:'#C6C6CD' }} /><div>No education added. Click + to add.</div></div>
            ) : (
              education.map(e => (
                <div key={e.id} className="entry-row">
                  <div className="entry-info">{e.text}</div>
                  <button className="delete-btn" onClick={() => delItem(setEducation, e.id)}>✕</button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Step 3: Experience */}
        <div className={step === 3 ? '' : 'hidden'}>
          <div className="form-section">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div className="form-section-title">Work Experience</div>
              <button className="add-btn" onClick={() => addItem(setExperience)}>Add</button>
            </div>
            {experience.length === 0 ? (
              <div className="dashed-empty"><div style={{ width:36,height:36,background:'#C6C6CD' }} /><div>No experience added.</div></div>
            ) : (
              experience.map(e => (
                <div key={e.id} className="entry-row">
                  <div className="entry-info">{e.text}</div>
                  <button className="delete-btn" onClick={() => delItem(setExperience, e.id)}>✕</button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Step 4: Skills */}
        <div className={step === 4 ? '' : 'hidden'}>
          <div className="form-section">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div className="form-section-title">Skills & Languages</div>
              <button className="add-btn" onClick={() => addItem(setSkills)}>Add</button>
            </div>
            {skills.length === 0 ? (
              <div className="dashed-empty"><div style={{ width:36,height:36,background:'#C6C6CD' }} /><div>No skills added.</div></div>
            ) : (
              skills.map(e => (
                <div key={e.id} className="entry-row">
                  <div className="entry-info">{e.text}</div>
                  <button className="delete-btn" onClick={() => delItem(setSkills, e.id)}>✕</button>
                </div>
              ))
            )}
          </div>
          {/* AI Panel */}
          <div className="ai-panel" style={{ marginTop:16 }}>
            <div className="ai-glow" />
            <div className="ai-panel-title">✨ AI Resume Enhancer</div>
            <div className="ai-panel-desc">Get professional suggestions to improve your resume based on your visa and skills.</div>
            <button className="ai-btn" onClick={() => alert('AI enhancement demo: Your resume looks great! Consider adding more quantifiable achievements.')}>✨ Enhance with AI</button>
          </div>
        </div>

        {/* Preview */}
        <div>
          <div className="preview-header-row">
            <span style={{ fontSize:16, color:'#45464D' }}>PREVIEW</span>
            <div style={{ display:'flex', gap:8 }}>
              <button onClick={copyPreview} style={{ background:'none', border:'none', cursor:'pointer' }}>📋</button>
              <button onClick={downloadPreview} style={{ background:'none', border:'none', cursor:'pointer' }}>⬇️</button>
            </div>
          </div>
          <div className="preview-card" id="resumePreview" dangerouslySetInnerHTML={{ __html: previewHtml }} />
        </div>

        {/* Visa Score */}
        <div className="visa-score-row">
          <div className="score-check-box">✓</div>
          <div>
            <div style={{ fontWeight:500 }}>Visa Compatibility Score</div>
            <div style={{ fontSize:12, color:'#45464D' }}>Based on your profile, you are eligible for work up to 40hrs/fortnight.</div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="bottom-actions">
        <button className="btn-sec" onClick={() => step > 1 && setStep(s => s-1)}>Previous</button>
        <button className="btn-pri" onClick={() => {
          if (step < 4) setStep(s => s+1);
          else alert('Resume generated! You can download or copy preview.');
        }}>{step === 4 ? 'Generate Resume' : 'Next'}</button>
      </div>
    </div>
  );
}
