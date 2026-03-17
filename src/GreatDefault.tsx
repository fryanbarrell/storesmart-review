import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReviewHeader from './ReviewHeader';

const listMagnifyingGlassIcon = "https://www.figma.com/api/mcp/asset/34cc2c22-2e8f-4139-883d-0ad596b553f3";
const arrowRightIcon = "https://www.figma.com/api/mcp/asset/9a19d777-3542-4792-9ffa-24f9b8a40032";
const caretLeftIcon = "https://www.figma.com/api/mcp/asset/6887ed4f-0053-474c-8d67-a994184c813e";
const paperPlaneTiltIcon = "https://www.figma.com/api/mcp/asset/45e9ce44-56a0-448a-b386-141dde902e6b";

const PILLS = [
  'Exceeded expectations',
  'Worked independently',
  'Friendly & respectful',
  'Represented the store well',
  'Professional demeanor',
];

export default function GreatDefault() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (label: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const hasSelection = selected.size > 0;

  return (
    <div style={{
      background: 'white',
      border: '1px solid #cbd5e1',
      borderRadius: '24px',
      boxShadow: '0px 25px 50px -12px rgba(0,0,0,0.15)',
      width: '703px',
      fontFamily: 'Figtree, -apple-system, sans-serif',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>

      <ReviewHeader onClose={() => navigate('/')} />

      {/* Body */}
      <div style={{ padding: '16px 16px 0' }}>

        {/* Section heading */}
        <p style={{ fontSize: '22px', fontWeight: 600, color: '#0f172a', margin: '0 0 4px', letterSpacing: '-0.33px' }}>
          What was great about it?
        </p>
        <p style={{ fontSize: '16px', color: '#475569', margin: 0 }}>
          Select all that apply
        </p>

        {/* Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '13px', padding: '16px 0' }}>
          {PILLS.map(label => {
            const isSelected = selected.has(label);
            return (
              <div
                key={label}
                onClick={() => toggle(label)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  border: isSelected ? '2px solid #0b57c0' : '1px solid #cbd5e1',
                  borderRadius: '48px',
                  cursor: 'pointer',
                  background: 'white',
                  userSelect: 'none',
                }}
              >
                {/* Circle indicator */}
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  border: `1.5px solid ${isSelected ? '#0b57c0' : '#94a3b8'}`,
                  background: isSelected ? '#0b57c0' : 'transparent',
                  flexShrink: 0,
                }} />
                <span style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  color: isSelected ? '#0b57c0' : '#475569',
                  whiteSpace: 'nowrap',
                }}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Additional comments */}
        <div style={{ marginBottom: '16px' }}>
          <p style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a', margin: '0 0 8px' }}>
            Additional comments{' '}
            <span style={{ fontWeight: 400, color: '#94a3b8' }}>(optional)</span>
          </p>
          <textarea
            placeholder="Share any feedback on this partner's shift performance"
            style={{
              width: '100%',
              height: '109px',
              border: '1px solid #cbd5e1',
              borderRadius: '16px',
              padding: '12px',
              fontSize: '16px',
              color: '#0f172a',
              fontFamily: 'Figtree, -apple-system, sans-serif',
              resize: 'none',
              boxSizing: 'border-box',
              outline: 'none',
            }}
          />
        </div>

        {/* Info box */}
        <div style={{
          background: '#f1f5f9',
          borderRadius: '16px',
          padding: '12px',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start',
          marginBottom: '16px',
        }}>
          <div style={{
            background: '#0b57c0',
            borderRadius: '8px',
            padding: '8px',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img src={listMagnifyingGlassIcon} alt="" style={{ width: '24px', height: '24px' }} />
          </div>
          <div>
            <p style={{ fontSize: '16px', fontWeight: 600, color: '#0b57c0', margin: '0 0 4px', letterSpacing: '-0.24px' }}>
              How feedback is reviewed
            </p>
            <p style={{ fontSize: '16px', color: '#0b57c0', margin: '0 0 4px' }}>
              Your feedback helps us send the best partners back to your store.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#0b57c0' }}>Learn more</span>
              <img src={arrowRightIcon} alt="" style={{ width: '20px', height: '20px' }} />
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div style={{
        borderTop: '1px solid #cbd5e1',
        padding: '16px',
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        justifyContent: 'flex-end',
        background: 'white',
      }}>

        {/* Back */}
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            flex: 1,
          }}
        >
          <img src={caretLeftIcon} alt="" style={{ width: '16px', height: '16px' }} />
          <span style={{ fontSize: '16px', fontWeight: 500, color: '#0b57c0' }}>Back</span>
        </button>

        {/* Cancel */}
        <button
          onClick={() => navigate('/')}
          style={{
            height: '44px',
            padding: '0 12px',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            background: 'white',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 500,
            color: '#475569',
            fontFamily: 'Figtree, -apple-system, sans-serif',
          }}
        >
          Cancel
        </button>

        {/* Submit review */}
        <button
          onClick={() => hasSelection && navigate('/great/selected')}
          disabled={!hasSelection}
          style={{
            height: '44px',
            padding: '0 12px',
            borderRadius: '10px',
            border: 'none',
            background: hasSelection ? '#0b57c0' : '#adcdfa',
            cursor: hasSelection ? 'pointer' : 'default',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '16px',
            fontWeight: 500,
            color: hasSelection ? 'white' : 'rgba(255,255,255,0.4)',
            fontFamily: 'Figtree, -apple-system, sans-serif',
            transition: 'background 0.15s',
          }}
        >
          <img src={paperPlaneTiltIcon} alt="" style={{ width: '20px', height: '20px' }} />
          Submit review
        </button>

      </div>
    </div>
  );
}
