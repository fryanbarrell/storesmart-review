const closeIcon = "https://www.figma.com/api/mcp/asset/14a3f9af-2afe-4d9b-9a8e-5d68c3f7528d";
const thumbsUpIcon2 = "https://www.figma.com/api/mcp/asset/1c4c221d-d079-4095-9dfa-b4751f742e75";
const checkIcon2 = "https://www.figma.com/api/mcp/asset/e59bb858-3b04-47d0-88a9-c9b24ca541bb";
const thumbsDownIcon2 = "https://www.figma.com/api/mcp/asset/f090f889-ff97-4750-910e-ec214a98fb3b";

const shiftHistory = [
  'green','green','green','green','green','green','yellow','green','green','green'
];

function FeedbackCard({ icon, bg, label }: { icon: string; bg: string; label: string }) {
  return (
    <div style={{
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

      {/* Header */}
      <div style={{ borderBottom: '1px solid #cbd5e1', padding: '16px' }}>

        {/* Title row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <p style={{ fontSize: '32px', fontWeight: 600, color: '#0f172a', margin: 0, letterSpacing: '-0.48px' }}>Review shift</p>
          <img src={closeIcon} alt="close" style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
        </div>

        {/* Partner info */}
        <p style={{ fontSize: '16px', color: '#475569', margin: '0 0 12px', textAlign: 'left' }}>
          Sarah Martinez · Breakfast Food Prep · 4:00AM - 6:00AM
        </p>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '12px' }}>
          {[
            { label: 'Total shifts', value: '116', color: '#0f172a' },
            { label: 'Shifts at this store', value: '47', color: '#0f172a' },
            { label: 'Positive reviews', value: '105', color: '#059669' },
            { label: 'Trusted by', value: '7', sub: 'Circle K stores', color: '#059669' },
          ].map((stat) => (
            <div key={stat.label} style={{ background: '#f1f5f9', borderRadius: '8px', padding: '8px' }}>
              <p style={{ fontSize: '10px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 0px', textAlign: 'left' }}>{stat.label}</p>
              <p style={{ fontSize: '24px', fontWeight: 600, color: stat.color, margin: 0, textAlign: 'left' }}>
                {stat.value} {stat.sub && <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 400 }}>{stat.sub}</span>}
              </p>
            </div>
          ))}
        </div>

        {/* Shift history */}
        <p style={{ fontSize: '14px', fontWeight: 600, color: '#64748b', margin: '0 0 4px', textAlign: 'left' }}>Sarah's last 10 shifts</p>
        <div style={{ display: 'flex', gap: '4px' }}>
          {shiftHistory.map((color, i) => (
            <div key={i} style={{
              width: '24px', height: '24px', borderRadius: '4px',
              background: color === 'green' ? '#b5f0d5' : '#fde68a'
            }} />
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '16px' }}>
        <p style={{ fontSize: '22px', fontWeight: 600, color: '#0f172a', margin: '0 0 4px', letterSpacing: '-0.33px', textAlign: 'left' }}>How'd this shift go?</p>
        <p style={{ fontSize: '16px', color: '#475569', margin: '0 0 16px', textAlign: 'left' }}>Select the option that best describes this partner's shift</p>

        {/* Feedback options */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <FeedbackCard icon={thumbsDownIcon2} bg="#fffbeb" label="There were issues" />
          <FeedbackCard icon={checkIcon2} bg="#d4e5fc" label="It was good" />
          <FeedbackCard icon={thumbsUpIcon2} bg="#edf9f3" label="It was great" />
        </div>

        {/* Safety concern */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <a href="#" style={{ fontSize: '16px', fontWeight: 500, color: '#dc2626', textDecoration: 'underline' }}>
            There was a safety concern
          </a>
        </div>
      </div>
    </div>
  );
}