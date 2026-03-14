import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-lg border-b border-sage-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary-700">
            <Leaf className="w-8 h-8" />
            <span className="text-2xl font-bold tracking-tight">AgroSense AI</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-sage-600">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-primary-600 transition-colors">Testimonials</a>
            <a href="#about" className="hover:text-primary-600 transition-colors">About</a>
          </nav>

          <div className="flex items-center gap-4">
            <NavLink to="/login" className="text-sm font-medium text-sage-600 hover:text-primary-600">Login</NavLink>
            <Button size="sm">Get Started</Button>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {children}
      </main>

      <footer className="bg-sage-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 text-primary-400 mb-6">
              <Leaf className="w-8 h-8" />
              <span className="text-2xl font-bold tracking-tight font-display">AgroSense AI</span>
            </div>
            <p className="text-sage-300 max-w-sm mb-8">
              Empowering the next generation of farmers with AI-driven insights, marketplace transparency, and seamless logistics.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sage-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Marketplace</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Advisor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Logistics</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sage-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-sage-800 text-sage-500 text-xs text-center">
          © 2026 AgroSense AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
