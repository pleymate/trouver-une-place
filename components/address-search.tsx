"use client"

import { useState, useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/translations"

interface GeocodingFeature {
  id: string
  place_name: string
  center: [number, number] // [longitude, latitude]
  geometry: {
    type: string
    coordinates: [number, number]
  }
}

interface GeocodingResponse {
  features: GeocodingFeature[]
}

interface AddressSearchProps {
  onAddressSelect: (coordinates: { longitude: number; latitude: number } | null) => void
}

export function AddressSearch({ onAddressSelect }: AddressSearchProps) {
  const { language } = useLanguage()
  const t = translations[language]
  const [query, setQuery] = useState("")
  const [suggestions, setSuggestions] = useState<GeocodingFeature[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null)
  const [selectedCoordinates, setSelectedCoordinates] = useState<{ longitude: number; latitude: number } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const isSelectingRef = useRef(false) // Track when we're selecting an address to prevent refetch

  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || ""

  // Fetch suggestions from Mapbox Geocoding API
  useEffect(() => {
    // Don't fetch if we're currently selecting an address
    if (isSelectingRef.current) {
      return
    }

    // Don't fetch if query is empty or token is missing
    if (!query.trim() || !mapboxToken) {
      return
    }

    const timeoutId = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${mapboxToken}&limit=5&proximity=2.3522,48.8566&country=fr`
        )

        if (response.ok) {
          const data: GeocodingResponse = await response.json()
          setSuggestions(data.features)
          setIsOpen(data.features.length > 0)
        }
      } catch (error) {
        console.error("Error fetching address suggestions:", error)
        setSuggestions([])
        setIsOpen(false)
      }
    }, 300) // Debounce for 300ms

    return () => clearTimeout(timeoutId)
  }, [query, mapboxToken])

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) return

    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      )
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1))
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault()
      handleSelect(suggestions[selectedIndex])
    } else if (e.key === "Escape") {
      setIsOpen(false)
      setSelectedIndex(-1)
      if (inputRef.current) {
        inputRef.current.blur()
      }
    }
  }

  const handleSelect = (feature: GeocodingFeature) => {
    const coordinates = {
      longitude: feature.center[0],
      latitude: feature.center[1],
    }
    // Set flag to prevent useEffect from fetching suggestions
    isSelectingRef.current = true
    setQuery(feature.place_name)
    setSelectedAddress(feature.place_name)
    setSelectedCoordinates(coordinates)
    setSuggestions([])
    setIsOpen(false)
    setSelectedIndex(-1)
    // Blur the input to unfocus it
    if (inputRef.current) {
      inputRef.current.blur()
    }
    onAddressSelect(coordinates)
    // Reset flag after a short delay to allow state updates to complete
    setTimeout(() => {
      isSelectingRef.current = false
    }, 100)
  }

  const handleClear = () => {
    isSelectingRef.current = false // Reset flag when clearing
    setQuery("")
    setSelectedAddress(null)
    setSelectedCoordinates(null)
    setIsOpen(false)
    setSelectedIndex(-1)
    onAddressSelect(null)
    // Focus the input after clearing
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const handleRecenter = () => {
    if (selectedCoordinates) {
      // Create a new object to ensure React detects the change
      onAddressSelect({
        longitude: selectedCoordinates.longitude,
        latitude: selectedCoordinates.latitude,
      })
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
        setSelectedIndex(-1)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={t.addressSearch.placeholder}
          value={query}
          onChange={(e) => {
            const newValue = e.target.value
            setQuery(newValue)
            setSelectedIndex(-1)
            // Clear suggestions if query is empty
            if (!newValue.trim() || !mapboxToken) {
              setSuggestions([])
              setIsOpen(false)
            }
            // Clear selected address when user starts typing
            if (selectedAddress) {
              setSelectedAddress(null)
              setSelectedCoordinates(null)
            }
            // Reset selecting flag when user types
            isSelectingRef.current = false
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (suggestions.length > 0) {
              setIsOpen(true)
            }
          }}
          className="pl-9"
        />
      </div>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-md shadow-lg max-h-60 overflow-auto">
          {suggestions.map((feature, index) => (
            <button
              key={feature.id}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault()
                handleSelect(feature)
              }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-accent focus:bg-accent focus:outline-none transition-colors ${
                index === selectedIndex ? "bg-accent" : ""
              }`}
            >
              <div className="font-medium">{feature.place_name}</div>
            </button>
          ))}
        </div>
      )}

      {selectedAddress && (
        <div className="mt-3 space-y-2">
          <div className="px-1">
            <p className="text-xs text-muted-foreground mb-1">{t.addressSearch.selectedAddress}</p>
            <p className="text-sm font-medium text-foreground break-words">{selectedAddress}</p>
          </div>
          <div className="flex items-center gap-2 px-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleRecenter}
              className="h-7 text-xs flex-1"
            >
              {t.addressSearch.recenter}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClear}
              className="h-7 text-xs flex-1"
            >
              {t.addressSearch.clear}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

