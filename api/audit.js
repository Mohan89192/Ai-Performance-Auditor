import { fetchAuditData } from './pagespeed.js'
import { analyzeWithAI } from './analyze.js'

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

    if (req.method === 'OPTIONS') {
        return res.status(200).end()
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' })
    }

    const { url, strategy = 'mobile' } = req.body

    if (!url) {
        return res.status(400).json({ error: 'URL is required' })
    }

    try {
        new URL(url)
    } catch {
        return res.status(400).json({
            error: 'Invalid URL — make sure it starts with https://'
        })
    }

    try {
        console.log(`Auditing ${url} on ${strategy}...`)
        const auditData = await fetchAuditData(url, strategy)
        console.log(`PageSpeed done — score: ${auditData.scores.performance}`)
        const aiAnalysis = await analyzeWithAI(auditData)
        console.log('AI analysis done')

        return res.json({
            success: true,
            data: { ...auditData, aiAnalysis }
        })

    } catch (error) {
        console.error('Audit error:', error.message)
        if (error.message.includes('Too Many Requests')) {
            return res.status(429).json({
                error: 'Rate limit hit. Please wait 60 seconds and try again.'
            })
        }
        return res.status(500).json({
            error: error.message || 'Something went wrong.'
        })
    }
}