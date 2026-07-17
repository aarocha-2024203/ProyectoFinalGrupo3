import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  HandCoins,
  RotateCcw,
  BarChart3,
  Sparkles,
  User,
  LogOut,
  ChevronLeft,
  Library,
  X,
} from 'lucide-react'

const menuItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/books', label: 'Libros', icon: BookOpen },
  { to: '/books/add', label: 'Agregar Libro', icon: PlusCircle },
  { to: '/loans', label: 'Préstamos', icon: HandCoins },
  { to: '/returns', label: 'Devoluciones', icon: RotateCcw },
  { to: '/statistics', label: 'Estadísticas', icon: BarChart3 },
  { to: '/recommendations', label: 'Recomendaciones', icon: Sparkles },
  { to: '/profile', label: 'Perfil', icon: User },
]

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-primary text-white shadow-md shadow-primary/25'
        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
    }`

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-gray-100 ${collapsed && !mobileOpen ? 'justify-center' : ''}`}>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-primary/25 shrink-0">
          <Library className="h-5 w-5" />
        </div>
        {(!collapsed || mobileOpen) && (
          <div className="animate-fade-in">
            <h1 className="text-lg font-bold text-gray-900">BiblioTech</h1>
            <p className="text-[10px] text-gray-400 font-medium">Sistema de Biblioteca</p>
          </div>
        )}
        {mobileOpen && (
          <button onClick={onMobileClose} className="ml-auto lg:hidden p-1 rounded-lg hover:bg-gray-100 cursor-pointer">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onMobileClose}
            className={linkClass}
            title={collapsed && !mobileOpen ? item.label : undefined}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {(!collapsed || mobileOpen) && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-gray-100 px-3 py-4">
        <button
          onClick={handleLogout}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 hover:bg-danger/10 hover:text-danger transition-all duration-200 cursor-pointer ${
            collapsed && !mobileOpen ? 'justify-center' : ''
          }`}
          title={collapsed && !mobileOpen ? 'Cerrar sesión' : undefined}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {(!collapsed || mobileOpen) && <span>Cerrar sesión</span>}
        </button>
      </div>

      <button
        onClick={onToggle}
        className="hidden lg:flex items-center justify-center border-t border-gray-100 py-3 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <ChevronLeft className={`h-5 w-5 transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`} />
      </button>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-30 bg-white border-r border-gray-100 transition-all duration-300 ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden animate-fade-in"
            onClick={onMobileClose}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-2xl lg:hidden animate-slide-in">
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  )
}