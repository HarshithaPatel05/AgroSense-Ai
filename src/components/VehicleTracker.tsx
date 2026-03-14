import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useVehicleTracking } from '../hooks/useVehicleTracking';
import { Truck, Navigation } from 'lucide-react';
import { Card } from './ui/Card';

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

interface VehicleTrackerProps {
  vehicleId: string;
}

export const VehicleTracker: React.FC<VehicleTrackerProps> = ({ vehicleId }) => {
  const { location } = useVehicleTracking(vehicleId);

  // Mock initial route for demo
  const initialPosition: [number, number] = [18.5204, 73.8567]; // Pune
  const currentPosition: [number, number] = location ? [location.latitude, location.longitude] : initialPosition;

  return (
    <div className="space-y-4">
      <Card padding="none" className="h-[400px] rounded-[2rem] overflow-hidden border-none shadow-premium relative">
        <MapContainer 
          center={currentPosition} 
          zoom={13} 
          className="h-full w-full grayscale-[0.2]"
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={currentPosition}>
            <Popup>
              <div className="p-1">
                <p className="font-black text-sage-900 text-xs">Vehicle ID: {vehicleId}</p>
                <p className="text-[10px] text-sage-500 uppercase font-bold mt-1">Live Location</p>
              </div>
            </Popup>
          </Marker>
          
          {location && (
            <Polyline 
              positions={[initialPosition, currentPosition]} 
              color="#16a34a" 
              weight={4} 
              dashArray="8, 12"
            />
          )}
        </MapContainer>

        <div className="absolute bottom-6 left-6 right-6 z-[1000]">
          <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-200">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black text-sage-900 uppercase tracking-tight">Vehicle Status</p>
                <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Moving (42 km/h)
                </p>
              </div>
            </div>
            <div className="text-right">
                <p className="text-[10px] font-black text-sage-400 uppercase tracking-widest">Est. Arrival</p>
                <p className="text-sm font-black text-sage-900">14:30 PM</p>
            </div>
          </div>
        </div>
      </Card>
      
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-sage-50/50 border-none">
            <p className="text-[10px] uppercase font-bold text-sage-400 mb-1">Current Latitude</p>
            <p className="text-sm font-black text-sage-900">{currentPosition[0].toFixed(5)}</p>
        </Card>
        <Card className="bg-sage-50/50 border-none">
            <p className="text-[10px] uppercase font-bold text-sage-400 mb-1">Current Longitude</p>
            <p className="text-sm font-black text-sage-900">{currentPosition[1].toFixed(5)}</p>
        </Card>
      </div>
    </div>
  );
};
