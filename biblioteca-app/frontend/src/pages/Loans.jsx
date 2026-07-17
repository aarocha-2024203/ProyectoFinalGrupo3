import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { createLoan } from '../api/services/loansService'
import { getBooks } from '../api/services/booksService'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import Loader from '../components/ui/Loader'
import { HandCoins } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Loans() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await getBooks()
        const list = Array.isArray(data) ? data : data.books || []
        setBooks(list.filter((b) => b.available !== false))
      } catch {
        toast.error('Error al cargar libros')
      } finally {
        setLoading(false)
      }
    }
    fetchBooks()
  }, [])

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      await createLoan({
        bookId: data.bookId,
        borrowerName: data.borrowerName,
        borrowerEmail: data.borrowerEmail,
        dueDate: data.dueDate || undefined,
      })
      toast.success('Préstamo registrado correctamente')
      reset()
    } catch {
      toast.error('Error al registrar el préstamo')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loader message="Cargando libros disponibles..." />

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Registrar Préstamo</h1>
        <p className="text-sm text-gray-500">Selecciona un libro y registra el préstamo</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Libro</label>
            <select
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              {...register('bookId', { required: 'Selecciona un libro' })}
            >
              <option value="">Seleccionar libro...</option>
              {books.map((book) => (
                <option key={book.id || book._id} value={book.id || book._id}>
                  {book.title} - {book.author}
                </option>
              ))}
            </select>
            {errors.bookId && <p className="mt-1 text-xs text-danger">{errors.bookId.message}</p>}
          </div>

          <Input
            label="Nombre del prestamista"
            placeholder="Nombre completo"
            error={errors.borrowerName?.message}
            {...register('borrowerName', { required: 'El nombre es requerido' })}
          />

          <Input
            label="Correo del prestamista"
            type="email"
            placeholder="correo@ejemplo.com"
            error={errors.borrowerEmail?.message}
            {...register('borrowerEmail', {
              required: 'El correo es requerido',
              pattern: { value: /^\S+@\S+$/i, message: 'Correo inválido' },
            })}
          />

          <Input
            label="Fecha de devolución (opcional)"
            type="date"
            error={errors.dueDate?.message}
            {...register('dueDate')}
          />

          <div className="flex justify-end pt-2">
            <Button type="submit" loading={submitting}>
              <HandCoins className="h-4 w-4" /> Registrar Préstamo
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}