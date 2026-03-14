import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export interface PaymentRecord {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: 'locked' | 'released' | 'refunded' | 'payout_pending';
  buyer_id: string;
  seller_id: string;
  created_at: string;
}

export const usePayments = () => {
  const queryClient = useQueryClient();

  const fetchTransactions = useQuery({
    queryKey: ['payments'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as PaymentRecord[];
    }
  });

  const createPayment = useMutation({
    mutationFn: async (payment: Omit<PaymentRecord, 'id' | 'created_at'>) => {
      const { data, error } = await supabase
        .from('payments')
        .insert([{ ...payment, status: 'locked' }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] });
    }
  });

  const releasePayment = useMutation({
    mutationFn: async (paymentId: string) => {
      const { data, error } = await supabase
        .from('payments')
        .update({ status: 'released' })
        .eq('id', paymentId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] });
    }
  });

  return {
    transactions: fetchTransactions.data || [],
    isLoading: fetchTransactions.isLoading,
    createPayment: createPayment.mutate,
    releasePayment: releasePayment.mutate,
    isProcessing: createPayment.isPending || releasePayment.isPending
  };
};
