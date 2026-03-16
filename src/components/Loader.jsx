export default function Loader({ url }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 20px',
      gap: '24px',
    }}>

      {/* Spinner */}
      <div style={{
        width: '56px',
        height: '56px',
        border: '4px solid #f0f0f0',
        borderTop: '4px solid #3b82f6',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />

      {/* Steps */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
      }}>
        <p style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#1a1a1a',
          margin: 0,
        }}>
          Analyzing performance...
        </p>
        <p style={{
          fontSize: '14px',
          color: '#888',
          margin: 0,
          maxWidth: '300px',
          textAlign: 'center',
        }}>
          {url ? `Running audit on ${url}` : 'Fetching Core Web Vitals'}
        </p>
      </div>

      {/* Progress steps */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: '100%',
        maxWidth: '320px',
      }}>
        {[
          { icon: '🌐', text: 'Fetching Core Web Vitals' },
          { icon: '📊', text: 'Analyzing performance scores' },
          { icon: '🤖', text: 'Running AI analysis' },
          { icon: '📝', text: 'Generating fix suggestions' },
        ].map((step, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 14px',
            background: '#f8fafc',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            animation: `fadeIn 0.4s ease ${i * 0.3}s both`,
          }}>
            <span style={{ fontSize: '16px' }}>{step.icon}</span>
            <span style={{
              fontSize: '13px',
              color: '#555',
            }}>
              {step.text}
            </span>
            <div style={{
              marginLeft: 'auto',
              width: '14px',
              height: '14px',
              border: '2px solid #cbd5e1',
              borderTop: '2px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }} />
          </div>
        ))}
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
// ```

// ---

// ## What This Component Does
// ```
// Shows while the audit is running — typically 8-15 seconds
// Displays:
//   ✅ Spinning circle at top
//   ✅ "Analyzing performance..." heading
//   ✅ The URL being audited
//   ✅ 4 animated steps fading in one by one
//      → Fetching Core Web Vitals
//      → Analyzing performance scores
//      → Running AI analysis
//      → Generating fix suggestions