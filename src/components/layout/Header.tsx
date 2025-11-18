import { Link, useNavigate } from 'react-router-dom'
import { LogOut, User, Moon, Sun } from 'lucide-react'
import { useAuthStore, useIsAuthenticated } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { Button } from '@/components/ui/Button'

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
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        
        {/* Brand */}
        <Link
          to={isAuthenticated ? '/dashboard' : '/'}
          className="flex items-center gap-2 transition hover:opacity-80"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-accent">
            <span className="text-sm font-bold text-white">GC</span>
          </div>
          <span className="hidden text-lg font-bold tracking-tight sm:inline">GitHub Collab</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1 md:gap-2">
          {isAuthenticated ? (
            <>
              {/* Links */}
              <div className="hidden items-center gap-1 md:flex">
                {['dashboard', 'projects', 'analysis', 'repository'].map((item) => (
                  <Link
                    key={item}
                    to={`/${item}`}
                    className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent/50 hover:text-foreground"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Link>
                ))}
              </div>

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full transition hover:bg-accent/50"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>

              {/* User Info */}
              <div className="ml-2 hidden items-center gap-2 rounded-full border border-border/50 bg-card px-3 py-1.5 sm:flex">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
                  <User className="h-3 w-3 text-white" />
                </div>
                <span className="text-xs font-medium">
                  {user?.github_username || user?.email?.split('@')[0]}
                </span>
              </div>

              {/* Logout */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="rounded-full transition hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="transition hover:bg-accent/50">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm" className="ml-1 transition hover:bg-primary/90">
                  Register
                </Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
