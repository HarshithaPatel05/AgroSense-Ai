import { Package, MapPin, Thermometer, Droplets, Calendar, Plus, Search, Loader2, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useStorage } from '../../hooks/useStorage';

export default function Storage() {
  const { bookings, isLoading, createBooking, isCreating } = useStorage();
  const [showForm, setShowForm] = useState(false);
  
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    createBooking({
      crop: data.crop,
      quantity: `${data.quantity}kg`,
      storage_type: data.type,
      duration: data.duration,
      status: 'pending',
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
          <h1 className="text-3xl font-bold text-sage-900">Storage & Warehouse</h1>
          <p className="text-sage-500 mt-1">Book certified storage facilities to preserve your harvest quality.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2 px-6 shadow-premium">
          <Plus className="w-5 h-5" /> {showForm ? 'Cancel Booking' : 'Book Storage'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className={showForm ? 'block' : 'hidden lg:block'}>
          <Card className="lg:col-span-1 border-primary-100 shadow-premium sticky top-6">
            <h2 className="text-xl font-bold text-sage-900 mb-6 flex items-center gap-2">
              <Package className="w-5 h-5 text-primary-600" />
              Facility Request
            </h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Crop to Store</label>
                <input 
                  {...register('crop', { required: true })}
                  placeholder="e.g. Wheat, Apples" 
                  className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Storage Type</label>
                <select 
                  {...register('type', { required: true })}
                  className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                >
                  <option>Dry Storage</option>
                  <option>Cold Storage (Controlled Temp)</option>
                  <option>Hermetic Storage</option>
                  <option>Silo Space</option>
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
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Duration</label>
                  <input 
                    {...register('duration', { required: true })}
                    placeholder="e.g. 3 Months" 
                    className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button disabled={isCreating} className="w-full py-4 text-lg shadow-lg">
                  {isCreating ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Request Reservation'}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-sage-900">Active Storage ({bookings.length})</h2>
            <button className="p-2 bg-white border border-sage-100 rounded-xl hover:bg-sage-50 transition-colors">
              <Search className="w-4 h-4 text-sage-500" />
            </button>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <div className="flex justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
              </div>
            ) : bookings.length === 0 ? (
              <Card className="text-center p-12 bg-sage-50/30 border-dashed border-sage-200">
                <Package className="w-12 h-12 text-sage-200 mx-auto mb-4" />
                <p className="text-sage-500 font-medium">No active storage bookings.</p>
              </Card>
            ) : (
              <AnimatePresence initial={false}>
                {bookings.map((booking, idx) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="hover:border-primary-100 transition-all group overflow-hidden">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                          <Package className="w-8 h-8" />
                        </div>
                        
                        <div className="flex-1 space-y-4">
                          <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-black text-sage-900 text-xl">{booking.crop}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="px-2 py-0.5 bg-sage-100 rounded text-[10px] font-black text-sage-500 uppercase tracking-widest">{booking.id.slice(0, 8)}</span>
                                    <span className="text-xs font-bold text-sage-400">{booking.storage_type}</span>
                                </div>
                            </div>
                            <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                              booking.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                            }`}>
                              {booking.status}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-sage-50">
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-black text-sage-400">Quantity</p>
                              <p className="text-sm font-black text-sage-800">{booking.quantity}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-black text-sage-400">Temp Control</p>
                              <div className="flex items-center gap-1.5">
                                <Thermometer className="w-3.5 h-3.5 text-blue-500" />
                                <p className="text-sm font-black text-sage-800">{booking.temperature || 'Ambient'}</p>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-black text-sage-400">Location</p>
                              <p className="text-sm font-black text-sage-800 truncate">{booking.warehouse_location || 'Verifying Hub...'}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-black text-sage-400">Time Left</p>
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-primary-500" />
                                <p className="text-sm font-black text-sage-800">{booking.duration}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}

            <Card className="bg-primary-900 border-none relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 p-2">
                    <div className="text-center md:text-left">
                        <h3 className="text-xl font-black text-white mb-2">Preservation Guarantee</h3>
                        <p className="text-primary-200 text-sm max-w-sm">All our partner warehouses are IoT-enabled and provide 24/7 climate monitoring.</p>
                    </div>
                    <Button variant="secondary" className="bg-white text-primary-900 hover:bg-primary-50 px-8 py-6 h-auto font-black uppercase text-xs tracking-widest shadow-xl">Learn More</Button>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-800/50 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-800/50 rounded-full blur-2xl -ml-12 -mb-12"></div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
