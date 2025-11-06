import { Link, useNavigate } from 'react-router-dom'
import { LogOut, User, Moon, Sun } from 'lucide-react'
import { useAuthStore, useIsAuthenticated } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import Button from '@/components/ui/Button'

export default function Header() {
  const { user, logout } = useAuthStore()
  const isAuthenticated = useIsAuthenticated()
  const { theme, toggleTheme } = useUIStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2">
          <span className="text-xl font-bold">GitHub Collab</span>
        </Link>

        <nav className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="text-sm font-medium hover:underline">
                Dashboard
              </Link>
              <Link to="/projects" className="text-sm font-medium hover:underline">
                Projects
              </Link>
              <Link to="/analysis" className="text-sm font-medium hover:underline">
                Analysis
              </Link>
              <Link to="/repository" className="text-sm font-medium hover:underline">
                Repository
              </Link>
              <Button variant="ghost" size="icon" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="text-sm">{user?.github_username || user?.email}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link to="/register">
                <Button>Register</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

