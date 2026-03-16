import Groq from 'groq-sdk'

export async function analyzeWithAI(auditData) {
    const apiKey = process.env.GROQ_API_KEY
    console.log('Groq key loaded:', !!apiKey)

    const client = new Groq({ apiKey })

    const { url, strategy, scores, metrics, opportunities, diagnostics } = auditData

    const prompt = `
You are a world-class web performance expert with 15+ years of experience optimizing websites for Google Core Web Vitals. Analyze this website performance data and provide extremely detailed, actionable insights.

Website: ${url}
Device: ${strategy.toUpperCase()}

PERFORMANCE SCORES:
- Performance: ${scores.performance}/100
- Accessibility: ${scores.accessibility}/100
- Best Practices: ${scores.bestPractices}/100
- SEO: ${scores.seo}/100

CORE WEB VITALS:
- LCP (Largest Contentful Paint): ${metrics.lcp.value} — ${metrics.lcp.score >= 0.9 ? 'Good' : metrics.lcp.score >= 0.5 ? 'Needs Improvement' : 'Poor'}
- TBT (Total Blocking Time): ${metrics.fid.value} — ${metrics.fid.score >= 0.9 ? 'Good' : metrics.fid.score >= 0.5 ? 'Needs Improvement' : 'Poor'}
- CLS (Cumulative Layout Shift): ${metrics.cls.value} — ${metrics.cls.score >= 0.9 ? 'Good' : metrics.cls.score >= 0.5 ? 'Needs Improvement' : 'Poor'}
- FCP (First Contentful Paint): ${metrics.fcp.value} — ${metrics.fcp.score >= 0.9 ? 'Good' : metrics.fcp.score >= 0.5 ? 'Needs Improvement' : 'Poor'}
- TTFB (Time to First Byte): ${metrics.ttfb.value} — ${metrics.ttfb.score >= 0.9 ? 'Good' : metrics.ttfb.score >= 0.5 ? 'Needs Improvement' : 'Poor'}
- Speed Index: ${metrics.speedIndex.value} — ${metrics.speedIndex.score >= 0.9 ? 'Good' : metrics.speedIndex.score >= 0.5 ? 'Needs Improvement' : 'Poor'}

TOP OPPORTUNITIES:
${opportunities.map((o, i) => `${i + 1}. ${o.title}: ${o.displayValue || ''}`).join('\n')}

DIAGNOSTICS:
${diagnostics.map((d, i) => `${i + 1}. ${d.title}`).join('\n')}

Respond in this EXACT JSON format only — no extra text, no markdown, no backticks:
{
  "summary": "4-5 sentence detailed overall summary covering performance, user experience impact, and business impact in plain English",
  "overallRating": "Poor | Needs Improvement | Good | Excellent",
  "scoreAnalysis": {
    "performance": "2-3 sentence analysis of the performance score and what it means",
    "accessibility": "2-3 sentence analysis of accessibility score and its impact on users",
    "bestPractices": "2-3 sentence analysis of best practices score",
    "seo": "2-3 sentence analysis of SEO score and its impact on search rankings"
  },
  "insights": [
    {
      "metric": "metric name",
      "status": "Poor | Needs Improvement | Good",
      "explanation": "3-4 sentence plain English explanation of what this metric means, why it matters, and how it affects real users",
      "impact": "Business or user impact if this is not fixed",
      "fix": "Detailed step by step fix with actual code examples where applicable",
      "estimatedImprovement": "Expected improvement after fixing e.g. LCP could improve by 1-2 seconds"
    }
  ],
  "quickWins": [
    "detailed one-two line actionable tip that can be implemented quickly"
  ],
  "priorityFix": "Detailed explanation of the single most important fix with exact steps and expected outcome",
  "deviceInsight": "Specific insight about ${strategy} performance and what it means for users on this device type",
  "competitorComparison": "How this site's performance compares to industry standards and top competitors in general",
  "estimatedUserImpact": "How current performance affects bounce rate, conversions, and user retention with specific statistics",
  "longTermRecommendations": [
    "Strategic long term recommendation for sustained performance improvement"
  ]
}
`

    try {
        const response = await client.chat.completions.create({
            model: 'llama-3.3-70b-versatile',
            max_tokens: 3000,
            temperature: 0.3,
            messages: [
                {
                    role: 'system',
                    content: 'You are a web performance expert. Always respond with valid JSON only. No markdown, no backticks, no extra text. Be very detailed and specific in your analysis.',
                },
                {
                    role: 'user',
                    content: prompt,
                }
            ],
        })

        const rawText = response.choices[0].message.content
        console.log('Groq response received')

        const cleaned = rawText
            .replace(/```json/g, '')
            .replace(/```/g, '')
            .trim()

        try {
            return JSON.parse(cleaned)
        } catch (parseError) {
            console.error('JSON parse failed:', parseError.message)
            return {
                summary: rawText,
                overallRating: 'Unknown',
                insights: [],
                quickWins: [],
                priorityFix: '',
            }
        }

    } catch (error) {
        console.error('Groq error:', error.message)
        throw new Error(`AI analysis failed: ${error.message}`)
    }
}