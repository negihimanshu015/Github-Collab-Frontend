import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import MarkdownRenderer from '@/components/common/MarkdownRenderer'

interface AnalysisResultProps {
  result: string
  type?: 'code_review' | 'documentation' | 'bug_detection' | 'repository_analysis'
}

export default function AnalysisResult({ result }: AnalysisResultProps) {
  // Check if result contains code blocks
  const hasCodeBlocks = result.includes('```')

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis Result</CardTitle>
      </CardHeader>
      <CardContent>
        {hasCodeBlocks ? (
          <div className="space-y-4">
            <MarkdownRenderer content={result} />
          </div>
        ) : (
          <MarkdownRenderer content={result} />
        )}
      </CardContent>
    </Card>
  )
}

