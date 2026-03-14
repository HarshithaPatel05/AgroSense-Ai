import { 
  User, 
  MapPin, 
  Leaf, 
  Calendar, 
  TrendingUp, 
  Award, 
  ShieldCheck, 
  History,
  Settings,
  Mail,
  Phone,
  Edit2
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion } from 'framer-motion';

const CROP_HISTORY = [
  { crop: "Soybeans", season: "Winter 2025", yield: "12,400kg", profit: "₹2,45,000", status: "completed" },
  { crop: "Wheat", season: "Monsoon 2024", yield: "8,200kg", profit: "₹1,80,000", status: "completed" },
  { crop: "Rice", season: "Summer 2024", yield: "15,100kg", profit: "₹3,10,000", status: "completed" },
];

import { useAuth } from '../../contexts/AuthContext';

export default function ProfilePage() {
  const { user, role } = useAuth();
  const fullName = user?.user_metadata?.full_name || 'User';
  const initials = fullName.split(' ').map((n: string) => n[0]).join('') || 'U';

  return (
    <div className="space-y-8 max-w-[1200px] mx-auto">
      {/* Header Profile Card */}
      <div className="relative group">
        <div className="h-48 w-full bg-gradient-to-r from-primary-600 to-emerald-700 rounded-[2.5rem] shadow-lg"></div>
        <div className="absolute -bottom-16 left-8 flex flex-col md:flex-row md:items-end gap-6">
          <div className="w-32 h-32 md:w-40 md:h-40 bg-white p-2 rounded-[2rem] shadow-xl relative">
            <div className="w-full h-full bg-primary-100 rounded-[1.5rem] flex items-center justify-center text-primary-700 text-5xl font-black border-4 border-white">
              {initials}
            </div>
            <button className="absolute bottom-2 right-2 p-2 bg-primary-600 text-white rounded-xl shadow-lg hover:bg-primary-700 transition-colors">
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          <div className="pb-4">
            <h1 className="text-3xl font-black text-sage-900 leading-none">{fullName}</h1>
            <div className="flex items-center gap-3 mt-2">
              <span className="flex items-center gap-1 text-sm font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-lg">
                <ShieldCheck className="w-4 h-4" /> Verified {role || 'Farmer'}
              </span>
              <span className="flex items-center gap-1 text-sm font-bold text-sage-500">
                <MapPin className="w-4 h-4" /> Pune, Maharashtra
              </span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 right-8 hidden md:flex gap-3">
          <Button variant="outline" size="sm" className="bg-white/10 text-white border-white/20 hover:bg-white/20">Edit Cover</Button>
          <Button size="sm" className="gap-2">Update Profile</Button>
        </div>
      </div>

      <div className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Details */}
        <div className="lg:col-span-4 space-y-6">
          <Card>
            <h3 className="font-bold text-sage-900 mb-6 flex items-center gap-2">
               <User className="w-4 h-4 text-primary-600" /> Personal Info
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sage-50 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-sage-400" />
                </div>
                <div>
                  <p className="text-[10px] text-sage-400 font-bold uppercase tracking-widest">Email</p>
                  <p className="text-sm font-bold text-sage-700">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sage-50 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-sage-400" />
                </div>
                <div>
                  <p className="text-[10px] text-sage-400 font-bold uppercase tracking-widest">Phone</p>
                  <p className="text-sm font-bold text-sage-700">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-sage-900 mb-6 flex items-center gap-2">
               <Leaf className="w-4 h-4 text-primary-600" /> Farm Details
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-sage-500 font-medium">Farm Name</span>
                <span className="text-sm font-bold text-sage-900">Green Valley Orchards</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-sage-500 font-medium">Total Area</span>
                <span className="text-sm font-bold text-sage-900">12.5 Acres</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-sage-500 font-medium">Main Crops</span>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md text-[10px] font-bold">Rice</span>
                  <span className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded-md text-[10px] font-bold">Wheat</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-primary-900 text-white border-none shadow-premium">
            <h3 className="font-bold mb-6 flex items-center gap-2">
               <Award className="w-4 h-4 text-primary-300" /> Achievements
            </h3>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl">🏆</div>
                <div>
                  <p className="text-sm font-bold">Top Yield 2025</p>
                  <p className="text-[10px] text-primary-200 uppercase tracking-widest">Village Level</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl">💧</div>
                <div>
                  <p className="text-sm font-bold">Water Saver</p>
                  <p className="text-[10px] text-primary-200 uppercase tracking-widest">Elite Member</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - History & Stats */}
        <div className="lg:col-span-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="flex items-center gap-6">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <p className="text-[10px] text-sage-400 font-bold uppercase tracking-widest">Total Income</p>
                <p className="text-3xl font-black text-sage-900 leading-tight">₹7.35L</p>
              </div>
            </Card>
            <Card className="flex items-center gap-6">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0">
                <History className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <p className="text-[10px] text-sage-400 font-bold uppercase tracking-widest">Total Harvest</p>
                <p className="text-3xl font-black text-sage-900 leading-tight">35.7 Ton</p>
              </div>
            </Card>
          </div>

          <Card padding="none">
            <div className="p-6 border-b border-sage-50 flex items-center justify-between">
              <h3 className="font-bold text-sage-900">Crop History</h3>
              <Button variant="ghost" size="sm" className="text-primary-600 font-bold px-0">Filter by Season</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-sage-50/50">
                    <th className="px-6 py-4 text-[10px] font-bold text-sage-400 uppercase tracking-widest">Crop</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-sage-400 uppercase tracking-widest">Season</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-sage-400 uppercase tracking-widest">Yield</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-sage-400 uppercase tracking-widest">Profit</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-sage-400 uppercase tracking-widest">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-50">
                  {CROP_HISTORY.map((item, idx) => (
                    <motion.tr 
                      key={idx}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="hover:bg-sage-50/30 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                            <Leaf className="w-4 h-4 text-primary-600" />
                          </div>
                          <span className="text-sm font-bold text-sage-900">{item.crop}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-sage-600">{item.season}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-sage-800">{item.yield}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-emerald-600">{item.profit}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                          {item.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-6 border-t border-sage-50 text-center">
              <Button variant="ghost" className="text-sage-500 font-bold text-xs uppercase tracking-widest">Load More History</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
