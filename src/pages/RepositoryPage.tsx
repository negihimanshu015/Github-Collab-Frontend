import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { analyzeRepository } from '@/api/analysis'
import { RepositoryAnalysisRequest, RepositoryAnalysisResponse } from '@/types/analysis'
import RepoAnalysisForm from '@/components/repository/RepoAnalysisForm'
import RepoAnalysisResult from '@/components/repository/RepoAnalysisResult'
import RepoBrowser from '@/components/repository/RepoBrowser'
import RepoList from '@/components/repository/RepoList'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { GitHubRepo } from '@/api/repository'
import { FolderGit2, Search, FileText } from 'lucide-react'
import { normalizeGithubUrl } from '@/utils/helpers'

export default function RepositoryPage() {
  const [activeTab, setActiveTab] = useState('analyze')
  const [analysisResult, setAnalysisResult] = useState<RepositoryAnalysisResponse | null>(null)
  const [selectedRepoUrl, setSelectedRepoUrl] = useState<string>('')

  const analysisMutation = useMutation({
    mutationFn: (data: RepositoryAnalysisRequest) => analyzeRepository(data),
    onSuccess: (response) => {
      setAnalysisResult(response.data)
    }
  })

  const handleAnalyze = async (data: RepositoryAnalysisRequest) => {
    const cleanUrl = normalizeGithubUrl(data.repo_url)

    if (!cleanUrl.includes("github.com")) {
      console.error("Invalid GitHub URL:", cleanUrl)
      return
    }

    // Debug tracing to ensure we call the analyze endpoint with the expected URL
    // (helps diagnose accidental browse requests or malformed repo_url values)
    console.debug('RepositoryPage.handleAnalyze — repo_url input:', data.repo_url)
    console.debug('RepositoryPage.handleAnalyze — normalized:', cleanUrl)

    analysisMutation.mutate({ repo_url: cleanUrl })
  }

  const handleSelectRepo = (repo: GitHubRepo) => {
    const clean = normalizeGithubUrl(repo.html_url)
    setSelectedRepoUrl(clean)
    setActiveTab('analyze')
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Repository Analysis</h1>
        <p className="text-lg text-muted-foreground">
          Analyze GitHub repositories, browse files, and view your repositories
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-muted/50 p-1">
          <TabsTrigger value="analyze" className="gap-2">
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Analyze</span>
          </TabsTrigger>

          <TabsTrigger value="browse" className="gap-2">
            <FolderGit2 className="h-4 w-4" />
            <span className="hidden sm:inline">Browse</span>
          </TabsTrigger>

          <TabsTrigger value="repos" className="gap-2">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Repositories</span>
          </TabsTrigger>
        </TabsList>

        {/* ANALYZE */}
        <TabsContent value="analyze" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Repository Analysis</CardTitle>
                <CardDescription>
                  Enter a GitHub repository URL to perform a comprehensive analysis
                </CardDescription>
              </CardHeader>

              <CardContent>
                <RepoAnalysisForm
                  onSubmit={handleAnalyze}
                  isLoading={analysisMutation.isPending}
                  error={analysisMutation.error as Error | null}
                  defaultRepoUrl={selectedRepoUrl}
                />
              </CardContent>
            </Card>

            {analysisResult && (
              <div className="space-y-4">
                <RepoAnalysisResult result={analysisResult} />
              </div>
            )}
          </div>
        </TabsContent>

        {/* BROWSE TAB */}
        <TabsContent value="browse" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Repository Browser</CardTitle>
              <CardDescription>Browse files and folders in a GitHub repository</CardDescription>
            </CardHeader>

            <CardContent>
              {selectedRepoUrl ? (
                <RepoBrowser repoUrl={selectedRepoUrl} />
              ) : (
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Enter a repository URL to browse:
                  </p>

                  <input
                    type="url"
                    placeholder="https://github.com/owner/repo"
                    value={selectedRepoUrl}
                    onChange={(e) =>
                      setSelectedRepoUrl(normalizeGithubUrl(e.target.value))
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"                    
                  />

                  <p className="text-sm text-muted-foreground">
                    Or select a repository from the "My Repositories" tab
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* REPOS */}
        <TabsContent value="repos" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>My GitHub Repositories</CardTitle>
              <CardDescription>Select a repository to analyze or browse</CardDescription>
            </CardHeader>

            <CardContent>
              <RepoList onSelectRepo={handleSelectRepo} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
