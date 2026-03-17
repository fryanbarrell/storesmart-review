import { useNavigate } from 'react-router-dom';
import ReviewHeader from './ReviewHeader';

const thumbsUpIcon2 = "https://www.figma.com/api/mcp/asset/1c4c221d-d079-4095-9dfa-b4751f742e75";
const checkIcon2 = "https://www.figma.com/api/mcp/asset/e59bb858-3b04-47d0-88a9-c9b24ca541bb";
const thumbsDownIcon2 = "https://www.figma.com/api/mcp/asset/f090f889-ff97-4750-910e-ec214a98fb3b";

function FeedbackCard({ icon, bg, label, onClick }: { icon: string; bg: string; label: string; onClick?: () => void }) {
  return (
    <div onClick={onClick} style={{
      background: 'white',
      border: '1px solid #e9eff7',
      borderRadius: '16px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '12px',
      cursor: 'pointer',
    }}>
      <div style={{
        background: bg,
        borderRadius: '50%',
        width: '64px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}>
        <img src={icon} alt="" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
      </div>
      <p style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a', margin: 0 }}>{label}</p>
    </div>
  );
}

export default function ReviewShift() {
  const navigate = useNavigate();
  return (
    <div style={{
      background: 'white',
      border: '1px solid #cbd5e1',
      borderRadius: '24px',
      boxShadow: '0px 25px 50px -12px rgba(0,0,0,0.15)',
      width: '703px',
      fontFamily: 'Figtree, -apple-system, sans-serif',
      overflow: 'hidden',
    }}>

      <ReviewHeader />

      {/* Body */}
      <div style={{ padding: '16px' }}>
        <p style={{ fontSize: '22px', fontWeight: 600, color: '#0f172a', margin: '0 0 4px', letterSpacing: '-0.33px', textAlign: 'left' }}>How'd this shift go?</p>
        <p style={{ fontSize: '16px', color: '#475569', margin: '0 0 16px', textAlign: 'left' }}>Select the option that best describes this partner's shift</p>

        {/* Feedback options */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <FeedbackCard icon={thumbsDownIcon2} bg="#fffbeb" label="There were issues" onClick={() => navigate('/issues')} />
          <FeedbackCard icon={checkIcon2} bg="#d4e5fc" label="It was good" onClick={() => navigate('/good')} />
          <FeedbackCard icon={thumbsUpIcon2} bg="#edf9f3" label="It was great" onClick={() => navigate('/great')} />
        </div>

        {/* Safety concern */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/safety'); }} style={{ fontSize: '16px', fontWeight: 500, color: '#dc2626', textDecoration: 'underline' }}>
            There was a safety concern
          </a>
        </div>
      </div>
    </div>
  );
}