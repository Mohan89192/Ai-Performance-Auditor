// ── Score color helper
export function getScoreColor(score) {
    if (score >= 90) return '#0CCE6B'  // green - good
    if (score >= 50) return '#FFA400'  // orange - needs improvement
    return '#FF4E42'                    // red - poor
}

// ── Score label helper
export function getScoreLabel(score) {
    if (score >= 90) return 'Good'
    if (score >= 50) return 'Needs Improvement'
    return 'Poor'
}

// ── Score background color (light version for cards)
export function getScoreBg(score) {
    if (score >= 90) return '#f0fdf4'
    if (score >= 50) return '#fffbeb'
    return '#fef2f2'
}

// ── Metric score to status
export function getMetricStatus(score) {
    if (score === null || score === undefined) return 'Unknown'
    if (score >= 0.9) return 'Good'
    if (score >= 0.5) return 'Needs Improvement'
    return 'Poor'
}

// ── Metric status color
export function getMetricColor(score) {
    if (score === null || score === undefined) return '#888'
    if (score >= 0.9) return '#0CCE6B'
    if (score >= 0.5) return '#FFA400'
    return '#FF4E42'
}

// ── Format date
export function formatDate(dateString) {
    const date = new Date(dateString)
    return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })
}

// ── Truncate long URLs for display
export function truncateUrl(url, maxLength = 40) {
    if (url.length <= maxLength) return url
    return url.substring(0, maxLength) + '...'
}

// ── Save audit to localStorage history
export function saveToHistory(auditResult) {
    const history = getHistory()
    const newEntry = {
        id: Date.now(),
        url: auditResult.url,
        strategy: auditResult.strategy,
        score: auditResult.scores.performance,
        fetchTime: auditResult.fetchTime,
        scores: auditResult.scores,
    }
    const updated = [newEntry, ...history].slice(0, 10)
    localStorage.setItem('audit_history', JSON.stringify(updated))
}

// ── Get audit history from localStorage
export function getHistory() {
    try {
        return JSON.parse(localStorage.getItem('audit_history')) || []
    } catch {
        return []
    }
}

// ── Clear audit history
export function clearHistory() {
    localStorage.removeItem('audit_history')
}

// ── Validate URL
export function isValidUrl(url) {
    try {
        new URL(url)
        return true
    } catch {
        return false
    }
}

// ── Recharts data formatter
export function buildChartData(scores) {
    return [
        { name: 'Performance', score: scores.performance, fill: getScoreColor(scores.performance) },
        { name: 'Accessibility', score: scores.accessibility, fill: getScoreColor(scores.accessibility) },
        { name: 'Best Practices', score: scores.bestPractices, fill: getScoreColor(scores.bestPractices) },
        { name: 'SEO', score: scores.seo, fill: getScoreColor(scores.seo) },
    ]
}