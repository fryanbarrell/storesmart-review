const closeIcon = "https://www.figma.com/api/mcp/asset/14a3f9af-2afe-4d9b-9a8e-5d68c3f7528d";

const shiftHistory = [
  'green','green','green','green','green','green','yellow','green','green','green'
];

interface ReviewHeaderProps {
  onClose?: () => void;
}

export default function ReviewHeader({ onClose }: ReviewHeaderProps) {
  return (
    <div style={{ borderBottom: '1px solid #cbd5e1', padding: '16px' }}>

      {/* Title row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <p style={{ fontSize: '32px', fontWeight: 600, color: '#0f172a', margin: 0, letterSpacing: '-0.48px' }}>Review shift</p>
        <img src={closeIcon} alt="close" onClick={onClose} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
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
  );
}
