import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background bg-grid">
      <div className="fixed inset-0 bg-gradient-radial pointer-events-none" />
      <Navbar />
      <main className="flex-1 pt-16 relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
