export default function AiInsights({ aiAnalysis }) {
  if (!aiAnalysis) return null

  const {
    summary, overallRating, scoreAnalysis,
    insights, quickWins, priorityFix,
    deviceInsight, competitorComparison,
    estimatedUserImpact, longTermRecommendations
  } = aiAnalysis

  const ratingColor = {
    'Excellent': '#0CCE6B',
    'Good': '#0CCE6B',
    'Needs Improvement': '#FFA400',
    'Poor': '#FF4E42',
    'Unknown': '#888',
  }

  const statusColor = {
    'Good': '#0CCE6B',
    'Needs Improvement': '#FFA400',
    'Poor': '#FF4E42',
  }

  const statusBg = {
    'Good': '#f0fdf4',
    'Needs Improvement': '#fffbeb',
    'Poor': '#fef2f2',
  }

  const Section = ({ title, icon, children }) => (
    <div style={{
      background: '#fff',
      border: '1px solid #e2e8f0',
      borderRadius: '12px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}>
      <h3 style={{
        fontSize: '15px',
        fontWeight: '700',
        color: '#1a1a1a',
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <span>{icon}</span>{title}
      </h3>
      {children}
    </div>
  )

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    }}>

      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '8px',
            background: '#eff6ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
          }}>
            🤖
          </div>
          <div>
            <h2 style={{
              fontSize: '17px',
              fontWeight: '700',
              color: '#1a1a1a',
              margin: 0,
            }}>
              AI Performance Analysis
            </h2>
            <p style={{
              fontSize: '12px',
              color: '#888',
              margin: 0,
            }}>
              Powered by Groq AI — Llama 3.3
            </p>
          </div>
        </div>
        <span style={{
          fontSize: '13px',
          fontWeight: '700',
          padding: '5px 14px',
          borderRadius: '20px',
          background: `${ratingColor[overallRating]}18`,
          color: ratingColor[overallRating],
          border: `1px solid ${ratingColor[overallRating]}44`,
        }}>
          {overallRating}
        </span>
      </div>

      {/* Summary */}
      <Section title="Overall Summary" icon="📋">
        <p style={{
          fontSize: '14px',
          color: '#334155',
          margin: 0,
          lineHeight: '1.8',
        }}>
          {summary}
        </p>
      </Section>

      {/* Score Analysis */}
      {scoreAnalysis && (
        <Section title="Score Analysis" icon="📊">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '12px',
          }}>
            {Object.entries(scoreAnalysis).map(([key, text]) => (
              <div key={key} style={{
                background: '#f8fafc',
                borderRadius: '8px',
                padding: '12px',
                borderLeft: '3px solid #3b82f6',
              }}>
                <p style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#1e40af',
                  margin: '0 0 4px',
                  textTransform: 'capitalize',
                }}>
                  {key === 'bestPractices' ? 'Best Practices' : key}
                </p>
                <p style={{
                  fontSize: '13px',
                  color: '#475569',
                  margin: 0,
                  lineHeight: '1.6',
                }}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Priority Fix */}
      {priorityFix && (
        <div style={{
          background: '#fff7ed',
          border: '1.5px solid #fed7aa',
          borderRadius: '12px',
          padding: '18px',
          display: 'flex',
          gap: '12px',
        }}>
          <span style={{ fontSize: '22px', flexShrink: 0 }}>🎯</span>
          <div>
            <p style={{
              fontSize: '13px',
              fontWeight: '700',
              color: '#c2410c',
              margin: '0 0 6px',
            }}>
              #1 Priority Fix
            </p>
            <p style={{
              fontSize: '13px',
              color: '#7c2d12',
              margin: 0,
              lineHeight: '1.7',
            }}>
              {priorityFix}
            </p>
          </div>
        </div>
      )}

      {/* Metric Insights */}
      {insights && insights.length > 0 && (
        <Section title="Detailed Metric Insights" icon="🔍">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}>
            {insights.map((insight, i) => (
              <div key={i} style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}>
                {/* Metric header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    color: '#1a1a1a',
                  }}>
                    {insight.metric}
                  </span>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    padding: '2px 8px',
                    borderRadius: '20px',
                    background: statusBg[insight.status] || '#f8fafc',
                    color: statusColor[insight.status] || '#888',
                  }}>
                    {insight.status}
                  </span>
                </div>

                {/* Explanation */}
                <p style={{
                  fontSize: '13px',
                  color: '#475569',
                  margin: 0,
                  lineHeight: '1.7',
                }}>
                  {insight.explanation}
                </p>

                {/* Impact */}
                {insight.impact && (
                  <div style={{
                    background: '#fef2f2',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    borderLeft: '3px solid #ef4444',
                  }}>
                    <p style={{
                      fontSize: '12px',
                      fontWeight: '700',
                      color: '#dc2626',
                      margin: '0 0 3px',
                    }}>
                      Business Impact
                    </p>
                    <p style={{
                      fontSize: '12px',
                      color: '#7f1d1d',
                      margin: 0,
                      lineHeight: '1.6',
                    }}>
                      {insight.impact}
                    </p>
                  </div>
                )}

                {/* Fix */}
                {insight.fix && (
                  <div style={{
                    background: '#eff6ff',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    borderLeft: '3px solid #3b82f6',
                  }}>
                    <p style={{
                      fontSize: '12px',
                      fontWeight: '700',
                      color: '#1e40af',
                      margin: '0 0 3px',
                    }}>
                      How to fix
                    </p>
                    <p style={{
                      fontSize: '13px',
                      color: '#1e3a8a',
                      margin: 0,
                      lineHeight: '1.7',
                      whiteSpace: 'pre-wrap',
                      fontFamily: insight.fix.includes('=') || insight.fix.includes('<') ? 'monospace' : 'inherit',
                    }}>
                      {insight.fix}
                    </p>
                  </div>
                )}

                {/* Estimated improvement */}
                {insight.estimatedImprovement && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}>
                    <span style={{ fontSize: '14px' }}>📈</span>
                    <p style={{
                      fontSize: '12px',
                      color: '#16a34a',
                      fontWeight: '600',
                      margin: 0,
                    }}>
                      {insight.estimatedImprovement}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Quick Wins */}
      {quickWins && quickWins.length > 0 && (
        <Section title="Quick Wins" icon="⚡">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}>
            {quickWins.map((win, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '10px 12px',
                background: '#f0fdf4',
                borderRadius: '8px',
                border: '1px solid #bbf7d0',
              }}>
                <span style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#16a34a',
                  flexShrink: 0,
                  marginTop: '1px',
                  width: '18px',
                  height: '18px',
                  background: '#dcfce7',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {i + 1}
                </span>
                <p style={{
                  fontSize: '13px',
                  color: '#166534',
                  margin: 0,
                  lineHeight: '1.6',
                }}>
                  {win}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Device Insight */}
      {deviceInsight && (
        <Section title="Device Insight" icon="📱">
          <p style={{
            fontSize: '13px',
            color: '#475569',
            margin: 0,
            lineHeight: '1.7',
          }}>
            {deviceInsight}
          </p>
        </Section>
      )}

      {/* User Impact */}
      {estimatedUserImpact && (
        <Section title="Estimated User Impact" icon="👥">
          <p style={{
            fontSize: '13px',
            color: '#475569',
            margin: 0,
            lineHeight: '1.7',
          }}>
            {estimatedUserImpact}
          </p>
        </Section>
      )}

      {/* Competitor Comparison */}
      {competitorComparison && (
        <Section title="Industry Comparison" icon="🏆">
          <p style={{
            fontSize: '13px',
            color: '#475569',
            margin: 0,
            lineHeight: '1.7',
          }}>
            {competitorComparison}
          </p>
        </Section>
      )}

      {/* Long Term Recommendations */}
      {longTermRecommendations && longTermRecommendations.length > 0 && (
        <Section title="Long Term Recommendations" icon="🗺️">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}>
            {longTermRecommendations.map((rec, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '10px 12px',
                background: '#f8fafc',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}>
                <span style={{
                  fontSize: '14px',
                  flexShrink: 0,
                }}>
                  →
                </span>
                <p style={{
                  fontSize: '13px',
                  color: '#334155',
                  margin: 0,
                  lineHeight: '1.6',
                }}>
                  {rec}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

    </div>
  )
}