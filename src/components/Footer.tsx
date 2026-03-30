import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Logo size="md" className="mb-4" />
            <p className="text-gray-400 text-sm">
              Private market access for sophisticated investors
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-gray-400 hover:text-accent transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Investors</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/opportunities" className="text-gray-400 hover:text-accent transition-colors">
                  Opportunities
                </Link>
              </li>
              <li>
                <Link to="/spv-structure" className="text-gray-400 hover:text-accent transition-colors">
                  SPV Structure
                </Link>
              </li>
              <li>
                <Link to="/investor-process" className="text-gray-400 hover:text-accent transition-colors">
                  Investor Process
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/insights" className="text-gray-400 hover:text-accent transition-colors">
                  Insights
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="bg-primary-light rounded-lg p-6 mb-6">
            <h4 className="font-semibold mb-3 text-accent">Important Disclaimer</h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              Private market investments involve significant risk including potential loss of capital and illiquidity.
              Past performance is not indicative of future results. Nothing on this website constitutes an offer to
              sell securities. Opportunities are only provided via formal documentation to eligible investors.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2026 5Cap. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Level 17, 1 Market Street, Sydney NSW 2000, Australia</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
