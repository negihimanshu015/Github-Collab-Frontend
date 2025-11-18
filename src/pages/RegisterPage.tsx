import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import RegisterForm from '@/components/auth/RegisterForm'
import { Github } from 'lucide-react'


export default function RegisterPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-96 w-96 bg-primary/5 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 bg-accent/5 blur-3xl rounded-full" />
      </div>

      <div className="container flex flex-col items-center justify-center px-4">
        <div className="mb-8 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <Github className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold">GitHub Collab</span>
        </div>

        <Card className="w-full max-w-md border-border/50 bg-card/80 backdrop-blur-sm">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl">Create Account</CardTitle>
            <CardDescription>Sign up to start collaborating</CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm />
            <div className="mt-6 border-t border-border/50 pt-6">
              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-primary transition hover:text-accent">
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

