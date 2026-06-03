import { useNavigate } from 'react-router-dom';

interface Props { active: 'home' | 'jobs' | 'resume' | 'saved' | 'profile'; }

const items = [
  { key:'home', label:'Home', path:'/' },
  { key:'jobs', label:'Jobs', path:'/' },
  { key:'resume', label:'Resume', path:'/resume' },
  { key:'saved', label:'Saved', path:'/' },
  { key:'profile', label:'Profile', path:'/' },
];

export default function BottomNav({ active }: Props) {
  const navigate = useNavigate();
  return (
    <div className="bottom-nav">
      {items.map(item => (
        <button
          key={item.key}
          className={`nav-item ${item.key === active ? 'active-indicator' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <div className={`nav-icon-dot ${item.key === active ? 'active' : ''}`} />
          <span className={`nav-label ${item.key === active ? 'active' : ''}`}>{item.label}</span>
        </button>
      ))}
    </div>
  );
}
