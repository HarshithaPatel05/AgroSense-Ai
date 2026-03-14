import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export const useFPO = () => {
  const fetchStats = useQuery({
    queryKey: ['fpo_stats'],
    queryFn: async () => {
      // Mock stats or join tables
      const { count: members } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
      const { count: listings } = await supabase.from('marketplace').select('*', { count: 'exact', head: true });
      const { count: transport } = await supabase.from('transport_bookings').select('*', { count: 'exact', head: true });
      
      return {
        totalMembers: members || 0,
        activeListings: listings || 0,
        pendingTransport: transport || 0,
        totalVolume: '45,200kg' // Mock
      };
    }
  });

  const fetchMembers = useQuery({
    queryKey: ['fpo_members'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('full_name');
      
      if (error) throw error;
      return data;
    }
  });

  return {
    stats: fetchStats.data,
    members: fetchMembers.data || [],
    isLoading: fetchStats.isLoading || fetchMembers.isLoading
  };
};
