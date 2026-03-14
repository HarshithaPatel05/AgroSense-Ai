import React, { useState } from 'react';
import { ShoppingBag, CreditCard, ShieldCheck, CheckCircle2, Loader2, X, Info } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { usePayments } from '../hooks/usePayments';

interface OrderPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  crop: {
    id: string;
    name: string;
    price: string;
    seller: string;
    seller_id?: string;
  };
}

export const OrderPaymentModal: React.FC<OrderPaymentModalProps> = ({ isOpen, onClose, crop }) => {
  const [step, setStep] = useState<'review' | 'payment' | 'success'>('review');
  const { createPayment, isProcessing } = usePayments();
  const priceValue = parseInt(crop.price.replace(/[^0-9]/g, ''));

  const handlePayment = async () => {
    try {
      // In real scenario, integrate Razorpay/Stripe here
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await createPayment({
        order_id: crop.id,
        amount: priceValue,
        currency: 'INR',
        buyer_id: 'current_user_id', // Should come from useAuth
        seller_id: crop.seller_id || 'seller_user_id',
        status: 'locked'
      });

      setStep('success');
    } catch (error) {
      console.error("Payment failed", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-sage-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-premium overflow-hidden"
      >
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-sage-900 tracking-tight">
              {step === 'success' ? 'Payment Secure' : 'Confirm Purchase'}
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-sage-50 rounded-xl transition-colors">
              <X className="w-6 h-6 text-sage-400" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {step === 'review' && (
              <motion.div 
                key="review"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex gap-4 p-4 bg-sage-50 rounded-2xl">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-primary-600 shadow-sm">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sage-900">{crop.name}</h3>
                    <p className="text-xs text-sage-500 font-medium">Seller: {crop.seller}</p>
                    <p className="text-lg font-black text-primary-700 mt-1">{crop.price}</p>
                  </div>
                </div>

                <Card className="bg-primary-50/50 border-primary-100 flex gap-4">
                  <ShieldCheck className="w-6 h-6 text-primary-600 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-primary-900">Escrow Protected</h4>
                    <p className="text-xs text-primary-700/70 mt-0.5">Your payment is held securely in escrow. It will only be released to the farmer after you confirm delivery.</p>
                  </div>
                </Card>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-sage-500 font-medium">Platform Fee (2%)</span>
                    <span className="text-sage-900 font-bold">₹{(priceValue * 0.02).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-sage-500 font-medium">Logistics Estimate</span>
                    <span className="text-sage-900 font-bold">₹450.00</span>
                  </div>
                  <div className="flex justify-between text-lg pt-3 border-t border-sage-100">
                    <span className="font-black text-sage-900">Total Payable</span>
                    <span className="font-black text-primary-600">₹{(priceValue * 1.02 + 450).toFixed(2)}</span>
                  </div>
                </div>

                <Button onClick={() => setStep('payment')} className="w-full py-4 text-lg">
                  Proceed to Payment
                </Button>
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div 
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="p-6 border-2 border-primary-100 bg-primary-50/10 rounded-2xl">
                   <div className="flex items-center gap-4 mb-4">
                     <CreditCard className="w-6 h-6 text-primary-600" />
                     <h3 className="font-bold text-sage-900">Secure Checkout</h3>
                   </div>
                   <p className="text-sm text-sage-600 mb-6 font-medium">You're paying with your registered bank account via Razorpay Secure.</p>
                   
                   <div className="space-y-3">
                     <div className="p-4 bg-white border border-sage-100 rounded-xl flex items-center justify-between">
                       <span className="text-xs font-bold text-sage-400 uppercase">Order Ref</span>
                       <span className="text-xs font-mono font-bold text-sage-900">{crop.id.toUpperCase().slice(0, 10)}</span>
                     </div>
                   </div>
                </div>

                <Button onClick={handlePayment} disabled={isProcessing} className="w-full py-4 text-lg gap-3">
                  {isProcessing ? <Loader2 className="w-6 h-6 animate-spin" /> : <ShieldCheck className="w-6 h-6" />}
                  {isProcessing ? 'Securing Funds...' : 'Pay with Escrow'}
                </Button>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-sage-900">Funds Locked!</h3>
                  <p className="text-sage-500 font-medium mt-2">Your payment is now in the secure escrow account. The farmer has been notified to ship your crop.</p>
                </div>
                
                <div className="bg-sage-50 p-4 rounded-2xl flex items-start gap-3 text-left">
                  <Info className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-sage-600 leading-relaxed font-medium">Tracking for this order will be available in your <span className="text-primary-600 font-bold">My Purchases</span> section once the shipment is booked.</p>
                </div>

                <Button onClick={onClose} variant="secondary" className="w-full py-4">
                  Return to Marketplace
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
