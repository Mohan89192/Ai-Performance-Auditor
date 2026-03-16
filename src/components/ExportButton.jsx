import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { useState } from 'react'
import { formatDate, getScoreLabel } from '../lib/utils'

export default function ExportButton({ auditData }) {
  const [exporting, setExporting] = useState(false)

  const handleExport = async () => {
    setExporting(true)

    try {
      const { url, strategy, fetchTime, scores, metrics, aiAnalysis } = auditData

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pageWidth = 210
      const margin = 20
      const contentWidth = pageWidth - margin * 2
      let y = 20

      // ── Helper functions
      const addText = (text, x, fontSize, color, fontStyle = 'normal') => {
        pdf.setFontSize(fontSize)
        pdf.setTextColor(...color)
        pdf.setFont('helvetica', fontStyle)
        pdf.text(text, x, y)
      }

      const addLine = () => {
        y += 4
        pdf.setDrawColor(230, 230, 230)
        pdf.line(margin, y, pageWidth - margin, y)
        y += 6
      }

      const checkPageBreak = (needed = 20) => {
        if (y + needed > 270) {
          pdf.addPage()
          y = 20
        }
      }

      // ── Header
      pdf.setFillColor(59, 130, 246)
      pdf.rect(0, 0, pageWidth, 35, 'F')
      pdf.setFontSize(20)
      pdf.setTextColor(255, 255, 255)
      pdf.setFont('helvetica', 'bold')
      pdf.text('AI Web Performance Report', margin, 18)
      pdf.setFontSize(10)
      pdf.setFont('helvetica', 'normal')
      pdf.text(`Generated on ${formatDate(fetchTime)}`, margin, 27)
      y = 45

      // ── URL + Strategy
      addText('Website Audited', margin, 11, [100, 100, 100], 'normal')
      y += 6
      addText(url, margin, 13, [30, 30, 30], 'bold')
      y += 6
      addText(`Device: ${strategy.charAt(0).toUpperCase() + strategy.slice(1)}`, margin, 10, [120, 120, 120])
      y += 8
      addLine()

      // ── Scores section
      addText('Performance Scores', margin, 14, [30, 30, 30], 'bold')
      y += 8

      const scoreItems = [
        { label: 'Performance', value: scores.performance },
        { label: 'Accessibility', value: scores.accessibility },
        { label: 'Best Practices', value: scores.bestPractices },
        { label: 'SEO', value: scores.seo },
      ]

      scoreItems.forEach((item, i) => {
        const col = i % 2 === 0 ? margin : margin + contentWidth / 2
        if (i % 2 === 0 && i !== 0) y += 18

        const scoreColor = item.value >= 90
          ? [12, 206, 107]
          : item.value >= 50
            ? [255, 164, 0]
            : [255, 78, 66]

        pdf.setFillColor(...scoreColor)
        pdf.roundedRect(col, y - 5, contentWidth / 2 - 5, 16, 3, 3, 'F')
        pdf.setFontSize(11)
        pdf.setTextColor(255, 255, 255)
        pdf.setFont('helvetica', 'bold')
        pdf.text(`${item.label}: ${item.value}/100 — ${getScoreLabel(item.value)}`, col + 4, y + 5)
      })

      y += 22
      addLine()

      // ── Core Web Vitals
      checkPageBreak(60)
      addText('Core Web Vitals', margin, 14, [30, 30, 30], 'bold')
      y += 8

      Object.entries(metrics).forEach(([, metric]) => {
        checkPageBreak(16)
        pdf.setFontSize(11)
        pdf.setTextColor(30, 30, 30)
        pdf.setFont('helvetica', 'bold')
        pdf.text(`${metric.label}:`, margin, y)
        pdf.setFont('helvetica', 'normal')
        pdf.setTextColor(80, 80, 80)
        pdf.text(`${metric.value}`, margin + 70, y)
        y += 7
      })

      y += 4
      addLine()

      // ── AI Summary
      if (aiAnalysis) {
        checkPageBreak(40)
        addText('AI Analysis Summary', margin, 14, [30, 30, 30], 'bold')
        y += 8

        const summaryLines = pdf.splitTextToSize(aiAnalysis.summary, contentWidth)
        pdf.setFontSize(11)
        pdf.setTextColor(60, 60, 60)
        pdf.setFont('helvetica', 'normal')
        summaryLines.forEach(line => {
          checkPageBreak(8)
          pdf.text(line, margin, y)
          y += 6
        })

        y += 4
        addLine()

        // ── Priority Fix
        if (aiAnalysis.priorityFix) {
          checkPageBreak(30)
          addText('🎯 #1 Priority Fix', margin, 13, [194, 65, 12], 'bold')
          y += 7
          const fixLines = pdf.splitTextToSize(aiAnalysis.priorityFix, contentWidth)
          pdf.setFontSize(11)
          pdf.setTextColor(80, 40, 10)
          pdf.setFont('helvetica', 'normal')
          fixLines.forEach(line => {
            checkPageBreak(8)
            pdf.text(line, margin, y)
            y += 6
          })
          y += 4
          addLine()
        }

        // ── Quick Wins
        if (aiAnalysis.quickWins?.length > 0) {
          checkPageBreak(30)
          addText('⚡ Quick Wins', margin, 13, [22, 101, 52], 'bold')
          y += 7
          aiAnalysis.quickWins.forEach((win, i) => {
            checkPageBreak(12)
            const winLines = pdf.splitTextToSize(`${i + 1}. ${win}`, contentWidth - 5)
            pdf.setFontSize(11)
            pdf.setTextColor(22, 101, 52)
            pdf.setFont('helvetica', 'normal')
            winLines.forEach(line => {
              pdf.text(line, margin, y)
              y += 6
            })
          })
          y += 4
          addLine()
        }

        // ── Metric Insights
        if (aiAnalysis.insights?.length > 0) {
          checkPageBreak(30)
          addText('Metric Insights', margin, 14, [30, 30, 30], 'bold')
          y += 8

          aiAnalysis.insights.forEach(insight => {
            checkPageBreak(40)
            pdf.setFontSize(12)
            pdf.setTextColor(30, 30, 30)
            pdf.setFont('helvetica', 'bold')
            pdf.text(`${insight.metric} — ${insight.status}`, margin, y)
            y += 6

            const expLines = pdf.splitTextToSize(insight.explanation, contentWidth)
            pdf.setFontSize(10)
            pdf.setTextColor(70, 70, 70)
            pdf.setFont('helvetica', 'normal')
            expLines.forEach(line => {
              checkPageBreak(8)
              pdf.text(line, margin, y)
              y += 5
            })

            if (insight.fix) {
              y += 2
              pdf.setFontSize(10)
              pdf.setTextColor(30, 64, 175)
              pdf.setFont('helvetica', 'bold')
              pdf.text('Fix:', margin, y)
              y += 5
              const fixLines = pdf.splitTextToSize(insight.fix, contentWidth - 5)
              pdf.setFont('helvetica', 'normal')
              pdf.setTextColor(51, 65, 85)
              fixLines.forEach(line => {
                checkPageBreak(8)
                pdf.text(line, margin + 4, y)
                y += 5
              })
            }
            y += 6
          })
        }
      }

      // ── Footer
      const pageCount = pdf.internal.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        pdf.setPage(i)
        pdf.setFontSize(9)
        pdf.setTextColor(150, 150, 150)
        pdf.text(
          `AI Web Performance Auditor — Page ${i} of ${pageCount}`,
          pageWidth / 2,
          290,
          { align: 'center' }
        )
      }

      // ── Save
      const filename = `performance-report-${new URL(url).hostname}-${Date.now()}.pdf`
      pdf.save(filename)

    } catch (err) {
      console.error('Export failed:', err)
      alert('Export failed. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 20px',
        background: exporting ? '#94a3b8' : '#3b82f6',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: exporting ? 'not-allowed' : 'pointer',
        transition: 'background 0.2s',
      }}
    >
      {exporting ? '⏳ Exporting...' : '📄 Export PDF Report'}
    </button>
  )
}
// ```

// ---

// ## What This Component Does
// ```
// One click exports a full PDF report with:
//   ✅ Blue header with report title + date
//   ✅ Website URL + device strategy
//   ✅ Color coded score bars (green/orange/red)
//   ✅ All Core Web Vitals values
//   ✅ AI summary paragraph
//   ✅ #1 Priority fix
//   ✅ Quick wins list
//   ✅ Full metric insights with fixes
//   ✅ Page numbers in footer
//   ✅ Auto page breaks — never cuts content
//   ✅ File named with domain + timestamp