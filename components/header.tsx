"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { FiSun, FiMoon } from "react-icons/fi"
import { useState, useEffect, startTransition } from "react"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/translations"
import type { Language } from "@/lib/translations"

/**
 * Language selector dropdown component.
 * Allows users to switch between supported languages (FR, EN, ZH, RU, ES, PT).
 */
function LanguageSelector() {
  const { language, setLanguage } = useLanguage()

  const languages: Array<{ code: Language; label: string }> = [
    { code: "fr", label: "FR" },
    { code: "en", label: "EN" },
    { code: "zh", label: "中文" },
    { code: "ru", label: "RU" },
    { code: "es", label: "ES" },
    { code: "pt", label: "PT" },
  ]

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value as Language)}
      className="h-8 px-2 md:h-10 md:px-3 flex-shrink-0 text-xs md:text-sm bg-transparent border border-border rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer appearance-none pr-6 md:pr-8"
      aria-label="Select language"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23999' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 0.5rem center",
        backgroundSize: "0.75rem",
      }}
    >
      {languages.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.label}
        </option>
      ))}
    </select>
  )
}

/**
 * Site header component with logo, title, language selector, and theme toggle.
 * Handles hydration properly to avoid SSR/client mismatch with next-themes.
 */
export function Header() {
  const { theme, setTheme } = useTheme()
  const { language } = useLanguage()
  const [mounted, setMounted] = useState(false)
  const t = translations[language]

  /**
   * Avoids hydration mismatch with next-themes.
   * Uses startTransition to mark this as a non-urgent update.
   */
  useEffect(() => {
    startTransition(() => {
      setMounted(true)
    })
  }, [])

  if (!mounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <div className="flex items-center min-w-0 flex-1">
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
                {t.header.title} <span className="text-sm md:text-xl lg:text-l">{t.header.subtitle}</span>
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
        <div className="flex items-center min-w-0 flex-1">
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
              {t.header.title} <span className="text-sm md:text-xl lg:text-l">{t.header.subtitle}</span>
            </span>
          </h1>
          </div>
        <div className="flex items-center gap-2">
          <LanguageSelector />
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
      </div>
    </header>
  )
}

