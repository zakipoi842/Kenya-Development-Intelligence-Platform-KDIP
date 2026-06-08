import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDashboardsOpen, setIsDashboardsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const dashboardRef = useRef(null)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
        setIsDashboardsOpen(false)
      }
    }

    const handleClickOutside = (event) => {
      if (dashboardRef.current && !dashboardRef.current.contains(event.target)) {
        setIsDashboardsOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`)
    }
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'Map', href: '/map' },
    { name: 'Reports', href: '/reports' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  const dashboardCategories = [
    {
      title: 'STRATEGIC',
      links: [
        { name: 'National Development Index', href: '/dashboard/national-index' },
        { name: 'SDG Progress Tracker', href: '/dashboard/sdg-tracker' },
        { name: 'Vision 2030 Monitor', href: '/dashboard/vision-2030' },
        { name: 'Aid & Investment Flow', href: '/dashboard/aid-flow' },
      ],
    },
    {
      title: 'COUNTY INTELLIGENCE',
      links: [
        { name: 'County Performance Dashboard', href: '/dashboard/county-performance' },
        { name: 'Water & Sanitation by County', href: '/dashboard/water-sanitation' },
        { name: 'Infrastructure Completion Rates', href: '/dashboard/infrastructure' },
        { name: 'Education & Health Access', href: '/dashboard/education-health' },
      ],
    },
    {
      title: 'SECTORAL',
      links: [
        { name: 'Agriculture & Food Security', href: '/dashboard/agriculture' },
        { name: 'Urban Development & Housing', href: '/dashboard/urban-development' },
        { name: 'Energy & Green Transition', href: '/dashboard/energy' },
        { name: 'Gender & Social Inclusion', href: '/dashboard/gender-inclusion' },
      ],
    },
    {
      title: 'ECONOMIC & FINANCE',
      links: [
        { name: 'Budget Transparency Portal', href: '/dashboard/budget' },
        { name: 'GDP & Economic Indicators', href: '/dashboard/gdp' },
        { name: 'Project Procurement Tracker', href: '/dashboard/procurement' },
        { name: 'Public Debt & Fiscal Health', href: '/dashboard/debt' },
      ],
    },
  ]

  return (
    <>
      {/* Spacer for fixed navbar */}
      <div className="h-32"></div>
      
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-3">
            {/* Logo Section - Top Row - Pushed more to the left */}
            <div className="flex items-center justify-between">
              {/* Logo Area - Moved left with negative margin */}
              <Link to="/" className="flex-shrink-0 -ml-4">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    {/* Logo Image - CHANGE THIS PATH TO YOUR IMAGE */}
                    <img 
                      src="data:image/jpeg;base64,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" 
                      alt=""
                      className="w-10 h-10 object-contain rounded-sm"
                    />
                    <h1 className="text-2xl font-bold text-gray-900">KDIP</h1>
                    <span className="text-[10px] font-bold text-gray-500 tracking-wide">KENYA DEVELOPMENT</span>
                    <div className="flex" style={{ marginTop: '8px' }}></div>
                  </div>
                  {/* INTELLIGENCE PLATFORM - moved up with marginTop: '-8px' and same indentation as KENYA DEVELOPMENT */}
                  <div className="flex" style={{ marginTop: '-8px' }}>
                    <div style={{ width: '106px' }}></div>
                    <div style={{ width: '6px' }}></div>
                    <span className="text-[10px] font-bold text-gray-500 tracking-wide">INTELLIGENCE PLATFORM</span>
                  </div>
                </div>
              </Link>

              {/* Desktop Navigation - Right Side - More compact */}
              <div className="hidden lg:flex items-center gap-6">
                {/* Navigation Links - Reduced gap */}
                <div className="flex items-center gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.href}
                      className={`text-sm font-medium transition-colors whitespace-nowrap ${
                        location.pathname === link.href
                          ? 'text-green-600'
                          : 'text-gray-700 hover:text-green-600'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}

                  {/* Dashboards Dropdown */}
                  <div className="relative" ref={dashboardRef}>
                    <button
                      onClick={() => setIsDashboardsOpen(!isDashboardsOpen)}
                      className={`text-sm font-medium transition-colors inline-flex items-center gap-1 whitespace-nowrap ${
                        isDashboardsOpen || location.pathname.includes('/dashboard')
                          ? 'text-green-600'
                          : 'text-gray-700 hover:text-green-600'
                      }`}
                    >
                      Dashboards
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isDashboardsOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Mega Dropdown */}
                    {isDashboardsOpen && (
                      <div className="absolute right-0 mt-3 w-[800px] bg-white rounded-xl shadow-2xl border border-gray-200 z-50">
                        <div className="grid grid-cols-4 gap-6 p-6">
                          {dashboardCategories.map((category) => (
                            <div key={category.title}>
                              <h4 className="text-xs font-bold text-gray-400 mb-3 tracking-wider">
                                {category.title}
                              </h4>
                              <ul className="space-y-2">
                                {category.links.map((link) => (
                                  <li key={link.name}>
                                    <Link
                                      to={link.href}
                                      onClick={() => setIsDashboardsOpen(false)}
                                      className="text-sm text-gray-700 hover:text-green-600 transition block"
                                    >
                                      {link.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-gray-100 px-6 py-3 flex justify-between items-center">
                          <span className="text-xs text-gray-400">Live data updated daily • Q2 2026</span>
                          <Link
                            to="/dashboard"
                            onClick={() => setIsDashboardsOpen(false)}
                            className="text-xs font-semibold text-green-600 hover:underline"
                          >
                            View All Dashboards →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Search Bar - Smaller width */}
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyPress={handleSearch}
                    placeholder="Search projects, counties..."
                    className="w-56 pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  />
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>

                {/* Login & Register Buttons - More compact */}
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors whitespace-nowrap"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-3 py-1.5 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md transition-colors whitespace-nowrap"
                  >
                    Register
                  </Link>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="lg:hidden mt-4 pt-4 border-t border-gray-200">
                <div className="flex flex-col space-y-3">
                  {/* Search */}
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyPress={handleSearch}
                      placeholder="Search projects, counties..."
                      className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-md"
                    />
                    <svg
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>

                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md"
                    >
                      {link.name}
                    </Link>
                  ))}

                  {/* Mobile Dashboards */}
                  <div>
                    <button
                      onClick={() => setIsDashboardsOpen(!isDashboardsOpen)}
                      className="w-full flex justify-between items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md"
                    >
                      <span>Dashboards</span>
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isDashboardsOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {isDashboardsOpen && (
                      <div className="ml-4 mt-2 space-y-4">
                        {dashboardCategories.map((category) => (
                          <div key={category.title}>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3">
                              {category.title}
                            </p>
                            <div className="ml-4 mt-1 space-y-1">
                              {category.links.map((link) => (
                                <Link
                                  key={link.name}
                                  to={link.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="block px-3 py-1.5 text-sm text-gray-600 hover:text-green-600"
                                >
                                  {link.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex-1 text-center px-4 py-2 text-sm font-medium text-green-600 border border-green-600 rounded-md"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex-1 text-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md"
                    >
                      Register
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  )
}