import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface VehicleLocation {
  vehicle_id: string;
  latitude: number;
  longitude: number;
  timestamp: string;
}

export const useVehicleTracking = (vehicleId?: string) => {
  const [location, setLocation] = useState<VehicleLocation | null>(null);

  useEffect(() => {
    if (!vehicleId) return;

    // Initial fetch
    supabase
      .from('vehicle_locations')
      .select('*')
      .eq('vehicle_id', vehicleId)
      .order('timestamp', { ascending: false })
      .limit(1)
      .single()
      .then(({ data }) => {
        if (data) setLocation(data);
      });

    // Realtime subscription
    const subscription = supabase
      .channel(`vehicle-tracking-${vehicleId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'vehicle_locations',
          filter: `vehicle_id=eq.${vehicleId}`
        },
        (payload) => {
          setLocation(payload.new as VehicleLocation);
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [vehicleId]);

  return { location };
};
