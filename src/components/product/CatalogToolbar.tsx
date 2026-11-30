import { useEffect, useRef, useState } from 'react'

export type SortOption =
  | ''
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'title-asc'

interface CatalogToolbarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  sortBy: SortOption
  onSortChange: (value: SortOption) => void
  resultCount: number
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: '', label: 'Default' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating-desc', label: 'Rating: high to low' },
  { value: 'title-asc', label: 'Name A→Z' },
]

// Search input, custom-styled sort dropdown, and active product count bar for the catalog.
export function CatalogToolbar({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  resultCount,
}: CatalogToolbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  const activeLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || 'Default'

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className="bg-white border border-stone-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex-1 max-w-md">
        <label htmlFor="catalog-search" className="sr-only">
          Search products
        </label>
        <input
          id="catalog-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search vegan products (e.g. serum, shampoo, cream)..."
          className="w-full border border-stone-300 bg-velvety-cream/50 px-3.5 py-2 text-sm focus:outline-2 focus:outline-velvety-green"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
        <span className="text-xs uppercase tracking-wider text-stone-600">
          Showing {resultCount} {resultCount === 1 ? 'product' : 'products'}
        </span>

        {/* Custom Velvety Sort Dropdown (styled identically across mobile, tablet, and desktop) */}
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-stone-600">
            Sort by:
          </span>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="min-w-44 border border-stone-300 bg-velvety-cream/50 px-3 py-2 text-xs sm:text-sm text-velvety-ink flex items-center justify-between gap-2 focus:outline-2 focus:outline-velvety-green cursor-pointer transition-colors"
            >
              <span>{activeLabel}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className={`w-4 h-4 text-stone-600 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              >
                <path
                  fillRule="evenodd"
                  d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {isOpen && (
              <ul
                role="listbox"
                aria-label="Sort products"
                className="absolute right-0 mt-1 w-48 bg-white border border-stone-200 shadow-lg z-30 py-1"
              >
                {SORT_OPTIONS.map((option) => {
                  const isSelected = option.value === sortBy
                  return (
                    <li key={option.value || 'default'}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onSortChange(option.value)
                          setIsOpen(false)
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm cursor-pointer transition-colors flex items-center justify-between ${
                          isSelected
                            ? 'bg-velvety-green text-white font-medium'
                            : 'text-velvety-ink hover:bg-velvety-mist'
                        }`}
                      >
                        <span>{option.label}</span>
                        {isSelected && <span className="text-xs">✓</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
