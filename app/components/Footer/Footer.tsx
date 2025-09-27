import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-secondary-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Army Proxy</h3>
            <p className="text-secondary-300 text-sm leading-relaxed">
              A modern proxy solution for military applications. 
              Secure, reliable, and built for performance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/" 
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-secondary-300 hover:text-white transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="text-secondary-300 text-sm space-y-2">
              <p>Email: info@armyproxy.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: Military Base, USA</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-700 mt-8 pt-6 text-center">
          <p className="text-secondary-400 text-sm">
            © 2024 Army Proxy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
