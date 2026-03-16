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

    const { url } = req.body

    if (!url) {
        return res.status(400).json({ error: 'URL is required' })
    }

    try {
        console.log(`Comparing mobile vs desktop for ${url}...`)

        const [mobileData, desktopData] = await Promise.all([
            fetchAuditData(url, 'mobile'),
            fetchAuditData(url, 'desktop'),
        ])

        const aiAnalysis = await analyzeWithAI(mobileData)

        return res.json({
            success: true,
            data: { mobile: mobileData, desktop: desktopData, aiAnalysis }
        })

    } catch (error) {
        console.error('Compare error:', error.message)
        return res.status(500).json({
            error: error.message || 'Something went wrong.'
        })
    }
}