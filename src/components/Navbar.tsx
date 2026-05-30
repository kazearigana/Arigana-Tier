import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Trophy, Shield, Users, Home } from 'lucide-react'
import { cn } from '@/lib/utils'
import { GAMEMODES } from '@/lib/constants'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-background" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-lg blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
            </div>
            <span className="font-display font-bold text-xl tracking-wider">
              <span className="text-cyan-400">ARIGANA</span>
              <span className="text-emerald-400"> TIER</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <NavLink to="/" active={isActive('/')}>
              <Home className="w-4 h-4" />
              Home
            </NavLink>
            
            <div className="relative group">
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                <Trophy className="w-4 h-4" />
                Gamemodes
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-card border border-border rounded-lg shadow-xl p-2 min-w-[160px]">
                  {GAMEMODES.map((mode) => (
                    <Link
                      key={mode.id}
                      to={mode.path}
                      className={cn(
                        'block px-4 py-2 text-sm rounded-md transition-colors',
                        isActive(mode.path)
                          ? 'bg-cyan-500/20 text-cyan-400'
                          : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                      )}
                    >
                      {mode.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink to="/leaderboard" active={isActive('/leaderboard')}>
              <Users className="w-4 h-4" />
              Leaderboard
            </NavLink>

            <NavLink to="/admin" active={isActive('/admin')}>
              <Shield className="w-4 h-4" />
              Admin
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-card"
          >
            <div className="px-4 py-4 space-y-2">
              <MobileNavLink to="/" onClick={() => setIsOpen(false)}>
                Home
              </MobileNavLink>
              
              <div className="pt-2 pb-1 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Gamemodes
              </div>
              {GAMEMODES.map((mode) => (
                <MobileNavLink key={mode.id} to={mode.path} onClick={() => setIsOpen(false)}>
                  {mode.name}
                </MobileNavLink>
              ))}
              
              <div className="pt-4 border-t border-border">
                <MobileNavLink to="/leaderboard" onClick={() => setIsOpen(false)}>
                  Leaderboard
                </MobileNavLink>
                <MobileNavLink to="/admin" onClick={() => setIsOpen(false)}>
                  Admin Panel
                </MobileNavLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

function NavLink({
  to,
  active,
  children,
}: {
  to: string
  active: boolean
  children: React.ReactNode
}) {
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all',
        active
          ? 'bg-cyan-500/20 text-cyan-400 border-glow-cyan'
          : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
      )}
    >
      {children}
    </Link>
  )
}

function MobileNavLink({
  to,
  onClick,
  children,
}: {
  to: string
  onClick: () => void
  children: React.ReactNode
}) {
  const location = useLocation()
  const isActive = location.pathname === to

  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        'block px-4 py-3 rounded-lg text-sm font-medium transition-colors',
        isActive
          ? 'bg-cyan-500/20 text-cyan-400'
          : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
      )}
    >
      {children}
    </Link>
  )
}
