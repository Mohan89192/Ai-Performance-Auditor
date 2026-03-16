import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

import { fetchAuditData } from './api/pagespeed.js'
import { analyzeWithAI } from './api/analyze.js'

const app = express()
app.use(cors())
app.use(express.json())

const PORT = 3001

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.post('/api/audit', async (req, res) => {
    const { url, strategy = 'mobile' } = req.body
    if (!url) return res.status(400).json({ error: 'URL is required' })
    try {
        const auditData = await fetchAuditData(url, strategy)
        const aiAnalysis = await analyzeWithAI(auditData)
        return res.json({ success: true, data: { ...auditData, aiAnalysis } })
    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
})

app.post('/api/compare', async (req, res) => {
    const { url } = req.body
    if (!url) return res.status(400).json({ error: 'URL is required' })
    try {
        const [mobileData, desktopData] = await Promise.all([
            fetchAuditData(url, 'mobile'),
            fetchAuditData(url, 'desktop'),
        ])
        const aiAnalysis = await analyzeWithAI(mobileData)
        return res.json({ success: true, data: { mobile: mobileData, desktop: desktopData, aiAnalysis } })
    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
})

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))