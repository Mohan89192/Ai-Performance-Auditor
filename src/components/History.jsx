import { getHistory, clearHistory, getScoreColor, getScoreLabel, truncateUrl, formatDate } from '../lib/utils'
import { useState } from 'react'

export default function History({ onReAudit }) {
  const [history, setHistory] = useState(getHistory())

  const handleClear = () => {
    clearHistory()
    setHistory([])
  }

  if (history.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '40px 20px',
        color: '#888',
      }}>
        <div style={{ fontSize: '32px', marginBottom: '12px' }}>📭</div>
        <p style={{ fontSize: '14px', margin: 0 }}>
          No audit history yet. Run your first audit above!
        </p>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}>

      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <h3 style={{
          fontSize: '15px',
          fontWeight: '700',
          color: '#1a1a1a',
          margin: 0,
        }}>
          Recent Audits
        </h3>
        <button
          onClick={handleClear}
          style={{
            fontSize: '12px',
            color: '#ef4444',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
            padding: '4px 8px',
            borderRadius: '6px',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'}
          onMouseLeave={e => e.currentTarget.style.background = 'none'}
        >
          Clear all
        </button>
      </div>

      {/* History list */}
      {history.map((item) => {
        const color = getScoreColor(item.score)
        return (
          <div
            key={item.id}
            style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              cursor: 'pointer',
              transition: 'border-color 0.15s, transform 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#3b82f6'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#e2e8f0'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
            onClick={() => onReAudit(item.url)}
          >
            {/* Score circle */}
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: `3px solid ${color}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              background: `${color}12`,
            }}>
              <span style={{
                fontSize: '14px',
                fontWeight: '700',
                color: color,
              }}>
                {item.score}
              </span>
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{
                fontSize: '13px',
                fontWeight: '600',
                color: '#1a1a1a',
                margin: '0 0 2px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {truncateUrl(item.url)}
              </p>
              <p style={{
                fontSize: '11px',
                color: '#888',
                margin: '0 0 6px',
              }}>
                {formatDate(item.fetchTime)} · {item.strategy}
              </p>

              {/* Mini scores */}
              <div style={{
                display: 'flex',
                gap: '6px',
                flexWrap: 'wrap',
              }}>
                {Object.entries(item.scores).map(([key, val]) => (
                  <span key={key} style={{
                    fontSize: '10px',
                    fontWeight: '600',
                    padding: '1px 6px',
                    borderRadius: '20px',
                    background: `${getScoreColor(val)}18`,
                    color: getScoreColor(val),
                  }}>
                    {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}: {val}
                  </span>
                ))}
              </div>
            </div>

            {/* Re-audit arrow */}
            <div style={{
              fontSize: '18px',
              color: '#cbd5e1',
              flexShrink: 0,
            }}>
              →
            </div>
          </div>
        )
      })}
    </div>
  )
}
// ```

// ---

// ## What This Component Does
// ```
// Shows past audit history saved in localStorage
// Features:
//   ✅ Empty state with friendly message
//   ✅ Each past audit shows:
//      → Color coded score circle
//      → URL (truncated if long)
//      → Date + device strategy
//      → Mini score badges for all 4 scores
//   ✅ Click any history item → re-audits that URL
//   ✅ Clear all button to wipe history
//   ✅ Hover animations