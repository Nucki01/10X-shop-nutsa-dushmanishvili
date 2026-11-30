interface PaginationProps {
  page: number
  totalPages: number
  onChange: (newPage: number) => void
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div className="flex items-center justify-center gap-2 pt-4">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="px-3.5 py-2 text-xs uppercase tracking-wider font-medium border border-stone-200 bg-white text-velvety-ink hover:bg-velvety-mist disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
      >
        ‹ Prev
      </button>

      {pages.map((pageNumber) => {
        const isActive = pageNumber === page
        return (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onChange(pageNumber)}
            className={`w-9 h-9 text-xs font-semibold cursor-pointer transition-colors ${
              isActive
                ? 'bg-velvety-green text-white'
                : 'bg-white border border-stone-200 text-velvety-ink hover:bg-velvety-mist'
            }`}
          >
            {pageNumber}
          </button>
        )
      })}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className="px-3.5 py-2 text-xs uppercase tracking-wider font-medium border border-stone-200 bg-white text-velvety-ink hover:bg-velvety-mist disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
      >
        Next ›
      </button>
    </div>
  )
}
