import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getRepoContent, RepoContent } from '@/api/repository'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import CodeBlock from '@/components/common/CodeBlock'
import { Folder, File, ArrowLeft } from 'lucide-react'

interface RepoBrowserProps {
  repoUrl: string
}

export default function RepoBrowser({ repoUrl }: RepoBrowserProps) {
  const [currentPath, setCurrentPath] = useState<string>('')
  const [selectedFile, setSelectedFile] = useState<RepoContent | null>(null)
  const [pathHistory, setPathHistory] = useState<string[]>([])

  const { data, isLoading } = useQuery({
    queryKey: ['repo-content', repoUrl, currentPath],
    queryFn: () => getRepoContent(String(repoUrl), currentPath),
    // Only enable the repo content query when we have a likely valid URL string
    enabled: Boolean(repoUrl && typeof repoUrl === 'string' && repoUrl.startsWith('http')),
  })

  const contents = data?.data || []

  const handleNavigate = (path: string, isDir: boolean) => {
    if (isDir) {
      setPathHistory([...pathHistory, currentPath])
      setCurrentPath(path)
      setSelectedFile(null)
    } else {
      const file = contents.find((item) => item.path === path)
      if (file) {
        setSelectedFile(file)
      }
    }
  }

  const handleGoBack = () => {
    if (pathHistory.length > 0) {
      const newHistory = [...pathHistory]
      const previousPath = newHistory.pop() || ''
      setPathHistory(newHistory)
      setCurrentPath(previousPath)
      setSelectedFile(null)
    } else {
      setCurrentPath('')
      setSelectedFile(null)
    }
  }

  if (selectedFile && selectedFile.content) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{selectedFile.name}</CardTitle>
            <Button variant="outline" size="sm" onClick={() => setSelectedFile(null)}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Files
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <CodeBlock code={selectedFile.content} />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Repository Browser</CardTitle>
          {currentPath && (
            <Button variant="outline" size="sm" onClick={handleGoBack}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="space-y-2">
            {contents.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigate(item.path, item.type === 'dir')}
                className="w-full flex items-center gap-2 p-2 rounded-md hover:bg-accent transition-colors text-left"
              >
                {item.type === 'dir' ? (
                  <Folder className="h-5 w-5 text-primary" />
                ) : (
                  <File className="h-5 w-5 text-muted-foreground" />
                )}
                <span>{item.name}</span>
                {item.size && (
                  <span className="ml-auto text-sm text-muted-foreground">
                    {(item.size / 1024).toFixed(2)} KB
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

