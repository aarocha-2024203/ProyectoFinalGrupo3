import { useAuth } from '../context/AuthContext'
import Card from '../components/ui/Card'
import { User, Mail, Shield, Calendar } from 'lucide-react'

export default function Profile() {
  const { user } = useAuth()

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Perfil</h1>
        <p className="text-sm text-gray-500">Información de tu cuenta</p>
      </div>

      <Card>
        <div className="flex flex-col items-center text-center mb-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white text-2xl font-bold shadow-lg shadow-primary/25 mb-4">
            {user?.name
              ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
              : 'U'}
          </div>
          <h2 className="text-xl font-semibold text-gray-900">{user?.name || 'Usuario'}</h2>
          <p className="text-sm text-gray-500">{user?.email || 'correo@ejemplo.com'}</p>
        </div>

        <div className="space-y-4 border-t border-gray-100 pt-6">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
              <User className="h-5 w-5 text-gray-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Nombre</p>
              <p className="text-sm font-medium text-gray-900">{user?.name || 'No especificado'}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
              <Mail className="h-5 w-5 text-gray-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Correo electrónico</p>
              <p className="text-sm font-medium text-gray-900">{user?.email || 'No especificado'}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
              <Shield className="h-5 w-5 text-gray-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Rol</p>
              <p className="text-sm font-medium text-gray-900 capitalize">{user?.role || 'Usuario'}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
              <Calendar className="h-5 w-5 text-gray-500" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Miembro desde</p>
              <p className="text-sm font-medium text-gray-900">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })
                  : 'No disponible'}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}