import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Loader from '../components/ui/Loader'
import { getSummary } from '../api/services/summaryService'
import { getBooks } from '../api/services/booksService'
import {
  BookOpen,
  BookCheck,
  BookLock,
  PlusCircle,
  TrendingUp,
  HandCoins,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [recentBooks, setRecentBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, booksRes] = await Promise.allSettled([
          getSummary(),
          getBooks({ limit: 5, sort: 'createdAt', order: 'desc' }),
        ])
        if (summaryRes.status === 'fulfilled') setSummary(summaryRes.value.data)
        if (booksRes.status === 'fulfilled') {
          const booksData = booksRes.value.data
          setRecentBooks(Array.isArray(booksData) ? booksData.slice(0, 5) : booksData.books?.slice(0, 5) || [])
        }
      } catch {
        toast.error('Error al cargar el dashboard')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <Loader message="Cargando dashboard..." />

  const stats = [
    {
      label: 'Total de Libros',
      value: summary?.totalBooks ?? summary?.total ?? 0,
      icon: BookOpen,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: 'Disponibles',
      value: summary?.available ?? summary?.availableBooks ?? 0,
      icon: BookCheck,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      label: 'Prestados',
      value: summary?.loaned ?? summary?.loanedBooks ?? summary?.totalLoans ?? 0,
      icon: BookLock,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
    {
      label: 'Categorías',
      value: summary?.categories ?? 0,
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
  ]

  const quickActions = [
    { to: '/books/add', label: 'Agregar Libro', icon: PlusCircle, color: 'text-primary', bg: 'bg-primary/10' },
    { to: '/loans', label: 'Registrar Préstamo', icon: HandCoins, color: 'text-warning', bg: 'bg-warning/10' },
    { to: '/returns', label: 'Devoluciones', icon: RotateCcw, color: 'text-success', bg: 'bg-success/10' },
    { to: '/recommendations', label: 'Recomendaciones', icon: Sparkles, color: 'text-purple-600', bg: 'bg-purple-100' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">Resumen general del sistema de biblioteca</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="animate-fade-in">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Accesos Rápidos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link key={action.to} to={action.to}>
              <Card className="hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${action.bg}`}>
                    <action.icon className={`h-5 w-5 ${action.color}`} />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{action.label}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {recentBooks.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Últimos Libros Agregados</h2>
            <Link to="/books" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">
              Ver todos
            </Link>
          </div>
          <Card>
            <div className="space-y-3">
              {recentBooks.map((book, i) => (
                <div
                  key={book.id || book._id || i}
                  className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{book.title}</p>
                    <p className="text-xs text-gray-500">{book.author}</p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      book.available !== false
                        ? 'bg-success/10 text-success'
                        : 'bg-danger/10 text-danger'
                    }`}
                  >
                    {book.available !== false ? 'Disponible' : 'Prestado'}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}