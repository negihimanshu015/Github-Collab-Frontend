import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import {
  codeReview,
  generateDocumentation,
  detectBugs,
} from '@/api/analysis'
import {
  CodeReviewRequest,
  DocumentationRequest,
  BugDetectionRequest,
} from '@/types/analysis'
import CodeReviewForm from '@/components/analysis/CodeReviewForm'
import DocumentationForm from '@/components/analysis/DocumentationForm'
import BugDetectionForm from '@/components/analysis/BugDetectionForm'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { Code, FileText, Bug } from 'lucide-react'

export default function AnalysisPage() {
  const [activeTab, setActiveTab] = useState('code-review')
  const [codeReviewResult, setCodeReviewResult] = useState<string>('')
  const [documentationResult, setDocumentationResult] = useState<string>('')
  const [bugDetectionResult, setBugDetectionResult] = useState<string>('')

  const codeReviewMutation = useMutation({
    mutationFn: (data: CodeReviewRequest) => codeReview(data),
    onSuccess: (response) => {
      setCodeReviewResult(JSON.stringify(response.data, null, 2))
    },
  })

  const documentationMutation = useMutation({
    mutationFn: (data: DocumentationRequest) => generateDocumentation(data),
    onSuccess: (response) => {
      setDocumentationResult(response.data.documentation)
    },
  })

  const bugDetectionMutation = useMutation({
    mutationFn: (data: BugDetectionRequest) => detectBugs(data),
    onSuccess: (response) => {
      setBugDetectionResult(JSON.stringify(response.data, null, 2))
    },
  })

  const handleCodeReview = async (data: CodeReviewRequest) => {
    codeReviewMutation.mutate(data)
  }

  const handleDocumentation = async (data: DocumentationRequest) => {
    documentationMutation.mutate(data)
  }

  const handleBugDetection = async (data: BugDetectionRequest) => {
    bugDetectionMutation.mutate(data)
  }

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Code Analysis</h1>
        <p className="text-muted-foreground mt-2">
          Analyze your code with AI-powered tools for reviews, documentation, and bug detection
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="code-review">
            <Code className="mr-2 h-4 w-4" />
            Code Review
          </TabsTrigger>
          <TabsTrigger value="documentation">
            <FileText className="mr-2 h-4 w-4" />
            Documentation
          </TabsTrigger>
          <TabsTrigger value="bug-detection">
            <Bug className="mr-2 h-4 w-4" />
            Bug Detection
          </TabsTrigger>
        </TabsList>

        <TabsContent value="code-review" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Code Review</CardTitle>
              <CardDescription>
                Get AI-powered code reviews with suggestions and improvements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CodeReviewForm
                onSubmit={handleCodeReview}
                isLoading={codeReviewMutation.isPending}
                error={codeReviewMutation.error as Error | null}
                result={codeReviewResult}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documentation" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Documentation Generation</CardTitle>
              <CardDescription>
                Generate comprehensive documentation for your code
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DocumentationForm
                onSubmit={handleDocumentation}
                isLoading={documentationMutation.isPending}
                error={documentationMutation.error as Error | null}
                result={documentationResult}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bug-detection" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Bug Detection</CardTitle>
              <CardDescription>
                Detect potential bugs and security issues in your code
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BugDetectionForm
                onSubmit={handleBugDetection}
                isLoading={bugDetectionMutation.isPending}
                error={bugDetectionMutation.error as Error | null}
                result={bugDetectionResult}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

