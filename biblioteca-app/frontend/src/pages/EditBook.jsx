import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { getBookById, updateBook } from '../api/services/booksService'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import Loader from '../components/ui/Loader'
import { Save } from 'lucide-react'
import toast from 'react-hot-toast'

export default function EditBook() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await getBookById(id)
        reset({
          title: data.title || '',
          author: data.author || '',
          category: data.category || '',
          year: data.year || '',
          available: data.available !== false,
        })
      } catch {
        toast.error('Error al cargar el libro')
        navigate('/books')
      } finally {
        setLoading(false)
      }
    }
    fetchBook()
  }, [id, navigate, reset])

  const onSubmit = async (data) => {
    setSaving(true)
    try {
      await updateBook(id, {
        ...data,
        year: data.year ? Number(data.year) : undefined,
        available: data.available !== false,
      })
      toast.success('Libro actualizado correctamente')
      navigate('/books')
    } catch {
      toast.error('Error al actualizar el libro')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loader message="Cargando libro..." />

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Editar Libro</h1>
        <p className="text-sm text-gray-500">Modifica la información del libro</p>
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
            <Button type="submit" loading={saving}>
              <Save className="h-4 w-4" /> Guardar Cambios
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}