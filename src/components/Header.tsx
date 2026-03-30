import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Opportunities', href: '/opportunities' },
    { name: 'SPV Structure', href: '/spv-structure' },
    { name: 'Investor Process', href: '/investor-process' },
    { name: 'Insights', href: '/insights' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center group">
            <Logo size="md" />
          </Link>

          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  location.pathname === item.href
                    ? 'text-accent bg-accent/10'
                    : 'text-slate-700 hover:text-primary hover:bg-slate-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <button
              onClick={() => navigate('/apply')}
              className="ml-4 bg-accent hover:bg-accent-light text-white font-semibold px-6 py-2 rounded-lg transition-all shadow-md hover:shadow-lg"
            >
              Open Account
            </button>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => navigate('/apply')}
              className="bg-accent hover:bg-accent-light text-white font-semibold px-4 py-2 rounded-lg transition-all text-sm"
            >
              Open Account
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-700 hover:text-primary p-2 rounded-lg hover:bg-slate-50 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                    location.pathname === item.href
                      ? 'text-accent bg-accent/10'
                      : 'text-slate-700 hover:text-primary hover:bg-slate-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
