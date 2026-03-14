import { Truck, MapPin, Calendar, Box, Search, Plus, Navigation, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useTransport } from '../../hooks/useTransport';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { VehicleTracker } from '../../components/VehicleTracker';
import { X } from 'lucide-react';

export default function Transport() {
  const { bookings, isLoading, createBooking, isCreating } = useTransport();
  const [showForm, setShowForm] = useState(false);
  const [trackingVehicle, setTrackingVehicle] = useState<string | null>(null);
  
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    createBooking({
      crop: data.crop,
      weight: `${data.weight}kg`,
      pickup_location: data.pickup,
      destination: data.destination,
    }, {
      onSuccess: () => {
        reset();
        setShowForm(false);
      }
    });
  };

  if (trackingVehicle) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-sage-900 tracking-tight">Real-Time Tracking</h1>
            <p className="text-sage-500 font-medium">Vehicle ID: {trackingVehicle}</p>
          </div>
          <Button variant="outline" onClick={() => setTrackingVehicle(null)} className="rounded-xl px-4 p-2">
            <X className="w-5 h-5 mr-2" /> Back to Shipments
          </Button>
        </div>
        <VehicleTracker vehicleId={trackingVehicle} />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-sage-900">Transport & Logistics</h1>
          <p className="text-sage-500 mt-1">Book reliable transport and track your crop shipments in real-time.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2 px-6">
          <Truck className="w-5 h-5" /> {showForm ? 'Cancel Booking' : 'Book New Truck'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Booking Form Card */}
        <div className={showForm ? 'block' : 'hidden lg:block'}>
          <Card className="lg:col-span-1 border-primary-100 shadow-premium sticky top-6">
            <h2 className="text-xl font-bold text-sage-900 mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5 text-primary-600" />
              Request Transport
            </h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Crop Type</label>
                <input 
                  {...register('crop', { required: true })}
                  placeholder="e.g. Basmati Rice" 
                  className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Pickup Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
                  <input 
                    {...register('pickup', { required: true })}
                    type="text" 
                    placeholder="e.g. Block A, Farm #42" 
                    className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Destination</label>
                <div className="relative">
                  <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
                  <input 
                    {...register('destination', { required: true })}
                    type="text" 
                    placeholder="e.g. Delhi Central Mandi" 
                    className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
                    <input 
                      type="date" 
                      className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Weight (kg)</label>
                  <div className="relative">
                    <Box className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
                    <input 
                      {...register('weight', { required: true })}
                      type="number" 
                      placeholder="500"
                      className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button disabled={isCreating} className="w-full py-4 text-lg shadow-lg">
                  {isCreating ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Confirm Booking'}
                </Button>
              </div>
              <p className="text-[10px] text-center text-sage-400 italic">Estimated fares vary based on distance and vehicle type.</p>
            </form>
          </Card>
        </div>

        {/* Tracking List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-sage-900">Active Shipments ({bookings.length})</h2>
            <div className="flex gap-2">
              <button className="p-2 bg-white border border-sage-100 rounded-xl hover:bg-sage-50 transition-colors">
                <Search className="w-4 h-4 text-sage-500" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <div className="flex justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
              </div>
            ) : bookings.length === 0 ? (
              <Card className="text-center p-12 bg-sage-50/30 border-dashed border-sage-200">
                <Truck className="w-12 h-12 text-sage-200 mx-auto mb-4" />
                <p className="text-sage-500 font-medium">No active shipments found.</p>
              </Card>
            ) : (
              <AnimatePresence initial={false}>
                {bookings.map((request, idx) => (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="hover:border-primary-100 transition-colors group">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                          <Truck className="w-8 h-8 text-primary-600" />
                        </div>
                        
                        <div className="flex-1 space-y-4">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                            <div>
                              <h3 className="font-bold text-sage-900 text-lg">{request.crop} ({request.weight})</h3>
                              <p className="text-[10px] text-sage-400 font-black uppercase tracking-widest mt-0.5">ID: {request.id.slice(0, 8)}</p>
                            </div>
                            <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-2 ${
                              request.status === 'in-transit' 
                                ? 'bg-blue-50 text-blue-600' 
                                : 'bg-emerald-50 text-emerald-600'
                            }`}>
                              <div className={`w-2 h-2 rounded-full animate-pulse ${
                                request.status === 'in-transit' ? 'bg-blue-500' : 'bg-emerald-500'
                              }`}></div>
                              {request.status}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-sage-50">
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-bold text-sage-400 tracking-wider">Pickup</p>
                              <p className="text-sm text-sage-800 font-medium line-clamp-1">{request.pickup_location}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-bold text-sage-400 tracking-wider">Destination</p>
                              <p className="text-sm text-sage-800 font-medium line-clamp-1">{request.destination}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-bold text-sage-400 tracking-wider">ETA</p>
                              <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-orange-500" />
                                <p className="text-sm text-sage-800 font-bold">{request.eta || 'Assigning...'}</p>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-sage-50">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center text-xs font-bold text-sage-600">
                                {request.driver_name?.[0] || '?'}
                              </div>
                              <div>
                                <p className="text-xs font-bold text-sage-900">{request.driver_name || 'Driver allocation in progress'}</p>
                                <p className="text-[10px] text-sage-500">{request.vehicle_details || 'Vehicle details pending'}</p>
                              </div>
                            </div>
                            <Button 
                              variant="ghost" 
                              onClick={() => setTrackingVehicle(request.id)}
                              className="text-primary-600 font-black text-[10px] uppercase tracking-widest px-0"
                            >
                              Live Track
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
