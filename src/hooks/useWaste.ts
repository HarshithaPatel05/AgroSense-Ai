import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export interface WasteListing {
  id: string;
  user_id: string;
  waste_type: string;
  quantity: string;
  location: string;
  price: string;
  status: 'available' | 'sold' | 'collected';
  created_at: string;
}

export const useWaste = () => {
  const queryClient = useQueryClient();

  const fetchWaste = useQuery({
    queryKey: ['waste_listings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('marketplace') // Reuse marketplace or create new table. For now, mock or use marketplace with filter
        .select('*')
        .eq('category', 'Waste')
        .order('created_at', { ascending: false });
      
      if (error) return []; // Fallback to empty if table doesn't support category 'Waste' yet
      return data as WasteListing[];
    },
  });

  const addWasteListing = useMutation({
    mutationFn: async (newListing: Partial<WasteListing>) => {
      const { data, error } = await supabase
        .from('marketplace')
        .insert([{ ...newListing, category: 'Waste' }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['waste_listings'] });
    },
  });

  return {
    listings: fetchWaste.data || [],
    isLoading: fetchWaste.isLoading,
    addListing: addWasteListing.mutate,
    isAdding: addWasteListing.isPending,
  };
};
