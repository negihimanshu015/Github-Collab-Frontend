import { useQuery } from '@tanstack/react-query'
import { getProjects } from '@/api/projects'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/store/authStore'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { Code, FolderGit2, GitBranch, ArrowRight } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuthStore()

  const { data, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  })

  const projects = data ?? []

  const recentProjects = projects.slice(0, 3)

  const quickActions = [
    {
      title: 'Run code review',
      description: 'Kick off a targeted code quality analysis',
      to: '/analysis',
      icon: Code,
    },
    {
      title: 'Sync repositories',
      description: 'Connect or refresh a GitHub repository',
      to: '/repository',
      icon: GitBranch,
    },
    {
      title: 'Create project',
      description: 'Start tracking a new repository or workspace',
      to: '/projects',
      icon: FolderGit2,
    },
  ]

  return (
    <div className="min-h-screen py-10 px-4 text-foreground">
      <div className="mx-auto max-w-6xl space-y-10 rounded-[32px] bg-card/95 p-8 shadow-lg shadow-slate-200/60 dark:shadow-none border border-border/50">
        <section className="space-y-3 rounded-3xl bg-card p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary/70">Dashboard</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Welcome back,&nbsp;
            <span className="text-primary">
              {user?.github_username || user?.email}
            </span>
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground">
            Stay on top of your GitHub projects, run AI-powered analysis, and navigate quickly to the tools you need.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <Card className="border-0 bg-card shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-xl text-foreground">Recent Projects</CardTitle>
                  <CardDescription>Jump back into what you were working on</CardDescription>
                </div>
                <Link to="/projects" aria-label="View all projects">
                  <ArrowRight className="h-5 w-5 text-primary transition hover:translate-x-1" />
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <LoadingSpinner />
              ) : recentProjects.length === 0 ? (
                <div className="space-y-4 rounded-2xl border border-dashed border-border p-6 text-center">
                  <p className="text-muted-foreground">No projects yet. Create your first project to get started.</p>
                  <Link to="/projects">
                    <Button>Create Project</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentProjects.map((project) => (
                    <Link
                      key={project.id}
                      to={`/projects/${project.id}`}
                      className="flex items-center justify-between rounded-2xl border border-transparent bg-muted/50 p-4 transition hover:border-primary/20 hover:bg-muted"
                    >
                      <div>
                        <p className="font-semibold text-foreground">{project.name}</p>
                        <p className="text-xs text-muted-foreground">{project.github_repo}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  ))}
                  <Link to="/projects" className="block pt-2">
                    <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                      View All Projects
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-0 bg-card shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-foreground">Quick Actions</CardTitle>
                <CardDescription>Start something new in a couple of clicks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {quickActions.map(({ title, description, to, icon: Icon }) => (
                  <Link
                    key={title}
                    to={to}
                    className="flex items-center gap-3 rounded-2xl border border-border/50 p-4 transition hover:border-primary/30 hover:bg-muted/50"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{title}</p>
                      <p className="text-xs text-muted-foreground">{description}</p>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>

          </div>
        </section>
      </div>
    </div>
  )
}

