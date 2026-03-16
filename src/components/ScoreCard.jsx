import { getScoreColor, getScoreLabel, getScoreBg } from '../lib/utils'

export default function ScoreCard({ score, label, size = 'large' }) {
  const color = getScoreColor(score)
  const bg = getScoreBg(score)
  const statusLabel = getScoreLabel(score)

  const isLarge = size === 'large'
  const radius = isLarge ? 54 : 36
  const stroke = isLarge ? 8 : 6
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const svgSize = isLarge ? 130 : 90

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
    }}>

      {/* Circle */}
      <div style={{ position: 'relative', width: svgSize, height: svgSize }}>
        <svg
          width={svgSize}
          height={svgSize}
          viewBox={`0 0 ${svgSize} ${svgSize}`}
          style={{ transform: 'rotate(-90deg)' }}
        >
          {/* Background circle */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={stroke}
          />
          {/* Progress circle */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.8s ease' }}
          />
        </svg>

        {/* Score number in center */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}>
          <div style={{
            fontSize: isLarge ? '28px' : '18px',
            fontWeight: '700',
            color: color,
            lineHeight: 1,
          }}>
            {score}
          </div>
        </div>
      </div>

      {/* Label */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: isLarge ? '15px' : '13px',
          fontWeight: '600',
          color: '#1a1a1a',
          marginBottom: '4px',
        }}>
          {label}
        </div>
        <div style={{
          display: 'inline-block',
          fontSize: '11px',
          fontWeight: '600',
          padding: '2px 8px',
          borderRadius: '20px',
          background: bg,
          color: color,
        }}>
          {statusLabel}
        </div>
      </div>
    </div>
  )
}
// ```

// ---

// ## What This Component Does
// ```
// Renders a circular progress score — exactly like Google Lighthouse
// Shows:
//   ✅ Animated circle that fills based on score
//   ✅ Score number in the center
//   ✅ Color coded — green / orange / red
//   ✅ Label below (Performance, SEO etc)
//   ✅ Status badge (Good / Needs Improvement / Poor)
//   ✅ Two sizes — large (main score) + small (other scores)