import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Truck, 
  CloudSun, 
  MessageSquareQuote, 
  Package,
  Wallet,
  User, 
  Users,
  Settings,
  Leaf,
  Building2,
  Recycle,
  HeartPulse,
  ShieldCheck
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'Crop Health', href: '/health', icon: HeartPulse, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'AI Advisor', href: '/ai', icon: MessageSquareQuote, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'Marketplace', href: '/marketplace', icon: ShoppingBag, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'finance', href: '/finance', icon: Wallet, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'logistics', href: '/transport', icon: Truck, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'Storage', href: '/storage', icon: Package, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'Community', href: '/community', icon: Users, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'Weather', href: '/weather', icon: CloudSun, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'FPO Portal', href: '/fpo', icon: Building2, roles: ['fpo_manager', 'admin'] },
  { name: 'Waste Mgmt', href: '/waste', icon: Recycle, roles: ['farmer', 'fpo_manager', 'admin'] },
  { name: 'Admin Panel', href: '/admin', icon: ShieldCheck, roles: ['admin'] },
];

export default function Sidebar() {
  const { role } = useAuth();

  const filteredItems = navItems.filter(item => 
    !item.roles || (role && item.roles.includes(role)) || !role // Show all if role is loading or missing for now, or refine
  );

  return (
    <aside className="w-72 bg-white border-r border-sage-100 flex flex-col h-screen sticky top-0 overflow-y-auto">
      <div className="p-8">
        <div className="flex items-center gap-3 text-primary-700">
          <div className="bg-primary-100 p-2 rounded-xl">
            <Leaf className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">AgroSense AI</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        {filteredItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                isActive
                  ? 'bg-primary-50 text-primary-700 font-semibold shadow-sm'
                  : 'text-sage-500 hover:bg-sage-50 hover:text-primary-600'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="capitalize">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-sage-100">
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
              isActive
                ? 'bg-primary-50 text-primary-700 font-semibold'
                : 'text-sage-500 hover:bg-sage-50 hover:text-primary-600'
            )
          }
        >
          <User className="w-5 h-5" />
          <span>My Farm Profile</span>
        </NavLink>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-sage-500 hover:bg-sage-50 hover:text-primary-600 rounded-xl transition-all duration-200 mt-1">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
