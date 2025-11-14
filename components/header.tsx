"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { FiSun, FiMoon, FiChevronDown } from "react-icons/fi"
import { useState, useEffect, startTransition, useRef } from "react"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/translations"
import type { Language } from "@/lib/translations"
import Link from "next/link"

/**
 * Language selector dropdown component.
 * Allows users to switch between supported languages (FR, EN, ZH, RU, ES, PT).
 */
function LanguageSelector() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const languages: Array<{ code: Language; label: string }> = [
    { code: "fr", label: "FR" },
    { code: "en", label: "EN" },
    { code: "zh", label: "中文" },
    { code: "ru", label: "RU" },
    { code: "es", label: "ES" },
    { code: "pt", label: "PT" },
  ]

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0]

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleLanguageSelect = (langCode: Language) => {
    setLanguage(langCode)
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="h-8 px-2 md:h-10 md:px-3 flex-shrink-0 text-xs md:text-sm gap-1.5 min-w-[60px] md:min-w-[70px]"
        aria-label="Select language"
        aria-expanded={isOpen}
      >
        <span>{currentLanguage.label}</span>
        <FiChevronDown className={`h-3 w-3 md:h-4 md:w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-1 z-50 min-w-[60px] md:min-w-[70px] bg-card border border-border rounded-md shadow-lg overflow-hidden">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              className={`w-full px-3 py-2 text-xs md:text-sm text-left hover:bg-accent transition-colors ${
                language === lang.code 
                  ? 'bg-accent font-medium' 
                  : 'text-foreground'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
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
          <Link href="/" className="flex items-center min-w-0 flex-1 hover:opacity-80 transition-opacity">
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
          </Link>
          <div className="h-8 w-8 md:h-10 md:w-10 flex-shrink-0" />
        </div>
      </header>
    )
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center min-w-0 flex-1 hover:opacity-80 transition-opacity">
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
        </Link>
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

