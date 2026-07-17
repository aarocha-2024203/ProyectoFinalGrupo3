import { useEffect, useState } from 'react'
import { getBooks } from '../api/services/booksService'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import SearchBar from '../components/ui/SearchBar'
import Loader from '../components/ui/Loader'
import EmptyState from '../components/ui/EmptyState'
import { BookCheck } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Availability() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

useEffect(() => {
  const fetchBooks = async () => {
    try { 
      const { data } = await getBooks()
      const list = Array.isArray(data) ? data : data.books || []
      setBooks(list.filter((b) => b.available !== false))
    } catch {
        toast.error('Error al cargar libros disponibles')
      } finally {
        setLoading(false)
      }
    }
    fetchBooks()
  }, [])

  const filtered = books.filter(
    (book) =>
      book.title?.toLowerCase().includes(search.toLowerCase()) ||
      book.author?.toLowerCase().includes(search.toLowerCase()) ||
      book.category?.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <Loader message="Cargando libros disponibles..." />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Disponibilidad</h1>
        <p className="text-sm text-gray-500">{books.length} libros disponibles para préstamo</p>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Buscar libros disponibles..." className="max-w-md" />

      {filtered.length === 0 ? (
        <EmptyState icon={BookCheck} title="No hay libros disponibles" description="Todos los libros están prestados actualmente." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((book, i) => (
            <Card key={book.id || book._id || i} className="animate-fade-in hover:-translate-y-1">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-gray-900 line-clamp-2">{book.title}</h3>
                  <Badge variant="success">Disponible</Badge>
                </div>
                <p className="text-sm text-gray-500">{book.author}</p>
                <div className="flex items-center justify-between">
                  {book.category && <Badge variant="info">{book.category}</Badge>}
                  {book.year && <span className="text-xs text-gray-400">{book.year}</span>}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}