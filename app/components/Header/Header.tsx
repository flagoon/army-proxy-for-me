import { Link } from "react-router";

export default function Header() {
  return (
    <header className="bg-primary-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-2">
            <Link to="/" className="text-2xl font-bold hover:text-primary-200 transition-colors">
              Army Proxy
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-6">
            <Link 
              to="/" 
              className="hover:text-primary-200 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="hover:text-primary-200 transition-colors font-medium"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="hover:text-primary-200 transition-colors font-medium"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden text-white hover:text-primary-200 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
