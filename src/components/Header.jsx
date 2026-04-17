import { LogIn } from 'lucide-react'
import { Button } from './Button.jsx'
import { Logo } from './Logo.jsx'
import { SearchBar } from './SearchBar.jsx'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="container-app">
        <div className="flex items-center gap-4 py-3">
          <div className="shrink-0">
            <Logo />
          </div>

          <div className="hidden flex-1 lg:block">
            <SearchBar variant="header" />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="secondary"
              className="hidden sm:inline-flex"
              onClick={() => console.log('Login clicked')}
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Login
            </Button>
            <Button
              variant="secondary"
              className="sm:hidden"
              onClick={() => console.log('Login clicked')}
              aria-label="Login"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="pb-3 lg:hidden">
          <SearchBar variant="header" />
        </div>
      </div>
    </header>
  )
}

