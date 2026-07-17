import { useAuth } from '../../context/AuthContext'
import { Menu, LogOut, User } from 'lucide-react'

export default function Navbar({ onMenuToggle }) {
  const { user, logout } = useAuth()

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U'

  return (
    <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        <button
          onClick={onMenuToggle}
          className="rounded-xl p-2 text-gray-500 hover:bg-gray-100 transition-colors lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden lg:block" />

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">{user?.name || 'Usuario'}</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white text-sm font-semibold shadow-md shadow-primary/25">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="h-full w-full rounded-full object-cover" />
              ) : (
                initials
              )}
            </div>
          </div>
          <button
            onClick={logout}
            className="rounded-xl p-2 text-gray-400 hover:bg-danger/10 hover:text-danger transition-colors cursor-pointer"
            title="Cerrar sesión"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}