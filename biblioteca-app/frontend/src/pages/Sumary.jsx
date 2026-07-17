import { useEffect, useState } from 'react'
import { getSummary } from '../api/services/summaryService'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Loader from '../components/ui/Loader'
import {
  BookOpen,
  BookCheck,
  BookLock,
  Tag,
  Clock,
} from 'lucide-react'
import toast from 'react-hot-toast'

export default function Summary() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await getSummary()
        setSummary(data)
      } catch {
        toast.error('Error al cargar el resumen')
      } finally {
        setLoading(false)
      }
    }
    fetchSummary()
  }, [])

  if (loading) return <Loader message="Cargando resumen..." />
  if (!summary) return null

  const overviewCards = [
    {
      label: 'Total de Libros',
      value: summary.totalBooks ?? summary.total ?? 0,
      icon: BookOpen,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: 'Disponibles',
      value: summary.available ?? summary.availableBooks ?? 0,
      icon: BookCheck,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      label: 'Prestados',
      value: summary.loaned ?? summary.loanedBooks ?? summary.totalLoans ?? 0,
      icon: BookLock,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
    {
      label: 'Categorías',
      value: summary.categories ?? 0,
      icon: Tag,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
  ]

  const recentBooks = summary.recentBooks || summary.recent || []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Resumen</h1>
        <p className="text-sm text-gray-500">Vista general del estado de la biblioteca</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewCards.map((stat) => (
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

      {recentBooks.length > 0 && (
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-900">Últimos Libros Agregados</h2>
          </div>
          <div className="space-y-3">
            {recentBooks.map((book, i) => (
              <div
                key={book.id || book._id || i}
                className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{book.title}</p>
                    <p className="text-xs text-gray-500">{book.author}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {book.category && <Badge variant="info">{book.category}</Badge>}
                  <Badge variant={book.available !== false ? 'success' : 'danger'}>
                    {book.available !== false ? 'Disponible' : 'Prestado'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}