import { AuthProvider } from './context/AuthContext'
import AppRouter from './routes/AppRouter'
import { Toaster } from 'react-hot-toast'

export default function App() {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#1F2937',
            borderRadius: '12px',
            border: '1px solid #E5E7EB',
            padding: '12px 16px',
            fontSize: '14px',
            boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
          },
          success: {
            iconTheme: {
              primary: '#16A34A',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#DC2626',
              secondary: '#fff',
            },
          },
        }}
      />
      <AppRouter />
    </AuthProvider>
  )
}