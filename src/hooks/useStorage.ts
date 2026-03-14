import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export interface StorageBooking {
  id: string;
  user_id: string;
  crop: string;
  quantity: string;
  storage_type: string;
  duration: string;
  status: 'pending' | 'approved' | 'active' | 'completed';
  warehouse_location?: string;
  temperature?: string;
  created_at: string;
}

export const useStorage = () => {
  const queryClient = useQueryClient();

  const fetchBookings = useQuery({
    queryKey: ['storage_bookings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('storage_bookings')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as StorageBooking[];
    },
  });

  const createBooking = useMutation({
    mutationFn: async (newBooking: Partial<StorageBooking>) => {
      const { data, error } = await supabase
        .from('storage_bookings')
        .insert([newBooking])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onMutate: async (newBooking) => {
      await queryClient.cancelQueries({ queryKey: ['storage_bookings'] });
      const previousBookings = queryClient.getQueryData(['storage_bookings']);
      
      queryClient.setQueryData(['storage_bookings'], (old: any) => [
        { ...newBooking, id: Math.random().toString(), status: 'pending', created_at: new Date().toISOString() },
        ...(old || [])
      ]);

      return { previousBookings };
    },
    onError: (err, newBooking, context) => {
      queryClient.setQueryData(['storage_bookings'], context?.previousBookings);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['storage_bookings'] });
    },
  });

  return {
    bookings: fetchBookings.data || [],
    isLoading: fetchBookings.isLoading,
    createBooking: createBooking.mutate,
    isCreating: createBooking.isPending,
  };
};
