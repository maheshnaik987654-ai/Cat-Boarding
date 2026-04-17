import { NavLink } from 'react-router-dom'
import { Cat } from 'lucide-react'

export function Logo() {
  return (
    <NavLink to="/" className="inline-flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-900 text-white shadow-sm shadow-slate-900/15">
        <Cat className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold tracking-tight text-slate-900">
          Cat Boarding
        </span>
        <span className="block text-xs text-slate-500">Cat boarding directory</span>
      </span>
    </NavLink>
  )
}

