import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Home, ArrowRight } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-96 w-96 bg-destructive/5 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 bg-primary/5 blur-3xl rounded-full" />
      </div>

      <Card className="w-full max-w-md border-border/50 bg-card/80 backdrop-blur-sm text-center">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <div className="text-6xl font-bold bg-gradient-to-r from-destructive to-primary bg-clip-text text-transparent">
              404
            </div>
          </div>
          <CardTitle className="text-2xl">Page Not Found</CardTitle>
          <CardDescription>The page you're looking for doesn't exist or has been moved.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link to="/dashboard" className="block">
            <Button className="w-full gap-2">
              <Home className="h-4 w-4" />
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}

