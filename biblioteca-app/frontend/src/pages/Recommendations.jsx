import { useState, useEffect } from 'react'
import { getRecommendations } from '../api/services/recommendationsService'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Loader from '../components/ui/Loader'
import EmptyState from '../components/ui/EmptyState'
import { Sparkles, BookOpen } from 'lucide-react'
import toast from 'react-hot-toast'

const defaultCategories = [
  'Ficción',
  'Ciencia Ficción',
  'Fantasía',
  'Misterio',
  'Romance',
  'Historia',
  'Ciencia',
  'Tecnología',
  'Filosofía',
  'Arte',
  'Biografía',
  'Infantil',
]

export default function Recommendations() {
  const [category, setCategory] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async () => {
    if (!category) {
      toast.error('Selecciona una categoría')
      return
    }
    setLoading(true)
    setSearched(true)
    try {
      const { data } = await getRecommendations(category)
      setRecommendations(Array.isArray(data) ? data : data.recommendations || data.books || [])
    } catch {
      toast.error('Error al cargar recomendaciones')
      setRecommendations([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Recomendaciones</h1>
        <p className="text-sm text-gray-500">Descubre libros recomendados por categoría</p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Categoría</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="">Seleccionar categoría...</option>
              {defaultCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/25 transition-all duration-200 hover:bg-primary-dark active:scale-[0.97] disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              {loading ? 'Buscando...' : 'Obtener Recomendaciones'}
            </button>
          </div>
        </div>
      </Card>

      {loading && <Loader message="Buscando recomendaciones..." />}

      {!loading && searched && recommendations.length === 0 && (
        <EmptyState
          icon={BookOpen}
          title="Sin recomendaciones"
          description={`No se encontraron libros en la categoría "${category}".`}
        />
      )}

      {!loading && recommendations.length > 0 && (
        <>
          <p className="text-sm text-gray-500">
            {recommendations.length} recomendaciones en <strong>{category}</strong>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {recommendations.map((book, i) => (
              <Card key={book.id || book._id || i} className="animate-fade-in hover:-translate-y-1">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gray-900 line-clamp-2">{book.title}</h3>
                    {book.matchScore && (
                      <Badge variant="success">{Math.round(book.matchScore * 100)}%</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{book.author}</p>
                  <p className="text-xs text-gray-400 line-clamp-3">{book.description || book.synopsis || ''}</p>
                  <div className="flex items-center justify-between">
                    {book.category && <Badge variant="info">{book.category}</Badge>}
                    {book.year && <span className="text-xs text-gray-400">{book.year}</span>}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}