import { Search, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import NotificationBell from './NotificationBell';

export default function Navbar() {
  const { user, role, signOut } = useAuth();


  const initials = user?.user_metadata?.full_name
    ?.split(' ')
    .map((n: string) => n[0])
    .join('') || user?.email?.[0]?.toUpperCase() || 'U';

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-sage-100 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400 group-focus-within:text-primary-500 transition-colors" />
          <input
            type="text"
            placeholder="Search crop insights, market prices, or trends..."
            className="w-full bg-sage-50 border-none rounded-2xl py-2.5 pl-11 pr-4 focus:ring-2 focus:ring-primary-100 transition-all outline-none text-sm placeholder:text-sage-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <NotificationBell />

        <div className="flex items-center gap-3 pl-6 border-l border-sage-100">

          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-sage-900">{user?.user_metadata?.full_name || 'User'}</p>
            <p className="text-[10px] text-primary-600 font-bold uppercase tracking-widest">{role || 'Farmer'}</p>
          </div>
          <div className="group relative">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold border-2 border-primary-50 cursor-pointer overflow-hidden">
              {initials}
            </div>
            <div className="absolute top-full right-0 mt-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
              <button 
                onClick={() => signOut()}
                className="bg-white border border-red-100 text-red-600 text-xs font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
