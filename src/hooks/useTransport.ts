import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export interface TransportBooking {
  id: string;
  user_id: string;
  crop: string;
  weight: string;
  pickup_location: string;
  destination: string;
  status: 'pending' | 'dispatched' | 'in-transit' | 'delivered';
  eta?: string;
  driver_name?: string;
  vehicle_details?: string;
  created_at: string;
}

export const useTransport = () => {
  const queryClient = useQueryClient();

  const fetchBookings = useQuery({
    queryKey: ['transport_bookings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('transport_bookings')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as TransportBooking[];
    },
  });

  const createBooking = useMutation({
    mutationFn: async (newBooking: Partial<TransportBooking>) => {
      const { data, error } = await supabase
        .from('transport_bookings')
        .insert([newBooking])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onMutate: async (newBooking) => {
      await queryClient.cancelQueries({ queryKey: ['transport_bookings'] });
      const previousBookings = queryClient.getQueryData(['transport_bookings']);
      
      queryClient.setQueryData(['transport_bookings'], (old: any) => [
        { ...newBooking, id: Math.random().toString(), status: 'pending', created_at: new Date().toISOString() },
        ...(old || [])
      ]);

      return { previousBookings };
    },
    onError: (err, newBooking, context) => {
      queryClient.setQueryData(['transport_bookings'], context?.previousBookings);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['transport_bookings'] });
    },
  });

  return {
    bookings: fetchBookings.data || [],
    isLoading: fetchBookings.isLoading,
    createBooking: createBooking.mutate,
    isCreating: createBooking.isPending,
  };
};
