import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Briefcase, FolderGit, FileText, Mail, Github, Linkedin, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navLinks = [
    { path: '/', name: 'Academic', icon: GraduationCap },
    { path: '/professional', name: 'Professional', icon: Briefcase },
    { path: '/projects', name: 'Projects', icon: FolderGit },
    { path: '/resume', name: 'Resume', icon: FileText },
    { path: '/contact', name: 'Contact', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white shadow-lg z-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Julius Laggah
          </Link>
          
          {/* Desktop Navigation - hidden on mobile */}
          <div className="hidden md:flex gap-4 lg:gap-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 transition-all duration-200 ${
                    isActive 
                      ? 'text-emerald-600 border-b-2 border-emerald-600 pb-1' 
                      : 'text-gray-600 hover:text-emerald-600 pb-1'
                  }`}
                >
                  <Icon size={18} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>
          
          {/* Social Icons + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex gap-3">
              <a href="https://github.com/juliuslaggah" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 transition-colors">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/juliuslaggah" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-emerald-600 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
            
            {/* Mobile menu button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-600">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-100">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-3 py-3 px-2 rounded-lg transition-all ${
                    isActive 
                      ? 'text-emerald-600 bg-emerald-50' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
            <div className="flex gap-4 pt-3 mt-2 border-t border-gray-100">
              <a href="https://github.com/juliuslaggah" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-emerald-600">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

