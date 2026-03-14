import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export interface CropListing {
  id: string;
  name: string;
  price: string;
  quantity: string;
  location: string;
  category: string;
  image: string;
  seller: string;
  created_at?: string;
}

export const useMarketplace = () => {
  const queryClient = useQueryClient();

  const fetchCrops = async () => {
    const { data, error } = await supabase
      .from('marketplace')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as CropListing[];
  };

  const listingsQuery = useQuery({
    queryKey: ['marketplace'],
    queryFn: fetchCrops,
  });

  const addListingMutation = useMutation({
    mutationFn: async (newListing: Omit<CropListing, 'id'>) => {
      const { data, error } = await supabase
        .from('marketplace')
        .insert([newListing])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onMutate: async (newListing) => {
      await queryClient.cancelQueries({ queryKey: ['marketplace'] });
      const previousCrops = queryClient.getQueryData(['marketplace']);
      
      queryClient.setQueryData(['marketplace'], (old: CropListing[] | undefined) => [
        { ...newListing, id: Math.random().toString() },
        ...(old || [])
      ]);

      return { previousCrops };
    },
    onError: (err, newListing, context) => {
      queryClient.setQueryData(['marketplace'], context?.previousCrops);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['marketplace'] });
    }
  });

  return { listingsQuery, addListingMutation };
};
