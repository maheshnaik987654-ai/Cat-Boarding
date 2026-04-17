export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-app py-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="text-sm text-slate-600">
            <span className="font-medium text-slate-900">Cat Boarding</span> — a
            demo cat boarding directory built with hardcoded data.
          </div>
          <div className="text-xs text-slate-500">
            Built with React, Vite, Tailwind, React Router, lucide-react.
          </div>
        </div>
      </div>
    </footer>
  )
}

