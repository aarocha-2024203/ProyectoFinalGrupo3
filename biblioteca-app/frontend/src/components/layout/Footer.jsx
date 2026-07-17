import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white px-6 py-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} BiblioTech. Todos los derechos reservados.</p>
        <p className="flex items-center gap-1">
          Hecho con <Heart className="h-3 w-3 text-danger fill-danger" /> para la gestión bibliotecaria
        </p>
      </div>
    </footer>
  )
}