import { Users, ShoppingBag, Truck, BarChart3, Search, Filter, Mail, Phone, ExternalLink, Loader2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion } from 'framer-motion';
import { useFPO } from '../../hooks/useFPO';

export default function FPOPortal() {
  const { stats, members, isLoading } = useFPO();

  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-sage-900">FPO Manager Portal</h1>
          <p className="text-sage-500 mt-1 font-medium">Oversee collective operations, member welfare, and market linkages.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" className="gap-2 border-sage-200">
                <Mail className="w-4 h-4" /> Broadcast
            </Button>
            <Button className="gap-2 shadow-premium">
                <BarChart3 className="w-4 h-4" /> Export Reports
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Members', value: stats?.totalMembers || 'Loading...', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Listings', value: stats?.activeListings || 'Loading...', icon: ShoppingBag, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Transport Queue', value: stats?.pendingTransport || 'Loading...', icon: Truck, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Collective Volume', value: stats?.totalVolume || 'Loading...', icon: BarChart3, color: 'text-primary-600', bg: 'bg-primary-50' },
        ].map((stat, i) => (
          <Card key={i} className="hover:border-primary-100 transition-all border-sage-50 shadow-sm flex items-center gap-5 p-6">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center shrink-0`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-black text-sage-400 tracking-widest">{stat.label}</p>
              <p className="text-xl font-black text-sage-900">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-sage-900">Member Directory</h2>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
              <input 
                placeholder="Search by name or village..." 
                className="w-full pl-10 pr-4 py-2 bg-sage-50 border-none rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
          </div>

          <Card padding="none" className="overflow-hidden border-sage-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-sage-50 border-b border-sage-100">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-black text-sage-400 uppercase tracking-widest">Farmer Name</th>
                    <th className="px-6 py-4 text-[10px] font-black text-sage-400 uppercase tracking-widest">Village</th>
                    <th className="px-6 py-4 text-[10px] font-black text-sage-400 uppercase tracking-widest">Primary Crop</th>
                    <th className="px-6 py-4 text-[10px] font-black text-sage-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-[10px] font-black text-sage-400 uppercase tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-50">
                  {isLoading ? (
                    <tr>
                      <td colSpan={5} className="py-20 text-center">
                        <Loader2 className="w-8 h-8 animate-spin text-primary-600 mx-auto" />
                      </td>
                    </tr>
                  ) : members.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-20 text-center text-sage-400 font-bold">No members found.</td>
                      </tr>
                  ) : (
                    members.map((member: any) => (
                      <tr key={member.id} className="hover:bg-sage-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-[10px] font-black text-primary-700">
                              {member.full_name?.[0] || 'U'}
                            </div>
                            <span className="text-xs font-black text-sage-900">{member.full_name || 'Anonymous User'}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs font-bold text-sage-600">Ram Nagar</td>
                        <td className="px-6 py-4 text-xs font-bold text-sage-600">Basmati Rice</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase rounded-lg">Verified</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 hover:bg-white rounded-lg transition-colors group">
                            <ExternalLink className="w-4 h-4 text-sage-300 group-hover:text-primary-600" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-black text-sage-900">Collective Selling Alerts</h2>
          
          <div className="space-y-4">
            <Card className="bg-primary-900 border-none relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
              <div className="relative z-10 p-1">
                <div className="flex items-center gap-2 text-primary-300 text-[10px] font-black uppercase tracking-widest mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                  High-Priority Opportunity
                </div>
                <h3 className="text-white font-black text-lg mb-2">Bulk Rice Opportunity</h3>
                <p className="text-primary-200 text-xs leading-relaxed mb-4">
                  12 farmers in <span className="text-white font-black">Malviya Block</span> have a combined harvest of <span className="text-white font-black">5.2 Tons</span> ready this week.
                </p>
                <Button variant="secondary" className="w-full bg-white text-primary-900 hover:bg-primary-50 py-4 h-auto font-black uppercase text-[10px] tracking-widest">
                  Assign Collective Logistics
                </Button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-800/30 rounded-full blur-3xl -mr-16 -mt-16"></div>
            </Card>

            <Card className="border-sage-100 flex items-center justify-between p-5">
                <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 bg-sage-50 rounded-xl flex items-center justify-center">
                        <Phone className="w-5 h-5 text-sage-400" />
                    </div>
                    <div>
                        <p className="text-xs font-black text-sage-900">SMS Broadcaster</p>
                        <p className="text-[10px] text-sage-400 font-bold">Currently offline</p>
                    </div>
                </div>
                <Button variant="outline" size="sm" className="text-[10px] font-black uppercase tracking-widest">Connect</Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
