import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <img 
              src="/logo.png" 
              alt="YM Professional Cleaners" 
              className="h-16 w-auto mb-4"
            />
            <p className="text-gray-300 mb-4">
              Professional cleaning services for businesses and homes. 
              Your satisfaction is our priority.
            </p>
            <p className="text-sm text-gray-400">
              Licensed & Insured
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Owner: Yessika Martinez</p>
                  <a href="tel:848-203-2488" className="text-gray-300 hover:text-accent transition-colors">
                    848-203-2488
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Operation Assistant</p>
                  <a href="tel:732-682-1307" className="text-gray-300 hover:text-accent transition-colors">
                    732-682-1307
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                <a 
                  href="mailto:ymprofessionalcleaningsc@gmail.com" 
                  className="text-gray-300 hover:text-accent transition-colors break-all"
                >
                  ymprofessionalcleaningsc@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} YM Professional Cleaners. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
