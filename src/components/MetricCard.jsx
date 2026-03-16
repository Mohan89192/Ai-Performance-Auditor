import { getMetricColor, getMetricStatus } from '../lib/utils'

export default function MetricCard({ metricKey, metric }) {
  const color = getMetricColor(metric.score)
  const status = getMetricStatus(metric.score)

  const statusBg = {
    'Good': '#f0fdf4',
    'Needs Improvement': '#fffbeb',
    'Poor': '#fef2f2',
    'Unknown': '#f8fafc',
  }

  const descriptions = {
    lcp: 'Time for the largest element to load. Should be under 2.5s.',
    fid: 'Total time the main thread is blocked. Should be under 200ms.',
    cls: 'How much the page layout shifts. Should be under 0.1.',
    fcp: 'Time for first content to appear. Should be under 1.8s.',
    ttfb: 'Time for server to respond. Should be under 800ms.',
    speedIndex: 'How quickly content is visually displayed. Should be under 3.4s.',
  }

  return (
    <div style={{
      background: '#fff',
      border: `1.5px solid ${color}22`,
      borderLeft: `4px solid ${color}`,
      borderRadius: '10px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      transition: 'transform 0.15s',
      cursor: 'default',
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      {/* Top row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span style={{
          fontSize: '13px',
          fontWeight: '600',
          color: '#1a1a1a',
        }}>
          {metric.label}
        </span>
        <span style={{
          fontSize: '11px',
          fontWeight: '600',
          padding: '2px 8px',
          borderRadius: '20px',
          background: statusBg[status],
          color: color,
        }}>
          {status}
        </span>
      </div>

      {/* Value */}
      <div style={{
        fontSize: '26px',
        fontWeight: '700',
        color: color,
        lineHeight: 1,
      }}>
        {metric.value}
      </div>

      {/* Progress bar */}
      <div style={{
        height: '4px',
        background: '#f0f0f0',
        borderRadius: '4px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${Math.round((metric.score ?? 0) * 100)}%`,
          background: color,
          borderRadius: '4px',
          transition: 'width 0.8s ease',
        }} />
      </div>

      {/* Description */}
      <p style={{
        fontSize: '12px',
        color: '#888',
        margin: 0,
        lineHeight: '1.5',
      }}>
        {descriptions[metricKey] || metric.description}
      </p>
    </div>
  )
}
// ```

// ---

// ## What This Component Does
// ```
// Renders one Core Web Vitals metric card
// Shows:
//   ✅ Metric name + status badge (Good/Needs Improvement/Poor)
//   ✅ Big metric value (e.g. 2.4s, 0.08, 1.2s)
//   ✅ Color coded left border — green/orange/red
//   ✅ Progress bar showing score visually
//   ✅ Plain English description of what the metric means
//   ✅ Subtle hover animation