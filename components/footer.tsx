import { FaHeart } from "react-icons/fa"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col items-center gap-4 text-center text-sm text-muted-foreground">
          <div className="flex flex-col items-center gap-2">
            <p className="font-medium text-foreground">
              Free to use
            </p>
            <p className="flex items-center gap-2">
              Made with <FaHeart className="h-3 w-3 text-red-500" /> in Paris
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <p>© {currentYear} Trouver une place</p>
            <span className="text-border">•</span>
            <a
              href="https://opendata.paris.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Powered by Paris Open Data
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

