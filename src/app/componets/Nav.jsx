import React from 'react'

export const Nav = () => {
  return (
    <nav className="flex items-center justify-between px-80 py-9 border-b border-gray-200">
      <div className="text-lg font-bold text-white">FootLive</div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-100 px-2 py-1 rounded-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="search"
            placeholder="Search..."
            aria-label="Search"
            className="bg-transparent outline-none border-none w-56 md:w-64 placeholder-gray-500 text-sm"
          />
        </div>
        <div className="font-semibold text-white">News</div>

        <button aria-label="Settings" title="Settings" className="bg-transparent border-0 p-1 cursor-pointer text-white hover:text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06A2 2 0 1 1 2.28 18.9l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09c.7 0 1.3-.39 1.51-1A1.65 1.65 0 0 0 3.73 9.4l-.06-.06A2 2 0 1 1 6.5 6.5l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V5a2 2 0 1 1 4 0v.09c0 .7.39 1.3 1 1.51.58.23 1.24.08 1.82-.33l.06-.06A2 2 0 1 1 21.72 5.1l-.06.06a1.65 1.65 0 0 0-.33 1.82v0c.23.58.08 1.24-.33 1.82-.21.21-1.21.36-1.51 1V12c.3.64 1.3.79 1.51 1 .41.58.56 1.24.33 1.82z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </button>
      </div>
    </nav>
  )
}
