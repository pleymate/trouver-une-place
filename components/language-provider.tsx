"use client"

import * as React from "react"
import { createContext, useContext, useState, useEffect, startTransition } from "react"
import type { Language } from "@/lib/translations"

/**
 * Language context type definition
 */
interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

/**
 * Language provider component that manages application language state.
 * Persists language preference in localStorage and loads it on mount.
 * 
 * @param children - Child components
 * @param defaultLanguage - Default language if none is stored (defaults to "fr")
 */
export function LanguageProvider({
  children,
  defaultLanguage = "fr",
}: {
  children: React.ReactNode
  defaultLanguage?: Language
}) {
  const [language, setLanguageState] = useState<Language>(defaultLanguage)
  const [mounted, setMounted] = useState(false)

  /**
   * Loads language preference from localStorage on mount.
   * Validates that the stored language is a supported language.
   */
  useEffect(() => {
    startTransition(() => {
      const stored = localStorage.getItem("language") as Language | null
      if (stored && (stored === "fr" || stored === "en" || stored === "zh" || stored === "ru" || stored === "es" || stored === "pt")) {
        setLanguageState(stored)
      }
      setMounted(true)
    })
  }, [])

  /**
   * Updates the language state and persists it to localStorage.
   */
  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

/**
 * Hook to access the language context.
 * Must be used within a LanguageProvider.
 * 
 * @returns Language context with current language and setter function
 * @throws Error if used outside LanguageProvider
 */
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

