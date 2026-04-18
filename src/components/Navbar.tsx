import { Sun } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold text-gray-900 tracking-tight">
            Intenify<span className="text-primary">.</span>
          </div>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Internships</a>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">About Us</a>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Contact Us</a>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
            <Sun size={20} />
          </button>
          <button className="px-6 py-2 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark shadow-lg shadow-primary/20 transition-all active:scale-95 cursor-pointer">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}
