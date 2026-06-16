import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-extrabold text-slate-200">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-slate-800">Page not found</h2>
      <p className="mt-2 text-slate-500">The page you are looking for does not exist.</p>
      <Button className="mt-8" onClick={() => navigate('/')}>
        Go back home
      </Button>
    </div>
  )
}
