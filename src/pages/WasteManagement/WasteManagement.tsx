import { Recycle, Truck, MapPin, Gauge, Plus, Search, Loader2, Sparkles, Sprout } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useWaste } from '../../hooks/useWaste';

export default function WasteManagement() {
  const { listings, isLoading, addListing, isAdding } = useWaste();
  const [showForm, setShowForm] = useState(false);
  
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    addListing({
      waste_type: data.type,
      quantity: `${data.quantity}kg`,
      location: data.location,
      price: `₹${data.price}/ton`,
    }, {
      onSuccess: () => {
        reset();
        setShowForm(false);
      }
    });
  };

  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-sage-900">Waste-to-Wealth</h1>
          <p className="text-sage-500 mt-1 font-medium">Monetize agricultural residues and contribute to circular economy.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2 px-6 shadow-premium">
          <Recycle className="w-5 h-5" /> {showForm ? 'Cancel Listing' : 'List Waste'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className={showForm ? 'block' : 'hidden lg:block'}>
          <Card className="lg:col-span-1 border-primary-100 shadow-premium sticky top-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                    <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-black text-sage-900">New Waste Listing</h2>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Type of Waste</label>
                <select 
                  {...register('type', { required: true })}
                  className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                >
                  <option>Rice Husk</option>
                  <option>Wheat Straw</option>
                  <option>Sugarcane Bagasse</option>
                  <option>Organic Compost</option>
                  <option>Cattle Manure</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Quantity (kg)</label>
                  <input 
                    {...register('quantity', { required: true })}
                    type="number"
                    placeholder="1000" 
                    className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Asking Price (₹/ton)</label>
                  <input 
                    {...register('price', { required: true })}
                    type="number"
                    placeholder="2500" 
                    className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Pickup Location</label>
                <input 
                  {...register('location', { required: true })}
                  placeholder="e.g. Farm Gate, Block C" 
                  className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                />
              </div>

              <div className="pt-4">
                <Button disabled={isAdding} className="w-full py-4 text-lg shadow-lg">
                  {isAdding ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'List for Collection'}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-sage-900">Current Market Postings</h2>
            <div className="flex gap-2">
                <Card padding="none" className="flex items-center px-4 py-2 bg-emerald-50 border-emerald-100">
                    <Sprout className="w-4 h-4 text-emerald-600 mr-2" />
                    <span className="text-[10px] font-black text-emerald-800 uppercase">Demand: High</span>
                </Card>
            </div>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <div className="flex justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
              </div>
            ) : (listings.length === 0) ? (
              <div className="space-y-4">
                 <Card className="hover:border-primary-100 transition-all group border-sage-50">
                    <div className="flex gap-6">
                        <div className="w-16 h-16 bg-sage-50 rounded-2xl flex items-center justify-center text-sage-300">
                            <Recycle className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between">
                                <h3 className="font-black text-sage-900 text-lg">Wheat Straw (2.5 Tons)</h3>
                                <span className="text-xs font-black text-primary-600">₹3,200/ton</span>
                            </div>
                            <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center gap-1 text-[10px] font-bold text-sage-500">
                                    <MapPin className="w-3 h-3" /> Karnataka Hub
                                </div>
                                <div className="flex items-center gap-1 text-[10px] font-bold text-sage-500">
                                    <Gauge className="w-3 h-3" /> Moisture: 12%
                                </div>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <Button size="sm" variant="secondary" className="text-[9px] font-black uppercase tracking-widest px-4">Contact Buyer</Button>
                                <Button size="sm" variant="outline" className="text-[9px] font-black uppercase tracking-widest px-4 border-sage-200">Details</Button>
                            </div>
                        </div>
                    </div>
                 </Card>
                 <Card className="hover:border-primary-100 transition-all group border-sage-50 opacity-60">
                    <div className="flex gap-6">
                        <div className="w-16 h-16 bg-sage-50 rounded-2xl flex items-center justify-center text-sage-300">
                            <Recycle className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between">
                                <h3 className="font-black text-sage-900 text-lg">Rice Husk (10 Tons)</h3>
                                <span className="text-xs font-black text-sage-400 font-strike">₹1,800/ton</span>
                            </div>
                            <p className="text-[10px] font-bold text-emerald-600 mt-1 uppercase tracking-widest flex items-center gap-1">
                                <Truck className="w-3 h-3" /> Collected by Bio-Energy Corp
                            </p>
                        </div>
                    </div>
                 </Card>
              </div>
            ) : (
                <AnimatePresence initial={false}>
                    {listings.map((listing, idx) => (
                        <motion.div
                            key={listing.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <Card className="hover:border-primary-100 transition-all group border-sage-50">
                                <div className="flex gap-6">
                                    <div className="w-16 h-16 bg-white border border-sage-100 rounded-2xl flex items-center justify-center text-primary-600 shadow-sm group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                                        <Recycle className="w-8 h-8" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <h3 className="font-black text-sage-900 text-lg">{listing.waste_type} ({listing.quantity})</h3>
                                            <span className="text-sm font-black text-primary-600">{listing.price}</span>
                                        </div>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="flex items-center gap-1 text-[10px] font-bold text-sage-500 font-black uppercase tracking-widest">
                                                <MapPin className="w-3 h-3" /> {listing.location}
                                            </div>
                                            <div className="px-2 py-0.5 bg-sage-50 rounded text-[9px] font-black text-sage-400 uppercase tracking-tighter">
                                                ID: {listing.id.slice(0, 8)}
                                            </div>
                                        </div>
                                        <div className="mt-4 flex gap-2">
                                            <Button size="sm" variant="secondary" className="text-[9px] font-black uppercase tracking-widest px-4">View Interest</Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>
            )}
            
            <Card className="bg-sage-900 border-none relative overflow-hidden p-8">
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md shrink-0">
                        <Recycle className="w-10 h-10 text-emerald-400" />
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-black text-white mb-2">Impact Analytics</h3>
                        <p className="text-sage-400 text-sm">You have prevented <span className="text-emerald-400 font-black">1.4 Tons</span> of carbon emissions by recycling residue this season.</p>
                    </div>
                    <Button className="bg-emerald-500 hover:bg-emerald-600 text-white border-none ml-auto h-12 px-8 font-black uppercase text-[10px] tracking-widest">View Impact Report</Button>
                </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
