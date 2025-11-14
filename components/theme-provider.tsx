"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

/**
 * Theme provider wrapper component.
 * Provides theme context (light/dark mode) to the application.
 * 
 * @param children - Child components
 * @param props - Props passed to next-themes ThemeProvider
 */
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}

