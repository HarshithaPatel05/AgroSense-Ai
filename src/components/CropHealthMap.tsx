import React from 'react';
import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Card } from './ui/Card';
import { Info, Leaf, Waves } from 'lucide-react';

export const CropHealthMap: React.FC = () => {
  // Mock farm coordinates (Pune region)
  const farmCenter: [number, number] = [18.5204, 73.8567];
  
  // Mock healthy/unhealthy zones
  const zones = [
    { pos: [18.5210, 73.8575], color: '#16a34a', status: 'Healthy', ndvi: 0.82 },
    { pos: [18.5195, 73.8560], color: '#f59e0b', status: 'Stress Detected', ndvi: 0.45 },
    { pos: [18.5220, 73.8555], color: '#ef4444', status: 'Alert: Low Moisture', ndvi: 0.21 },
    { pos: [18.5180, 73.8580], color: '#16a34a', status: 'Healthy', ndvi: 0.79 },
  ];

  return (
    <div className="space-y-6">
      <Card padding="none" className="h-[500px] rounded-[2.5rem] overflow-hidden border-none shadow-premium relative">
        <MapContainer 
          center={farmCenter} 
          zoom={16} 
          className="h-full w-full"
          zoomControl={false}
        >
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            attribution='&copy; ESRI Satellite'
          />
          {zones.map((zone, i) => (
            <Circle 
              key={i}
              center={zone.pos as [number, number]} 
              radius={80} 
              pathOptions={{
                fillColor: zone.color,
                color: zone.color,
                fillOpacity: 0.6,
                weight: 2
              }}
            >
              <Popup>
                <div className="p-2 space-y-1">
                  <p className="font-black text-sage-900 text-xs uppercase tracking-tight">{zone.status}</p>
                  <p className="text-[10px] text-sage-500 font-bold">NDVI Index: {zone.ndvi}</p>
                </div>
              </Popup>
            </Circle>
          ))}
        </MapContainer>

        <div className="absolute top-6 left-6 z-[1000]">
          <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-xl border border-white/20 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <p className="text-[10px] font-black text-sage-600 uppercase tracking-widest">Live Satellite Feed</p>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6 z-[1000] grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                    <Leaf className="w-4 h-4" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-sage-400 uppercase tracking-tight">Avg. NDVI</p>
                    <p className="text-sm font-black text-sage-900">0.68 <span className="text-[10px] text-emerald-500 font-bold ml-1">+4%</span></p>
                </div>
            </div>
          </div>
          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    <Waves className="w-4 h-4" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-sage-400 uppercase tracking-tight">Water Stress</p>
                    <p className="text-sm font-black text-sage-900 leading-none">MODERATE</p>
                </div>
            </div>
          </div>
          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600">
                    <Info className="w-4 h-4" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-sage-400 uppercase tracking-tight">Recommendation</p>
                    <p className="text-[10px] font-bold text-sage-700 leading-tight">Irrigate Zone B</p>
                </div>
            </div>
          </div>
        </div>
      </Card>
      
      <div className="flex items-center justify-between text-[10px] font-black text-sage-400 uppercase tracking-widest px-2">
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Healthy</div>
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Mild Stress</div>
            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500"></span> High Risk</div>
        </div>
        <p>Resolution: 10m/px</p>
      </div>
    </div>
  );
};
