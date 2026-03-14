import { HeartPulse, Target, History, Activity, ShieldCheck, Thermometer, Droplets, Wind, Leaf } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { CropDiseaseScanner } from '../../components/CropDiseaseScanner';
import { CropHealthMap } from '../../components/CropHealthMap';
import { motion } from 'framer-motion';

export default function CropHealth() {
  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-sage-900">Crop Health & AI Clinic</h1>
          <p className="text-sage-500 mt-1 font-medium">Protect your harvest with advanced AI diagnostics and satellite monitoring.</p>
        </div>
        <div className="flex gap-4 bg-white px-4 py-2 border border-sage-100 rounded-2xl shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <p className="text-xs font-bold text-sage-600 uppercase tracking-widest">AI Clinical Engine Active</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="bg-primary-900 border-none relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-primary-300 text-[10px] font-black uppercase tracking-widest mb-2">Total Scans</p>
            <h3 className="text-3xl font-black text-white mb-6">42</h3>
            <div className="flex items-center gap-2 text-primary-200 text-[10px] font-black uppercase tracking-widest">
              <Activity className="w-3 h-3" /> 8 Diseases Prevented
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-800/30 rounded-full blur-3xl -mr-16 -mt-16"></div>
        </Card>

        <Card className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                    <Thermometer className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-[10px] uppercase font-black text-sage-400">Avg. Farm Temp</p>
                    <p className="text-lg font-black text-sage-900">28.4°C</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                    <Droplets className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-[10px] uppercase font-black text-sage-400">Soil Moisture</p>
                    <p className="text-lg font-black text-sage-900">62%</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-sage-100 rounded-2xl flex items-center justify-center text-sage-600">
                    <Wind className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-[10px] uppercase font-black text-sage-400">Vulnerability</p>
                    <p className="text-lg font-black text-emerald-600">LOW</p>
                </div>
            </div>
        </Card>

        <Card className="bg-emerald-950 border-none relative overflow-hidden">
            <div className="relative z-10">
                <p className="text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-1">AI 2024 Yield Forecast</p>
                <h3 className="text-2xl font-black text-white">12.4 Tons/Acre</h3>
                <p className="text-xs text-white/60 mt-1">Est. Harvest: Oct 12, 2024</p>
                <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center text-[10px] font-black text-white uppercase opacity-70">
                        <span>Reliability</span>
                        <span>94%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[94%] shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                    </div>
                </div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl"></div>
        </Card>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CropDiseaseScanner />
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-black text-sage-900">Scanning History</h2>
          
          <div className="space-y-4">
            {[
              { disease: 'Downy Mildew', crop: 'Grapes', date: '2 days ago', status: 'Treated', color: 'bg-emerald-500' },
              { disease: 'Rust Borer', crop: 'Coffee', date: '1 week ago', status: 'Warning', color: 'bg-orange-500' },
              { disease: 'Early Blight', crop: 'Tomato', date: 'Mar 08', status: 'Recovered', color: 'bg-primary-500' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="hover:border-primary-100 transition-all border-sage-50 group cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                      <div>
                        <p className="text-xs font-black text-sage-900">{item.disease}</p>
                        <p className="text-[10px] text-sage-400 font-bold uppercase">{item.crop} • {item.date}</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-black uppercase text-sage-400 group-hover:text-primary-600 transition-colors">Details</span>
                  </div>
                </Card>
              </motion.div>
            ))}

            <div className="space-y-6">
                <h2 className="text-xl font-black text-sage-900 flex items-center gap-2 mt-4">
                  <Leaf className="w-5 h-5 text-emerald-600" /> Satellite Health Heatmap
                </h2>
                <CropHealthMap />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
