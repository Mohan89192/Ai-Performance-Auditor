export async function fetchAuditData(url, strategy = 'mobile') {
    const apiKey = process.env.PAGESPEED_API_KEY

    // ── Request ALL categories explicitly
    const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=${strategy}&category=PERFORMANCE&category=ACCESSIBILITY&category=BEST_PRACTICES&category=SEO&key=${apiKey}`

    let lastError

    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            console.log(`Attempt ${attempt}...`)
            const response = await fetch(apiUrl)

            if (response.status === 429) {
                console.log(`Rate limited — waiting ${attempt * 10}s...`)
                await new Promise(r => setTimeout(r, attempt * 10000))
                continue
            }

            if (!response.ok) {
                throw new Error(`PageSpeed API error: ${response.statusText}`)
            }

            const data = await response.json()

            const categories = data?.lighthouseResult?.categories || {}

            // ── Debug log
            console.log('Categories from API:', Object.keys(categories))
            Object.entries(categories).forEach(([key, val]) => {
                console.log(`  ${key} → ${val?.score}`)
            })

            // ── Safe score getter
            const getScore = (key) => {
                const val = categories?.[key]?.score
                return val !== undefined && val !== null ? Math.round(val * 100) : 0
            }

            // ── Safe audit getter
            const getAudit = (key) => {
                const audit = data?.lighthouseResult?.audits?.[key]
                return {
                    label: audit?.title || key,
                    value: audit?.displayValue || 'N/A',
                    score: audit?.score ?? null,
                    description: audit?.description || '',
                }
            }

            const audits = data?.lighthouseResult?.audits || {}

            const scores = {
                performance: getScore('performance'),
                accessibility: getScore('accessibility'),
                bestPractices: getScore('best-practices'),
                seo: getScore('seo'),
            }

            console.log('Final scores:', scores)

            const opportunities = Object.values(audits)
                .filter(a => a?.details?.type === 'opportunity' && a?.score !== null && a?.score < 0.9)
                .map(a => ({
                    id: a.id,
                    title: a.title || '',
                    description: a.description || '',
                    score: a.score,
                    displayValue: a.displayValue || '',
                }))
                .slice(0, 5)

            const diagnostics = Object.values(audits)
                .filter(a => a?.details?.type === 'table' && a?.score !== null && a?.score < 0.9)
                .map(a => ({
                    id: a.id,
                    title: a.title || '',
                    description: a.description || '',
                    score: a.score,
                }))
                .slice(0, 5)

            return {
                url,
                strategy,
                fetchTime: data?.analysisUTCTimestamp || new Date().toISOString(),
                scores,
                metrics: {
                    lcp: getAudit('largest-contentful-paint'),
                    fid: getAudit('total-blocking-time'),
                    cls: getAudit('cumulative-layout-shift'),
                    fcp: getAudit('first-contentful-paint'),
                    ttfb: getAudit('server-response-time'),
                    speedIndex: getAudit('speed-index'),
                },
                opportunities,
                diagnostics,
            }

        } catch (err) {
            lastError = err
            console.error(`Attempt ${attempt} failed:`, err.message)
        }
    }

    throw lastError
}