import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { createReturn } from '../api/services/returnsService'
import { getLoans } from '../api/services/loansService'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Loader from '../components/ui/Loader'
import { RotateCcw } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Returns() {
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const { data } = await getLoans()
        const list = Array.isArray(data) ? data : data.loans || []
        setLoans(list.filter((l) => !l.returned && !l.returnDate))
      } catch {
        toast.error('Error al cargar préstamos')
      } finally {
        setLoading(false)
      }
    }
    fetchLoans()
  }, [])

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      await createReturn({
        loanId: data.loanId,
        notes: data.notes || undefined,
      })
      toast.success('Devolución registrada correctamente')
      setLoans(loans.filter((l) => (l.id || l._id) !== data.loanId))
      reset()
    } catch {
      toast.error('Error al registrar la devolución')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loader message="Cargando préstamos activos..." />

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Registrar Devolución</h1>
        <p className="text-sm text-gray-500">Selecciona el préstamo a devolver</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Préstamo activo</label>
            <select
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              {...register('loanId', { required: 'Selecciona un préstamo' })}
            >
              <option value="">Seleccionar préstamo...</option>
              {loans.map((loan) => (
                <option key={loan.id || loan._id} value={loan.id || loan._id}>
                  {loan.bookTitle || loan.book?.title || 'Libro'} - {loan.borrowerName || loan.user?.name || 'Usuario'}
                </option>
              ))}
            </select>
            {errors.loanId && <p className="mt-1 text-xs text-danger">{errors.loanId.message}</p>}
          </div>

          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notas (opcional)</label>
            <textarea
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              rows={3}
              placeholder="Observaciones sobre la devolución..."
              {...register('notes')}
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" loading={submitting}>
              <RotateCcw className="h-4 w-4" /> Registrar Devolución
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
