import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { supabase } from '../../lib/supabase';
import { MapPin, Users, Info, ShoppingCart } from 'lucide-react';

// Fix Leaflet icon issue
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

interface FarmerLocation {
  id: string;
  farmer_id: string;
  latitude: number;
  longitude: number;
  crop: string;
  area: string;
  profiles?: { name: string };
}

export default function CommunityMap() {
  const [locations, setLocations] = useState<FarmerLocation[]>([]);
  const [filter, setFilter] = useState('All');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    fetchLocations();
  }, [filter]);

  const fetchLocations = async () => {
    let query = supabase
      .from('farmer_locations')
      .select(`
        *,
        profiles ( name )
      `);

    if (filter !== 'All') {
      query = query.eq('crop', filter);
    }

    const { data, error } = await query;
    if (!error && data) {
      setLocations(data as any);
      generateSuggestions(data as any);
    }
  };

  const generateSuggestions = (data: FarmerLocation[]) => {
    const cropCounts: Record<string, number> = {};
    data.forEach(loc => {
      cropCounts[loc.crop] = (cropCounts[loc.crop] || 0) + 1;
    });

    const newSuggestions: string[] = [];
    Object.entries(cropCounts).forEach(([crop, count]) => {
      if (count >= 3) {
        newSuggestions.push(`${count} nearby ${crop} farmers can combine harvest for bulk sale`);
      }
    });
    setSuggestions(newSuggestions);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-sage-900">Farmer Community Map</h1>
          <p className="text-sage-500 font-medium">Connect with nearby farmers for sharing resources and bulk selling.</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-white border border-sage-200 rounded-xl px-4 py-2 text-sm font-bold shadow-sm outline-none focus:ring-2 focus:ring-primary-100"
          >
            <option>All Crops</option>
            <option>Tomato</option>
            <option>Wheat</option>
            <option>Rice</option>
            <option>Soybeans</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Card padding="none" className="h-[600px] overflow-hidden sticky top-6 border-sage-100 shadow-premium">
            <MapContainer 
              center={[18.5204, 73.8567]} 
              zoom={13} 
              className="h-full w-full"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              {locations.map((loc) => (
                <Marker key={loc.id} position={[loc.latitude, loc.longitude]}>
                  <Popup>
                    <div className="p-2 space-y-2">
                      <p className="font-black text-sage-900 text-sm">{loc.profiles?.name || 'Farmer'}</p>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase font-bold text-sage-400">Crops Grown</span>
                        <span className="text-xs font-bold text-primary-600">{loc.crop}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase font-bold text-sage-400">Farm Area</span>
                        <span className="text-xs font-bold text-sage-700">{loc.area}</span>
                      </div>
                      <Button size="sm" className="w-full mt-2 h-8 text-[10px] font-black uppercase">Contact Farmer</Button>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="font-bold text-sage-900 mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-primary-600" /> Community Stats
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-sage-50">
                <span className="text-xs text-sage-500 font-medium">Nearby Farmers</span>
                <span className="font-black text-sage-900">{locations.length}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-sage-50">
                <span className="text-xs text-sage-500 font-medium">Bulk Potentials</span>
                <span className="font-black text-emerald-600">{suggestions.length}</span>
              </div>
            </div>
          </Card>

          <Card className="bg-primary-900 text-white border-none shadow-premium">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-primary-300" /> Bulk Selling
            </h3>
            <div className="space-y-3">
              {suggestions.length === 0 ? (
                <p className="text-xs text-primary-200">No bulk selling opportunities found in your area yet.</p>
              ) : (
                suggestions.map((suggestion, idx) => (
                  <div key={idx} className="p-3 bg-white/10 rounded-xl border border-white/10">
                    <p className="text-xs font-bold leading-relaxed">{suggestion}</p>
                    <button className="text-[10px] font-black uppercase text-primary-300 mt-2 hover:text-white transition-colors">Create Group</button>
                  </div>
                ))
              )}
            </div>
          </Card>

          <Card>
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-sage-900">Did you know?</p>
                <p className="text-[11px] text-sage-500 mt-1 leading-relaxed">
                  Combining harvests can reduce transport costs by up to 35% and get you 15% better market rates.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
