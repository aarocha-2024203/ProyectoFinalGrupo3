import { useEffect, useState } from 'react'
import { getStatistics, getMostLoanedBooks, getLoansByCategory } from '../api/services/statisticsService'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Loader from '../components/ui/Loader'
import { BarChart3, TrendingUp, BookOpen, Award } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Statistics() {
  const [stats, setStats] = useState(null)
  const [mostLoaned, setMostLoaned] = useState([])
  const [byCategory, setByCategory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, mostLoanedRes, categoryRes] = await Promise.allSettled([
          getStatistics(),
          getMostLoanedBooks(),
          getLoansByCategory(),
        ])
        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data)
        if (mostLoanedRes.status === 'fulfilled') {
          const data = mostLoanedRes.value.data
          setMostLoaned(Array.isArray(data) ? data : data.books || [])
        }
        if (categoryRes.status === 'fulfilled') {
          const data = categoryRes.value.data
          setByCategory(Array.isArray(data) ? data : data.categories || [])
        }
      } catch {
        toast.error('Error al cargar estadísticas')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <Loader message="Cargando estadísticas..." />

  const statCards = [
    { label: 'Total de Préstamos', value: stats?.totalLoans ?? stats?.total ?? 0, icon: BarChart3, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Préstamos Activos', value: stats?.activeLoans ?? stats?.active ?? 0, icon: TrendingUp, color: 'text-warning', bg: 'bg-warning/10' },
    { label: 'Libros Más Prestado', value: mostLoaned[0]?.title || 'N/A', icon: Award, color: 'text-success', bg: 'bg-success/10', isText: true },
    { label: 'Categorías', value: byCategory.length || stats?.categories || 0, icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-100' },
  ]

  const maxLoans = Math.max(...byCategory.map((c) => c.count || c.total || 0), 1)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Estadísticas</h1>
        <p className="text-sm text-gray-500">Análisis y métricas del sistema</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="animate-fade-in">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 truncate">{stat.label}</p>
                <p className={`font-bold text-gray-900 ${stat.isText ? 'text-sm' : 'text-2xl'} truncate`}>
                  {stat.value}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mostLoaned.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="h-5 w-5 text-warning" /> Libros Más Prestados
            </h3>
            <div className="space-y-3">
              {mostLoaned.slice(0, 5).map((book, i) => (
                <div key={book.id || book._id || i} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{book.title}</p>
                    <p className="text-xs text-gray-500 truncate">{book.author}</p>
                  </div>
                  <Badge variant="info">{book.loanCount || book.loans || 0}</Badge>
                </div>
              ))}
            </div>
          </Card>
        )}

        {byCategory.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" /> Préstamos por Categoría
            </h3>
            <div className="space-y-4">
              {byCategory.map((cat, i) => {
                const count = cat.count || cat.total || 0
                const percentage = (count / maxLoans) * 100
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{cat.category || cat.name}</span>
                      <span className="text-sm text-gray-500">{count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}