import { 
  Users, 
  ShieldAlert, 
  Gavel, 
  BadgeCheck, 
  Ban, 
  Unlock, 
  DollarSign, 
  AlertTriangle,
  ChevronRight,
  Search
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion } from 'framer-motion';

export default function SuperAdmin() {
  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-sage-900 leading-tight">Super Admin Control Hub</h1>
          <p className="text-sage-500 mt-1 font-medium">Platform-wide governance, dispute resolution, and security management.</p>
        </div>
        <div className="flex items-center gap-3">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
                <input placeholder="Search users or txns..." className="pl-10 pr-4 py-2.5 bg-white border border-sage-100 rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm w-64" />
            </div>
            <Button variant="outline" className="rounded-xl border-sage-200">System Logs</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-red-50 border-red-100">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-red-100 rounded-2xl text-red-600">
                    <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-red-900 uppercase">Fraud Alerts</p>
                    <p className="text-2xl font-black text-red-700">04</p>
                </div>
            </div>
        </Card>
        <Card className="bg-orange-50 border-orange-100">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-100 rounded-2xl text-orange-600">
                    <Gavel className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-orange-900 uppercase">Open Disputes</p>
                    <p className="text-2xl font-black text-orange-700">12</p>
                </div>
            </div>
        </Card>
        <Card className="bg-emerald-50 border-emerald-100">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600">
                    <BadgeCheck className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-emerald-900 uppercase">Pending Certs</p>
                    <p className="text-2xl font-black text-emerald-700">28</p>
                </div>
            </div>
        </Card>
        <Card className="bg-blue-50 border-blue-100">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
                    <Users className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-blue-900 uppercase">Total Farmers</p>
                    <p className="text-2xl font-black text-blue-700">14.2k</p>
                </div>
            </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Dispute Management */}
        <Card padding="none">
          <div className="p-6 border-b border-sage-50 flex items-center justify-between">
            <h3 className="font-black text-sage-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" /> Active Escrow Disputes
            </h3>
            <span className="px-2 py-1 bg-sage-50 text-sage-400 text-[10px] font-black rounded-lg">LIVE FEED</span>
          </div>
          <div className="divide-y divide-sage-50">
            {[
              { id: 'TX-4921', buyer: 'Rahul Sharma', seller: 'Amit Patel', amount: '₹45,000', reason: 'Quality Mismatch' },
              { id: 'TX-8820', buyer: 'Mandi Corp', seller: 'Karan Singh', amount: '₹1,20,000', reason: 'Delayed Shipping' },
              { id: 'TX-3112', buyer: 'Suresh Rao', seller: 'Organic Farms', amount: '₹12,400', reason: 'Partial Load' }
            ].map((item, i) => (
              <div key={i} className="p-6 hover:bg-sage-50/50 transition-colors group cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white border border-sage-100 rounded-xl flex items-center justify-center font-black text-sage-400 text-xs">
                        {item.id.slice(3)}
                    </div>
                    <div>
                      <p className="text-sm font-black text-sage-900">{item.buyer} vs {item.seller}</p>
                      <p className="text-[10px] text-red-500 font-bold uppercase tracking-tight mt-1">{item.reason} • {item.amount}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors">
                        <DollarSign className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-sage-50 text-sage-600 rounded-lg hover:bg-sage-100 transition-colors">
                        <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* User Management & Risk */}
        <Card padding="none">
          <div className="p-6 border-b border-sage-50 flex items-center justify-between">
            <h3 className="font-black text-sage-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary-600" /> High-Risk Accounts
            </h3>
          </div>
          <div className="divide-y divide-sage-50">
            {[
              { name: 'Unknown Trader', reports: 5, status: 'flagged' },
              { name: 'Bulk Buyer X', reports: 3, status: 'caution' },
              { name: 'Seed Distro', reports: 8, status: 'suspicious' }
            ].map((user, i) => (
              <div key={i} className="p-6 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center font-bold text-primary-700">
                    {user.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-black text-sage-900">{user.name}</p>
                    <p className="text-[10px] text-sage-400 font-bold uppercase">{user.reports} Reports received</p>
                  </div>
                </div>
                <div className="flex gap-2 invisible group-hover:visible">
                    <button className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-colors">
                        <Ban className="w-3 h-3 inline mr-1" /> Suspend
                    </button>
                    <button className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-100 transition-colors">
                        <Unlock className="w-3 h-3 inline mr-1" /> Clear
                    </button>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-sage-50/50 text-center">
            <Button variant="ghost" className="text-[10px] font-black uppercase text-sage-400 tracking-widest">
                View All User Moderation
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
