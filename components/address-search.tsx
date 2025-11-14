"use client"

import { useState, useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/translations"

/**
 * Geocoding feature structure from Photon API
 */
interface GeocodingFeature {
  id: string
  place_name: string
  center: [number, number] // [longitude, latitude]
  geometry: {
    type: string
    coordinates: [number, number]
  }
}

/**
 * Action type for address selection
 */
type AddressAction = 'select' | 'recenter' | 'clear'

/**
 * Props for AddressSearch component
 */
interface AddressSearchProps {
  onAddressSelect: (coordinates: { longitude: number; latitude: number } | null, action: AddressAction) => void
}

/**
 * Address search component with autocomplete suggestions.
 * Uses Photon geocoding API to search for addresses within Paris city limits.
 * Supports keyboard navigation and debounced search queries.
 * 
 * @param onAddressSelect - Callback when an address is selected
 */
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
  // Track when we're selecting an address to prevent refetch during selection
  const isSelectingRef = useRef(false)
  // For canceling previous geocoding requests
  const abortControllerRef = useRef<AbortController | null>(null)

  /**
   * Normalizes a string for comparison by removing accents, converting to lowercase,
   * and removing extra whitespace.
   * 
   * @param str - String to normalize
   * @returns Normalized string
   */
  const normalizeString = (str: string): string => {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove accents
      .replace(/\s+/g, ' ')
      .trim()
  }

  /**
   * Calculates relevance score for a geocoding result based on how well it matches the query.
   * Higher scores indicate better matches.
   * 
   * @param query - User's search query (normalized)
   * @param properties - Address properties from geocoding API
   * @param formattedName - Formatted address string
   * @returns Relevance score (0-100)
   */
  const calculateRelevanceScore = (
    query: string,
    properties: any,
    formattedName: string
  ): number => {
    const normalizedQuery = normalizeString(query)
    const normalizedName = normalizeString(formattedName)
    const normalizedStreet = normalizeString(properties.street || '')
    const normalizedCity = normalizeString(properties.city || '')
    const normalizedDistrict = normalizeString(properties.district || '')
    const normalizedPostcode = properties.postcode || ''
    const houseNumber = properties.housenumber || ''
    
    // Split query into words for multi-word matching
    const queryWords = normalizedQuery.split(/\s+/).filter(w => w.length > 0)
    const allWordsMatch = (text: string) => {
      return queryWords.every(word => text.includes(word))
    }
    
    let score = 0
    
    // Exact match in formatted name (highest priority)
    if (normalizedName === normalizedQuery) {
      score += 50
    } else if (normalizedName.startsWith(normalizedQuery)) {
      score += 40
    } else if (normalizedName.includes(normalizedQuery)) {
      score += 30
    } else if (allWordsMatch(normalizedName)) {
      // All query words appear in the name (multi-word match)
      score += 25
    }
    
    // Exact match in street name (very high priority)
    if (normalizedStreet === normalizedQuery) {
      score += 45
    } else if (normalizedStreet.startsWith(normalizedQuery)) {
      score += 35
    } else if (normalizedStreet.includes(normalizedQuery)) {
      score += 25
    } else if (allWordsMatch(normalizedStreet)) {
      // All query words appear in the street name
      score += 20
    }
    
    // House number match (if query contains numbers)
    const queryNumbers = query.replace(/\D/g, '')
    if (queryNumbers && houseNumber && houseNumber.includes(queryNumbers)) {
      score += 20
    }
    
    // Postcode match (if query looks like a postcode)
    if (/^\d{5}$/.test(query.trim()) && normalizedPostcode === query.trim()) {
      score += 30
    } else if (normalizedPostcode.startsWith(query.trim())) {
      score += 15
    }
    
    // District match
    if (normalizedDistrict.includes(normalizedQuery)) {
      score += 15
    } else if (allWordsMatch(normalizedDistrict)) {
      score += 10
    }
    
    // City match (lower priority since we're in Paris)
    if (normalizedCity.includes(normalizedQuery) && normalizedCity !== 'paris') {
      score += 10
    }
    
    // Bonus for having street + house number (more specific address)
    if (properties.street && properties.housenumber) {
      score += 5
    }
    
    // Bonus for Paris postcode
    if (normalizedPostcode.startsWith('75')) {
      score += 3
    }
    
    // Penalty for very long names (less specific)
    if (formattedName.length > 50) {
      score -= 5
    }
    
    return Math.max(0, Math.min(100, score))
  }

  /**
   * Formats address properties into a concise, readable string.
   * Prioritizes street name and number, then city/district, then postcode.
   * 
   * @param properties - Address properties from geocoding API
   * @returns Formatted address string
   */
  const formatAddress = (properties: any): string => {
    const parts: string[] = []
    
    // For streets: show street name + house number if available
    if (properties.street) {
      if (properties.housenumber) {
        parts.push(`${properties.housenumber} ${properties.street}`)
      } else {
        parts.push(properties.street)
      }
    }
    
    // For places/POIs: show name first
    if (properties.name && !properties.street) {
      parts.push(properties.name)
    }
    
    // Add city/district - only if different from Paris
    if (properties.city && properties.city.toLowerCase() !== 'paris') {
      parts.push(properties.city)
    } else if (properties.district && !properties.city) {
      parts.push(properties.district)
    }
    
    // Add postcode for Paris addresses (75xxx)
    if (properties.postcode && properties.postcode.startsWith('75')) {
      // Only add if we don't have much context yet
      if (parts.length === 1) {
        parts.push(properties.postcode)
      }
    }
    
    // Fallback: use name if available
    if (parts.length === 0) {
      if (properties.name) {
        return properties.name
      }
      // Last resort: use the raw properties
      return properties.street || properties.city || 'Adresse'
    }
    
    return parts.join(', ')
  }

  /**
   * Fetches address suggestions from Photon geocoding API.
   * Uses debouncing (250ms) and request cancellation to optimize performance.
   * Strictly limited to Paris city limits (not suburbs).
   */
  useEffect(() => {
    // Don't fetch if we're currently selecting an address
    if (isSelectingRef.current) {
      return
    }

    // Don't fetch if query is empty or too short (minimum 2 characters)
    if (!query.trim() || query.trim().length < 2) {
      setSuggestions([])
      setIsOpen(false)
      return
    }

    // Cancel previous request if it exists
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    const timeoutId = setTimeout(async () => {
      // Create new AbortController for this request
      const abortController = new AbortController()
      abortControllerRef.current = abortController

      try {
        // Using Photon API - free geocoding service, faster than Nominatim
        // Strictly limited to Paris city limits only (not suburbs)
        // bbox format: minLon,minLat,maxLon,maxLat (Paris city bounds)
        // Increased limit to get more candidates for better ranking
        const response = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=20&bbox=2.2241,48.8156,2.4699,48.9022&lang=fr`,
          { signal: abortController.signal }
        )

        // Check if request was aborted
        if (abortController.signal.aborted) {
          return
        }

        if (response.ok) {
          const data = await response.json()
          
          // Transform Photon response to match our interface with relevance scoring
          const featuresWithScores: Array<GeocodingFeature & { relevanceScore: number }> = (data.features || [])
            .filter((item: any) => {
              const coords = item.geometry?.coordinates
              if (!coords || coords.length < 2) return false
              
              const lon = coords[0]
              const lat = coords[1]
              const props = item.properties || {}
              
              // Strict Paris city limits (not metropolitan area)
              const withinBounds = lon >= 2.2241 && lon <= 2.4699 && lat >= 48.8156 && lat <= 48.9022
              
              if (!withinBounds) return false
              
              // Additional filtering: prefer results with Paris postcode (75xxx) or city name
              const postcode = props.postcode || ''
              const city = (props.city || '').toLowerCase()
              const name = (props.name || '').toLowerCase()
              
              // Accept if:
              // 1. Has Paris postcode (75xxx)
              // 2. City name contains "paris"
              // 3. Name contains "paris" (for landmarks)
              // 4. Or it's a street/address (which should be in Paris if within bounds)
              const isParisPostcode = postcode.startsWith('75')
              const isParisCity = city.includes('paris')
              const isParisName = name.includes('paris')
              const isStreet = props.street || props.housenumber
              
              return isParisPostcode || isParisCity || isParisName || isStreet
            })
            .map((item: any, index: number) => {
              const coords = item.geometry?.coordinates || []
              const props = item.properties || {}
              const formattedName = formatAddress(props)
              
              // Calculate relevance score based on query match
              const relevanceScore = calculateRelevanceScore(query, props, formattedName)
              
              // Create unique ID using multiple properties + index to avoid duplicates
              const osmId = props.osm_id || ''
              const osmType = props.osm_type || ''
              const lon = coords[0]?.toFixed(6) || ''
              const lat = coords[1]?.toFixed(6) || ''
              const uniqueId = `photon-${osmId}-${osmType}-${lon}-${lat}-${index}`
              
              return {
                id: uniqueId,
                place_name: formattedName || props.name || 'Adresse',
                center: [parseFloat(coords[0]), parseFloat(coords[1])] as [number, number],
                geometry: {
                  type: 'Point',
                  coordinates: [parseFloat(coords[0]), parseFloat(coords[1])] as [number, number],
                },
                relevanceScore,
              }
            })
          
          // Sort by relevance score (highest first), then limit to top 8 results
          const sortedFeatures = featuresWithScores
            .sort((a, b) => b.relevanceScore - a.relevanceScore)
            .slice(0, 8)
            .map(({ relevanceScore, ...feature }) => feature) // Remove relevanceScore from final result
          
          // Only update if request wasn't aborted
          if (!abortController.signal.aborted) {
            setSuggestions(sortedFeatures)
            setIsOpen(sortedFeatures.length > 0)
          }
        }
      } catch (error: any) {
        // Ignore abort errors
        if (error.name === 'AbortError') {
          return
        }
        console.error("Error fetching address suggestions:", error)
        if (!abortController.signal.aborted) {
          setSuggestions([])
          setIsOpen(false)
        }
      }
    }, 250) // Reduced debounce for faster response

    return () => {
      clearTimeout(timeoutId)
      // Cancel request if component unmounts or query changes
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [query])

  /**
   * Handles keyboard navigation in the address suggestions dropdown.
   * Supports arrow keys for navigation and Enter/Escape for selection/closing.
   */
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

  /**
   * Handles address selection from suggestions.
   * Updates state and calls the onAddressSelect callback.
   */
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
    onAddressSelect(coordinates, 'select')
    // Reset flag after a short delay to allow state updates to complete
    setTimeout(() => {
      isSelectingRef.current = false
    }, 100)
  }

  /**
   * Clears the selected address and resets the search input.
   */
  const handleClear = (e?: React.MouseEvent) => {
    // Prevent event from bubbling up to avoid triggering click-outside handlers
    if (e) {
      e.stopPropagation()
      e.preventDefault()
    }
    isSelectingRef.current = false
    setQuery("")
    setSelectedAddress(null)
    setSelectedCoordinates(null)
    setIsOpen(false)
    setSelectedIndex(-1)
    onAddressSelect(null, 'clear')
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  /**
   * Recenters the map on the currently selected address.
   */
  const handleRecenter = () => {
    if (selectedCoordinates) {
      // Create a new object to ensure React detects the change
      onAddressSelect({
        longitude: selectedCoordinates.longitude,
        latitude: selectedCoordinates.latitude,
      }, 'recenter')
    }
  }

  /**
   * Closes the dropdown when clicking outside the component.
   */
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
            if (!newValue.trim()) {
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
          {suggestions.map((feature, index) => {
            // Split address into main part and secondary part for better display
            const addressParts = feature.place_name.split(', ')
            const mainAddress = addressParts[0]
            const secondaryInfo = addressParts.slice(1).join(', ')
            
            return (
              <button
                key={feature.id}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault()
                  handleSelect(feature)
                }}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-accent focus:bg-accent focus:outline-none transition-colors ${
                  index === selectedIndex ? "bg-accent" : ""
                }`}
              >
                <div className="font-medium text-foreground">{mainAddress}</div>
                {secondaryInfo && (
                  <div className="text-xs text-muted-foreground mt-0.5 truncate">{secondaryInfo}</div>
                )}
              </button>
            )
          })}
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
              data-prevent-sidebar-close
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

