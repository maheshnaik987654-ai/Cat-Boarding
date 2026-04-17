import { NavLink } from 'react-router-dom'
import { Button } from '../components/Button.jsx'

export function NotFoundPage() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-soft">
      <div className="text-sm font-medium text-slate-500">404</div>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you’re trying to reach doesn’t exist.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Button as={NavLink} to="/" variant="primary">
          Go home
        </Button>
        <Button as={NavLink} to="/listings" variant="secondary">
          Browse listings
        </Button>
      </div>
    </div>
  )
}

