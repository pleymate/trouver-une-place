"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { FiSun, FiMoon } from "react-icons/fi"
import { useState, useEffect, startTransition } from "react"

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch with next-themes
  // Using startTransition to mark this as a non-urgent update
  useEffect(() => {
    startTransition(() => {
      setMounted(true)
    })
  }, [])

  if (!mounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
            <div 
              className="h-8 w-8 md:h-10 md:w-10 lg:h-12 lg:w-12 flex-shrink-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70"
              style={{ 
                WebkitMaskImage: "url('/logo.svg')", 
                WebkitMaskSize: 'contain', 
                WebkitMaskRepeat: 'no-repeat', 
                WebkitMaskPosition: 'center',
                maskImage: "url('/logo.svg')",
                maskSize: 'contain',
                maskRepeat: 'no-repeat',
                maskPosition: 'center'
              }}
              role="img"
              aria-label="Logo"
            />
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-extrabold tracking-tight truncate">
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
                Trouver une place <span className="text-sm md:text-xl lg:text-l">(à Paris)</span>
              </span>
            </h1>
          </div>
          <div className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0" />
        </div>
      </header>
    )
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
          <div 
            className="h-8 w-8 md:h-10 md:w-10 lg:h-12 lg:w-12 flex-shrink-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70"
            style={{ 
              WebkitMaskImage: "url('/logo.svg')", 
              WebkitMaskSize: 'contain', 
              WebkitMaskRepeat: 'no-repeat', 
              WebkitMaskPosition: 'center',
              maskImage: "url('/logo.svg')",
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'center'
            }}
            role="img"
            aria-label="Logo"
          />
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-extrabold tracking-tight truncate">
            <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
              Trouver une place <span className="text-sm md:text-xl lg:text-l">(à Paris)</span>
            </span>
          </h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <FiSun className="h-4 w-4 md:h-5 md:w-5" />
          ) : (
            <FiMoon className="h-4 w-4 md:h-5 md:w-5" />
          )}
        </Button>
      </div>
    </header>
  )
}

