import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Truck, 
  HeartPulse,
  MessageSquareQuote
} from 'lucide-react';
import { clsx } from 'clsx';

const mobileNavItems = [
  { name: 'Home', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Health', href: '/health', icon: HeartPulse },
  { name: 'AI', href: '/ai', icon: MessageSquareQuote },
  { name: 'Market', href: '/marketplace', icon: ShoppingBag },
  { name: 'Logistics', href: '/transport', icon: Truck },
];

export default function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-sage-100 px-6 py-3 z-50 flex justify-between items-center safe-area-inset-bottom">
      {mobileNavItems.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          className={({ isActive }) =>
            clsx(
              'flex flex-col items-center gap-1 transition-all duration-200',
              isActive ? 'text-primary-600 scale-110' : 'text-sage-400'
            )
          }
        >
          <item.icon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{item.name}</span>
        </NavLink>
      ))}
    </nav>
  );
}
