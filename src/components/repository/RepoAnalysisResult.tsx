import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import MarkdownRenderer from '@/components/common/MarkdownRenderer'
import { RepositoryAnalysisResponse } from '@/types/analysis'

interface RepoAnalysisResultProps {
  result: RepositoryAnalysisResponse
}

export default function RepoAnalysisResult({ result }: RepoAnalysisResultProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Analysis Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <MarkdownRenderer content={result.analysis} />
        </CardContent>
      </Card>

      {result.code_quality && (
        <Card>
          <CardHeader>
            <CardTitle>Code Quality</CardTitle>
            <CardDescription>Score: {result.code_quality.score}/100</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2">
              {result.code_quality.issues.map((issue, index) => (
                <li key={index}>{issue}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {result.security && (
        <Card>
          <CardHeader>
            <CardTitle>Security Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.security.vulnerabilities.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Vulnerabilities:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {result.security.vulnerabilities.map((vuln, index) => (
                    <li key={index} className="text-destructive">{vuln}</li>
                  ))}
                </ul>
              </div>
            )}
            {result.security.recommendations.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Recommendations:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {result.security.recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {result.architecture && (
        <Card>
          <CardHeader>
            <CardTitle>Architecture Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <MarkdownRenderer content={result.architecture.overview} />
            {result.architecture.recommendations.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Recommendations:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {result.architecture.recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {result.statistics && (
        <Card>
          <CardHeader>
            <CardTitle>Repository Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Files</p>
                <p className="text-2xl font-bold">{result.statistics.total_files}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Lines</p>
                <p className="text-2xl font-bold">{result.statistics.total_lines}</p>
              </div>
            </div>
            {Object.keys(result.statistics.languages).length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-semibold mb-2">Languages:</p>
                <div className="space-y-1">
                  {Object.entries(result.statistics.languages).map(([lang, count]) => (
                    <div key={lang} className="flex justify-between">
                      <span>{lang}</span>
                      <span className="font-medium">{count} files</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

