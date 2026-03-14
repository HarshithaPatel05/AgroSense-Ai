import { useState } from 'react';
import { Bell, X, CloudSun, Truck, ShoppingBag, Wallet, Info } from 'lucide-react';
import { useNotifications } from '../contexts/AlertsContext';
import { useAuth } from '../contexts/AuthContext';

import { motion, AnimatePresence } from 'framer-motion';
import { Card } from './ui/Card';
import { clsx } from 'clsx';

const typeIcons = {
  weather: CloudSun,
  transport: Truck,
  market: ShoppingBag,
  finance: Wallet,
  system: Info,
};

export default function NotificationBell() {
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);


  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-sage-500 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-200"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)} 
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-3 w-80 md:w-96 z-50"
            >
              <Card className="shadow-premium border-primary-50 p-0 overflow-hidden">
                <div className="p-4 border-b border-sage-100 flex items-center justify-between bg-sage-50/50">
                  <h3 className="font-bold text-sage-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="text-[10px] bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-black uppercase">
                      {unreadCount} New
                    </span>
                  )}
                </div>

                <div className="max-h-[400px] overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-sage-400">
                      <Bell className="w-8 h-8 mx-auto mb-2 opacity-20" />
                      <p className="text-sm font-medium">All caught up!</p>
                    </div>
                  ) : (
                    notifications.map((n) => {
                      const Icon = typeIcons[n.type] || Info;
                      return (
                        <div 
                          key={n.id}
                          className={clsx(
                            "p-4 border-b border-sage-50 cursor-pointer transition-colors hover:bg-sage-50 flex gap-4",
                            !n.is_read && "bg-primary-50/30"
                          )}
                          onClick={() => {
                            if (!n.is_read) markAsRead(n.id);
                          }}
                        >
                          <div className={clsx(
                            "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                            n.type === 'weather' ? 'bg-blue-100 text-blue-600' :
                            n.type === 'transport' ? 'bg-orange-100 text-orange-600' :
                            n.type === 'market' ? 'bg-emerald-100 text-emerald-600' :
                            n.type === 'finance' ? 'bg-primary-100 text-primary-600' :
                            'bg-sage-100 text-sage-600'
                          )}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-bold text-sage-900 truncate">{n.title}</h4>
                            <p className="text-xs text-sage-500 line-clamp-2 mt-0.5">{n.message}</p>
                            <p className="text-[9px] text-sage-400 font-bold uppercase mt-2">
                              {new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                          {!n.is_read && (
                            <div className="w-2 h-2 rounded-full bg-primary-500 mt-1.5" />
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                <button className="w-full py-3 text-xs font-bold text-primary-600 hover:bg-primary-50 transition-colors border-t border-sage-100">
                  View All Notifications
                </button>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
