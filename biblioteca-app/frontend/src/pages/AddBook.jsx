import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { createBook } from '../api/services/booksService'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import { BookPlus } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AddBook() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await createBook({
        ...data,
        year: data.year ? Number(data.year) : undefined,
        available: data.available !== false,
      })
      toast.success('Libro agregado correctamente')
      navigate('/books')
    } catch {
      toast.error('Error al agregar el libro')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Agregar Libro</h1>
        <p className="text-sm text-gray-500">Completa el formulario para agregar un nuevo libro</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Título"
            placeholder="Título del libro"
            error={errors.title?.message}
            {...register('title', { required: 'El título es requerido' })}
          />

          <Input
            label="Autor"
            placeholder="Nombre del autor"
            error={errors.author?.message}
            {...register('author', { required: 'El autor es requerido' })}
          />

          <Input
            label="Categoría"
            placeholder="Ej: Ficción, Ciencia, Historia..."
            error={errors.category?.message}
            {...register('category', { required: 'La categoría es requerida' })}
          />

          <Input
            label="Año"
            type="number"
            placeholder="2024"
            error={errors.year?.message}
            {...register('year', {
              required: 'El año es requerido',
              min: { value: 1000, message: 'Año inválido' },
              max: { value: new Date().getFullYear(), message: 'Año inválido' },
            })}
          />

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="available"
              defaultChecked
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              {...register('available')}
            />
            <label htmlFor="available" className="text-sm font-medium text-gray-700">
              Disponible para préstamo
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => navigate('/books')}>
              Cancelar
            </Button>
            <Button type="submit" loading={loading}>
              <BookPlus className="h-4 w-4" /> Agregar Libro
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}