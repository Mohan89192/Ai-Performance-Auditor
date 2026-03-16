import { useState } from 'react'
import { isValidUrl } from '../lib/utils'

export default function AuditForm({ onAudit, loading }) {
  const [url, setUrl] = useState('')
  const [strategy, setStrategy] = useState('mobile')
  const [error, setError] = useState('')
  const [compareMode, setCompareMode] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const trimmed = url.trim()

    if (!trimmed) {
      setError('Please enter a URL')
      return
    }

    const withProtocol = trimmed.startsWith('http')
      ? trimmed
      : `https://${trimmed}`

    if (!isValidUrl(withProtocol)) {
      setError('Please enter a valid URL e.g. https://example.com')
      return
    }

    onAudit(withProtocol, strategy, compareMode)
  }

  const exampleSites = [
    'https://google.com',
    'https://github.com',
    'https://amazon.in',
    'https://flipkart.com',
  ]

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e2e8f0',
      borderRadius: '16px',
      padding: '28px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    }}>

      {/* Title */}
      <div>
        <h2 style={{
          fontSize: '17px',
          fontWeight: '700',
          color: '#1a1a1a',
          margin: '0 0 4px',
        }}>
          Enter Website URL
        </h2>
        <p style={{
          fontSize: '13px',
          color: '#888',
          margin: 0,
        }}>
          Get AI-powered performance insights with actionable fixes
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '12px',
        }}>
          {/* URL Input */}
          <div style={{ flex: 1, position: 'relative' }}>
            <span style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '16px',
              pointerEvents: 'none',
            }}>
              🌐
            </span>
            <input
              type="text"
              value={url}
              onChange={e => {
                setUrl(e.target.value)
                setError('')
              }}
              placeholder="https://yourwebsite.com"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px 12px 12px 38px',
                fontSize: '14px',
                border: error ? '1.5px solid #ef4444' : '1.5px solid #e2e8f0',
                borderRadius: '10px',
                outline: 'none',
                color: '#1a1a1a',
                background: loading ? '#f8fafc' : '#fff',
                boxSizing: 'border-box',
                transition: 'border-color 0.15s',
              }}
              onFocus={e => {
                if (!error) e.target.style.borderColor = '#3b82f6'
              }}
              onBlur={e => {
                if (!error) e.target.style.borderColor = '#e2e8f0'
              }}
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '12px 24px',
              background: loading ? '#94a3b8' : '#3b82f6',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              whiteSpace: 'nowrap',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => {
              if (!loading) e.currentTarget.style.background = '#2563eb'
            }}
            onMouseLeave={e => {
              if (!loading) e.currentTarget.style.background = '#3b82f6'
            }}
          >
            {loading ? '⏳ Analyzing...' : '🔍 Analyze'}
          </button>
        </div>

        {/* Error message */}
        {error && (
          <p style={{
            fontSize: '12px',
            color: '#ef4444',
            margin: '0 0 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}>
            ⚠️ {error}
          </p>
        )}

        {/* Options row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
        }}>

          {/* Strategy toggle */}
          <div style={{
            display: 'flex',
            background: '#f1f5f9',
            borderRadius: '8px',
            padding: '3px',
            gap: '2px',
          }}>
            {['mobile', 'desktop'].map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setStrategy(s)}
                style={{
                  padding: '6px 14px',
                  fontSize: '13px',
                  fontWeight: '600',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  background: strategy === s ? '#fff' : 'transparent',
                  color: strategy === s ? '#1a1a1a' : '#888',
                  boxShadow: strategy === s ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  transition: 'all 0.15s',
                }}
              >
                {s === 'mobile' ? '📱' : '🖥️'} {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          {/* Compare toggle */}
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            fontSize: '13px',
            color: '#555',
            fontWeight: '500',
          }}>
            <div
              onClick={() => setCompareMode(!compareMode)}
              style={{
                width: '36px',
                height: '20px',
                borderRadius: '10px',
                background: compareMode ? '#3b82f6' : '#cbd5e1',
                position: 'relative',
                cursor: 'pointer',
                transition: 'background 0.2s',
                flexShrink: 0,
              }}
            >
              <div style={{
                position: 'absolute',
                top: '2px',
                left: compareMode ? '18px' : '2px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#fff',
                transition: 'left 0.2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }} />
            </div>
            Compare mobile vs desktop
          </label>
        </div>
      </form>

      {/* Example sites */}
      <div>
        <p style={{
          fontSize: '12px',
          color: '#888',
          margin: '0 0 8px',
          fontWeight: '600',
        }}>
          Try with these sites:
        </p>
        <div style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
        }}>
          {exampleSites.map(site => (
            <button
              key={site}
              type="button"
              onClick={() => {
                setUrl(site)
                setError('')
              }}
              style={{
                fontSize: '12px',
                padding: '4px 10px',
                border: '1px solid #e2e8f0',
                borderRadius: '20px',
                background: '#f8fafc',
                color: '#3b82f6',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#eff6ff'
                e.currentTarget.style.borderColor = '#3b82f6'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#f8fafc'
                e.currentTarget.style.borderColor = '#e2e8f0'
              }}
            >
              {new URL(site).hostname}
            </button>
          ))}
        </div>
      </div>

    </div>
  )
}
// ```

// ---

// ## What This Component Does
// ```
// Main URL input form — first thing user sees
// Features:
//   ✅ URL input with globe icon
//   ✅ Auto adds https:// if user forgets
//   ✅ Validates URL before submitting
//   ✅ Mobile / Desktop strategy toggle
//   ✅ Compare mode toggle (mobile vs desktop)
//   ✅ Error messages with red border
//   ✅ Example sites — click to auto-fill
//   ✅ Loading state disables everything
//   ✅ Hover animations on all buttons