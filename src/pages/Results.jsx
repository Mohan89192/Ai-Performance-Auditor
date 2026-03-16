import ScoreCard from '../components/ScoreCard'
import MetricCard from '../components/MetricCard'
import AiInsights from '../components/AiInsights'
import ExportButton from '../components/ExportButton'
import { buildChartData, formatDate, getScoreColor } from '../lib/utils'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell
} from 'recharts'

export default function Results({ auditData, compareData, onReset }) {
  const isCompare = !!compareData
  const data = isCompare ? compareData.mobile : auditData
  const desktopData = isCompare ? compareData.desktop : null
  const aiAnalysis = isCompare ? compareData.aiAnalysis : auditData.aiAnalysis

  const chartData = buildChartData(data.scores)

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    }}>

      {/* Top bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '4px',
          }}>
            <button
              onClick={onReset}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                color: '#3b82f6',
                fontWeight: '600',
                padding: 0,
              }}
            >
              ← New Audit
            </button>
          </div>
          <p style={{
            fontSize: '13px',
            color: '#888',
            margin: 0,
          }}>
            {data.url} · {formatDate(data.fetchTime)}
          </p>
        </div>
        <ExportButton auditData={{ ...data, aiAnalysis }} />
      </div>

      {/* Score cards */}
      <div style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: '28px',
      }}>
        <h2 style={{
          fontSize: '16px',
          fontWeight: '700',
          color: '#1a1a1a',
          margin: '0 0 24px',
        }}>
          {isCompare ? '📱 Mobile Scores' : '🎯 Performance Scores'}
        </h2>
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          flexWrap: 'wrap',
          gap: '24px',
        }}>
          <ScoreCard
            score={data.scores.performance}
            label="Performance"
            size="large"
          />
          <ScoreCard
            score={data.scores.accessibility}
            label="Accessibility"
            size="small"
          />
          <ScoreCard
            score={data.scores.bestPractices}
            label="Best Practices"
            size="small"
          />
          <ScoreCard
            score={data.scores.seo}
            label="SEO"
            size="small"
          />
        </div>
      </div>

      {/* Compare — desktop scores */}
      {isCompare && desktopData && (
        <div style={{
          background: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '28px',
        }}>
          <h2 style={{
            fontSize: '16px',
            fontWeight: '700',
            color: '#1a1a1a',
            margin: '0 0 24px',
          }}>
            🖥️ Desktop Scores
          </h2>
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: '24px',
          }}>
            <ScoreCard
              score={desktopData.scores.performance}
              label="Performance"
              size="large"
            />
            <ScoreCard
              score={desktopData.scores.accessibility}
              label="Accessibility"
              size="small"
            />
            <ScoreCard
              score={desktopData.scores.bestPractices}
              label="Best Practices"
              size="small"
            />
            <ScoreCard
              score={desktopData.scores.seo}
              label="SEO"
              size="small"
            />
          </div>
        </div>
      )}

      {/* Charts */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
      }}>

        {/* Bar chart */}
        <div style={{
          background: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '24px',
        }}>
          <h3 style={{
            fontSize: '15px',
            fontWeight: '700',
            color: '#1a1a1a',
            margin: '0 0 20px',
          }}>
            Score Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#888' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 11, fill: '#888' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [`${value}/100`]}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '13px',
                }}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar chart */}
        <div style={{
          background: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '24px',
        }}>
          <h3 style={{
            fontSize: '15px',
            fontWeight: '700',
            color: '#1a1a1a',
            margin: '0 0 20px',
          }}>
            {isCompare ? 'Mobile vs Desktop' : 'Performance Radar'}
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={chartData}>
              <PolarGrid stroke="#f0f0f0" />
              <PolarAngleAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#888' }}
              />
              <PolarRadiusAxis
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: '#ccc' }}
              />
              <Radar
                name="Mobile"
                dataKey="score"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.2}
              />
              {isCompare && desktopData && (
                <Radar
                  name="Desktop"
                  dataKey="score"
                  data={buildChartData(desktopData.scores)}
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.2}
                />
              )}
              <Tooltip
                formatter={(value) => [`${value}/100`]}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '13px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Core Web Vitals */}
      <div style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: '24px',
      }}>
        <h3 style={{
          fontSize: '15px',
          fontWeight: '700',
          color: '#1a1a1a',
          margin: '0 0 16px',
        }}>
          Core Web Vitals
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px',
        }}>
          {Object.entries(data.metrics).map(([key, metric]) => (
            <MetricCard key={key} metricKey={key} metric={metric} />
          ))}
        </div>
      </div>

      {/* Opportunities */}
      {data.opportunities?.length > 0 && (
        <div style={{
          background: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '24px',
        }}>
          <h3 style={{
            fontSize: '15px',
            fontWeight: '700',
            color: '#1a1a1a',
            margin: '0 0 16px',
          }}>
            🚀 Opportunities
          </h3>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}>
            {data.opportunities.map((opp, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px 14px',
                background: '#fffbeb',
                border: '1px solid #fef08a',
                borderRadius: '10px',
              }}>
                <span style={{
                  fontSize: '18px',
                  flexShrink: 0,
                }}>
                  💡
                </span>
                <div>
                  <p style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#1a1a1a',
                    margin: '0 0 2px',
                  }}>
                    {opp.title}
                  </p>
                  {opp.displayValue && (
                    <p style={{
                      fontSize: '12px',
                      color: '#888',
                      margin: 0,
                    }}>
                      Potential saving: {opp.displayValue}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Insights */}
      <div style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: '24px',
      }}>
        <AiInsights aiAnalysis={aiAnalysis} />
      </div>

    </div>
  )
}
// ```

// ---

// ## What This Page Does
// ```
// Full results page after audit completes
// Shows:
//   ✅ Back button + URL + date + Export PDF
//   ✅ Performance score circles (large + small)
//   ✅ Compare mode — mobile AND desktop scores
//   ✅ Bar chart — score breakdown
//   ✅ Radar chart — performance overview
//   ✅ All 6 Core Web Vitals metric cards
//   ✅ Top 5 opportunities with savings
//   ✅ Full AI insights section