import { Link } from 'react-router-dom'
import { Shield, Github, Twitter } from 'lucide-react'
import { GAMEMODES } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-background" />
              </div>
              <span className="font-display font-bold text-lg">
                <span className="text-cyan-400">ARIGANA</span>
                <span className="text-emerald-400"> TIER</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              The premier ranking system for Minecraft Bedrock competitive players.
            </p>
          </div>

          {/* Gamemodes */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-foreground mb-4">
              Gamemodes
            </h3>
            <ul className="space-y-2">
              {GAMEMODES.slice(0, 5).map((mode) => (
                <li key={mode.id}>
                  <Link
                    to={mode.path}
                    className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors"
                  >
                    {mode.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Gamemodes */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-foreground mb-4">
              More Modes
            </h3>
            <ul className="space-y-2">
              {GAMEMODES.slice(5).map((mode) => (
                <li key={mode.id}>
                  <Link
                    to={mode.path}
                    className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors"
                  >
                    {mode.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-foreground mb-4">
              Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/leaderboard"
                  className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors"
                >
                  Global Leaderboard
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors"
                >
                  Admin Panel
                </Link>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="text-muted-foreground hover:text-cyan-400 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-cyan-400 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ARIGANA TIER. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
