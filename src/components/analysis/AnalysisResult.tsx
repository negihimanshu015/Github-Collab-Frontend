import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import MarkdownRenderer from '@/components/common/MarkdownRenderer'

interface AnalysisResultProps {
  result: string
  type?: 'code_review' | 'documentation' | 'bug_detection' | 'repository_analysis'
}

export default function AnalysisResult({ result }: AnalysisResultProps) {
  // Clean up the result if it's wrapped in markdown code blocks
  const cleanResult = result
    .replace(/^```markdown\s*/, '')
    .replace(/^```\s*/, '')
    .replace(/\s*```$/, '')

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis Result</CardTitle>
      </CardHeader>
      <CardContent>
        <MarkdownRenderer content={cleanResult} />
      </CardContent>
    </Card>
  )
}

