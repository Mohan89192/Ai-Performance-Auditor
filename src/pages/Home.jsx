import { useState } from 'react'
import AuditForm from '../components/AuditForm'
import History from '../components/History'
import Loader from '../components/Loader'
import Results from './Results'
import { saveToHistory } from '../lib/utils'
import axios from 'axios'

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [auditData, setAuditData] = useState(null)
  const [compareData, setCompareData] = useState(null)
  const [error, setError] = useState('')
  const [currentUrl, setCurrentUrl] = useState('')

  const handleAudit = async (url, strategy, compareMode) => {
    setLoading(true)
    setError('')
    setAuditData(null)
    setCompareData(null)
    setCurrentUrl(url)

    try {
      if (compareMode) {
        const res = await axios.post('/api/compare', { url })
        setCompareData(res.data.data)
        saveToHistory(res.data.data.mobile)
      } else {
        const res = await axios.post('/api/audit', { url, strategy })
        setAuditData(res.data.data)
        saveToHistory(res.data.data)
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Something went wrong. Please check the URL and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setAuditData(null)
    setCompareData(null)
    setError('')
    setCurrentUrl('')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8fafc',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    }}>

      {/* Navbar */}
      <nav style={{
        background: '#fff',
        borderBottom: '1px solid #e2e8f0',
        padding: '0 24px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
          }}
          onClick={handleReset}
        >
          <div style={{
            width: '32px',
            height: '32px',
            background: '#3b82f6',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
          }}>
            ⚡
          </div>
          <span style={{
            fontSize: '16px',
            fontWeight: '700',
            color: '#1a1a1a',
          }}>
            PerfAI
          </span>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <span style={{
            fontSize: '12px',
            padding: '4px 10px',
            background: '#eff6ff',
            color: '#3b82f6',
            borderRadius: '20px',
            fontWeight: '600',
          }}>
            Powered by Claude AI
          </span>
        </div>
      </nav>

      <div style={{
        maxWidth: '860px',
        margin: '0 auto',
        padding: '32px 20px',
      }}>

        {/* Show results if audit done */}
        {(auditData || compareData) && !loading ? (
          <Results
            auditData={auditData}
            compareData={compareData}
            onReset={handleReset}
          />
        ) : loading ? (
          <Loader url={currentUrl} />
        ) : (
          <>
            {/* Hero */}
            <div style={{
              textAlign: 'center',
              marginBottom: '40px',
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                borderRadius: '20px',
                padding: '4px 14px',
                marginBottom: '16px',
              }}>
                <span style={{ fontSize: '13px', color: '#3b82f6', fontWeight: '600' }}>
                  🤖 AI-Powered Performance Auditing
                </span>
              </div>

              <h1 style={{
                fontSize: '38px',
                fontWeight: '800',
                color: '#0f172a',
                margin: '0 0 14px',
                lineHeight: '1.2',
              }}>
                Analyze. Understand.
                <span style={{ color: '#3b82f6' }}> Fix.</span>
              </h1>

              <p style={{
                fontSize: '16px',
                color: '#64748b',
                maxWidth: '520px',
                margin: '0 auto 32px',
                lineHeight: '1.7',
              }}>
                Get Core Web Vitals data for any website with plain English
                explanations and exact code fixes — powered by Claude AI.
              </p>

              {/* Stats row */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '32px',
                marginBottom: '40px',
                flexWrap: 'wrap',
              }}>
                {[
                  { value: '6', label: 'Core Web Vitals' },
                  { value: 'AI', label: 'Powered Insights' },
                  { value: 'PDF', label: 'Export Report' },
                ].map((stat, i) => (
                  <div key={i} style={{ textAlign: 'center' }}>
                    <div style={{
                      fontSize: '28px',
                      fontWeight: '800',
                      color: '#3b82f6',
                    }}>
                      {stat.value}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#94a3b8',
                      fontWeight: '600',
                    }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Audit form */}
            <AuditForm onAudit={handleAudit} loading={loading} />

            {/* Error */}
            {error && (
              <div style={{
                marginTop: '16px',
                padding: '14px 16px',
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
              }}>
                <span style={{ fontSize: '16px', flexShrink: 0 }}>❌</span>
                <p style={{
                  fontSize: '13px',
                  color: '#dc2626',
                  margin: 0,
                  lineHeight: '1.5',
                }}>
                  {error}
                </p>
              </div>
            )}

            {/* How it works */}
            <div style={{
              marginTop: '48px',
              marginBottom: '40px',
            }}>
              <h2 style={{
                fontSize: '20px',
                fontWeight: '700',
                color: '#1a1a1a',
                textAlign: 'center',
                marginBottom: '24px',
              }}>
                How it works
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '16px',
              }}>
                {[
                  { icon: '🌐', title: 'Enter URL', desc: 'Paste any website URL and choose mobile or desktop' },
                  { icon: '📊', title: 'Fetch Vitals', desc: 'We pull real Core Web Vitals from Google PageSpeed API' },
                  { icon: '🤖', title: 'AI Analysis', desc: 'Claude AI explains every issue in plain English' },
                  { icon: '🔧', title: 'Get Fixes', desc: 'Receive exact code-level fixes for each problem' },
                ].map((step, i) => (
                  <div key={i} style={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '20px 16px',
                    textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '28px', marginBottom: '10px' }}>
                      {step.icon}
                    </div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#1a1a1a',
                      marginBottom: '6px',
                    }}>
                      {step.title}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#888',
                      lineHeight: '1.6',
                    }}>
                      {step.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* History */}
            <div style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '24px',
            }}>
              <History onReAudit={(url) => handleAudit(url, 'mobile', false)} />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
// ```

// ---

// ## What This Page Does
// ```
// Main app shell — controls everything
// Features:
//   ✅ Sticky navbar with logo + Claude AI badge
//   ✅ Hero section with headline + stats
//   ✅ AuditForm — URL input
//   ✅ Loader — shows while auditing
//   ✅ Results — shows after audit
//   ✅ Error handling with red banner
//   ✅ How it works — 4 step cards
//   ✅ History — past audits
//   ✅ Click logo → resets back to home
// ```

// ---

// ## Flow Inside This Page
// ```
// User lands → sees Hero + AuditForm + History
// User submits URL → loading = true → shows Loader
// Audit completes → shows Results page
// User clicks reset → back to Hero