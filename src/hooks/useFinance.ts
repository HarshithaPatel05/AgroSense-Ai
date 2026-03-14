import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export interface Loan {
  id: string;
  user_id: string;
  amount: number;
  purpose: string;
  status: 'pending' | 'approved' | 'disbursed' | 'repaid';
  interest_rate: number;
  tenure: number;
  created_at: string;
}

export const useFinance = () => {
  const queryClient = useQueryClient();

  const fetchLoans = useQuery({
    queryKey: ['loans'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('loans')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Loan[];
    },
  });

  const applyLoan = useMutation({
    mutationFn: async (newLoan: Partial<Loan>) => {
      const { data, error } = await supabase
        .from('loans')
        .insert([newLoan])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onMutate: async (newLoan) => {
      await queryClient.cancelQueries({ queryKey: ['loans'] });
      const previousLoans = queryClient.getQueryData(['loans']);
      
      queryClient.setQueryData(['loans'], (old: any) => [
        { ...newLoan, id: Math.random().toString(), status: 'pending', created_at: new Date().toISOString() },
        ...(old || [])
      ]);

      return { previousLoans };
    },
    onError: (err, newLoan, context) => {
      queryClient.setQueryData(['loans'], context?.previousLoans);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['loans'] });
    },
  });

  return {
    loans: fetchLoans.data || [],
    isLoading: fetchLoans.isLoading,
    applyLoan: applyLoan.mutate,
    isApplying: applyLoan.isPending,
  };
};
