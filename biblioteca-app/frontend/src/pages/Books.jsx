import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBooks, deleteBook } from '../api/services/booksService'
import Table from '../components/ui/Table'
import SearchBar from '../components/ui/SearchBar'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Loader from '../components/ui/Loader'
import EmptyState from '../components/ui/EmptyState'
import { Plus, Pencil, Trash2, BookOpen } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Books() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [deleteModal, setDeleteModal] = useState({ open: false, book: null })
  const [deleting, setDeleting] = useState(false)
  const navigate = useNavigate()

  const fetchBooks = async () => {
    setLoading(true)
    try {
      const { data } = await getBooks()
      setBooks(Array.isArray(data) ? data : data.books || [])
    } catch {
      toast.error('Error al cargar libros')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBooks() }, [])

  const categories = [...new Set(books.map((b) => b.category).filter(Boolean))]

  const filtered = books.filter((book) => {
    const matchSearch =
      book.title?.toLowerCase().includes(search.toLowerCase()) ||
      book.author?.toLowerCase().includes(search.toLowerCase())
    const matchCategory = !categoryFilter || book.category === categoryFilter
    return matchSearch && matchCategory
  })

  const handleDelete = async () => {
    if (!deleteModal.book) return
    setDeleting(true)
    try {
      await deleteBook(deleteModal.book.id || deleteModal.book._id)
      toast.success('Libro eliminado correctamente')
      setBooks(books.filter((b) => (b.id || b._id) !== (deleteModal.book.id || deleteModal.book._id)))
      setDeleteModal({ open: false, book: null })
    } catch {
      toast.error('Error al eliminar el libro')
    } finally {
      setDeleting(false)
    }
  }

  const columns = [
    {
      header: 'Título',
      accessor: 'title',
      render: (row) => (
        <span className="font-medium text-gray-900">{row.title}</span>
      ),
    },
    { header: 'Autor', accessor: 'author' },
    {
      header: 'Categoría',
      accessor: 'category',
      render: (row) => row.category ? <Badge variant="info">{row.category}</Badge> : <span className="text-gray-400">-</span>,
    },
    { header: 'Año', accessor: 'year' },
    {
      header: 'Estado',
      accessor: 'available',
      render: (row) => (
        <Badge variant={row.available !== false ? 'success' : 'danger'}>
          {row.available !== false ? 'Disponible' : 'Prestado'}
        </Badge>
      ),
    },
    {
      header: 'Acciones',
      accessor: 'actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/books/edit/${row.id || row._id}`) }}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
            title="Editar"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setDeleteModal({ open: true, book: row }) }}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-danger/10 hover:text-danger transition-colors cursor-pointer"
            title="Eliminar"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ]

  if (loading) return <Loader message="Cargando libros..." />

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Libros</h1>
          <p className="text-sm text-gray-500">{books.length} libros en total</p>
        </div>
        <Button onClick={() => navigate('/books/add')}>
          <Plus className="h-4 w-4" /> Agregar Libro
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Buscar por título o autor..." className="sm:max-w-xs" />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
        >
          <option value="">Todas las categorías</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={BookOpen} title="No se encontraron libros" description="Intenta ajustar los filtros o agrega un nuevo libro." />
      ) : (
        <Table columns={columns} data={filtered} />
      )}

      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, book: null })}
        title="Confirmar Eliminación"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            ¿Estás seguro de que deseas eliminar el libro{' '}
            <strong className="text-gray-900">{deleteModal.book?.title}</strong>?
            Esta acción no se puede deshacer.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setDeleteModal({ open: false, book: null })}>
              Cancelar
            </Button>
            <Button variant="danger" loading={deleting} onClick={handleDelete}>
              Eliminar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}