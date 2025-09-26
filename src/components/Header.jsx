import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, LogOut, Menu, X } from 'lucide-react'

const Header = ({ user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const navigate = useNavigate()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen)
  }

  const handleLogout = () => {
    onLogout()
    setIsUserMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="fixed w-full top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-700 ring-4 ring-blue-500/20 flex items-center justify-center mr-2">
              <span className="text-white font-bold">C</span>
            </div>
            <span className="text-xl font-semibold text-white">Class Connect</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-200 hover:text-white transition-colors">Home</Link>
            {user && (
              <>
                <Link to="/matching" className="text-gray-200 hover:text-white transition-colors">Find Matches</Link>
                <Link to="/study-groups" className="text-gray-200 hover:text-white transition-colors">Study Groups</Link>
              </>
            )}
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={toggleUserMenu}
                  className="flex items-center space-x-2 text-gray-200 hover:text-white transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-700 flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span>{user.name}</span>
                </button>
                
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 py-2">
                    <Link
                      to="/onboarding"
                      className="block px-4 py-2 text-gray-200 hover:text-white hover:bg-white/10"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      Profile Setup
                    </Link>
                    <Link
                      to="/matching"
                      className="block px-4 py-2 text-gray-200 hover:text-white hover:bg-white/10"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      Find Matches
                    </Link>
                    <Link
                      to="/study-groups"
                      className="block px-4 py-2 text-gray-200 hover:text-white hover:bg-white/10"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      Study Groups
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-gray-200 hover:text-white hover:bg-white/10"
                    >
                      <LogOut className="w-4 h-4 inline mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex space-x-3">
                <Link to="/login" className="text-gray-200 hover:text-white transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="bg-gradient-to-r from-blue-500 to-purple-700 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-200 hover:text-white focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/10 rounded-xl border border-white/10">
              <Link to="/" className="block px-3 py-2 text-gray-100 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              {user ? (
                <>
                  <Link to="/matching" className="block px-3 py-2 text-gray-100 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                    Find Matches
                  </Link>
                  <Link to="/study-groups" className="block px-3 py-2 text-gray-100 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                    Study Groups
                  </Link>
                  <Link to="/onboarding" className="block px-3 py-2 text-gray-100 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                    Profile Setup
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 text-gray-100 hover:text-white"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block px-3 py-2 text-gray-100 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                    Login
                  </Link>
                  <Link to="/signup" className="block px-3 py-2 text-gray-100 hover:text-white" onClick={() => setIsMenuOpen(false)}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
