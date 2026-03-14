import { Wallet, Landmark, TrendingUp, PieChart, Info, Plus, Loader2, ArrowUpRight, FileDown, ShieldCheck, Download } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useFinance } from '../../hooks/useFinance';
import { usePayments } from '../../hooks/usePayments';
import { clsx } from 'clsx';



export default function Finance() {
  const { loans, isLoading, applyLoan, isApplying } = useFinance();
  const [showApplyForm, setShowApplyForm] = useState(false);
  
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    applyLoan({
      amount: parseFloat(data.amount),
      purpose: data.purpose,
      tenure: parseInt(data.tenure),
      interest_rate: 8.5, // Standard rate for demo
    }, {
      onSuccess: () => {
        reset();
        setShowApplyForm(false);
      }
    });
  };

  const totalCredit = loans.reduce((acc, loan) => acc + (loan.status !== 'repaid' ? Number(loan.amount) : 0), 0);

  const { transactions } = usePayments();

  return (
    <div className="space-y-8 max-w-[1400px]">
      {/* ... existing header and cards ... */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-sage-900">Finance & Credit</h1>
          <p className="text-sage-500 mt-1">Access low-interest agricultural loans and manage your farm capital.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 px-4 border-sage-200">
            <FileDown className="w-5 h-5" /> Export PDF
          </Button>
          <Button onClick={() => setShowApplyForm(!showApplyForm)} className="gap-2 px-6 shadow-premium">
            <Landmark className="w-5 h-5" /> {showApplyForm ? 'Cancel' : 'Apply for Loan'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="bg-primary-900 text-white border-none shadow-premium overflow-hidden relative">
          <div className="relative z-10">
            <p className="text-primary-200 text-xs font-bold uppercase tracking-widest mb-2">My Escrow Balance</p>
            <h3 className="text-3xl font-black mb-6">₹1,24,500</h3>
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
              <ShieldCheck className="w-4 h-4" /> 100% Secure
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-800/50 rounded-full blur-3xl -mr-16 -mt-16"></div>
        </Card>

        <Card className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
                <p className="text-xs text-sage-500 font-bold uppercase tracking-wider">Active Loans</p>
                <p className="text-2xl font-black text-sage-900">{loans.filter(l => l.status !== 'repaid').length}</p>
            </div>
            <div className="space-y-1">
                <p className="text-xs text-sage-500 font-bold uppercase tracking-wider">Total Indebtedness</p>
                <p className="text-2xl font-black text-sage-900">₹{totalCredit.toLocaleString()}</p>
            </div>
            <div className="space-y-1">
                <p className="text-xs text-sage-500 font-bold uppercase tracking-wider">Pending Payouts</p>
                <p className="text-2xl font-black text-primary-600">₹85,200</p>
            </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className={showApplyForm ? 'block' : 'hidden lg:block'}>
          <Card className="border-primary-100 shadow-premium sticky top-6">
            <h2 className="text-xl font-bold text-sage-900 mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5 text-primary-600" />
              Loan Application
            </h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Required Amount (₹)</label>
                <input 
                  {...register('amount', { required: true })}
                  type="number"
                  placeholder="e.g. 50000" 
                  className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Purpose</label>
                <select 
                  {...register('purpose', { required: true })}
                  className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                >
                  <option>Seeds & Fertilizer Buy</option>
                  <option>Equipment Purchase</option>
                  <option>Irrigation Setup</option>
                  <option>Livestock Expansion</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-sage-500 uppercase tracking-wider">Tenure (Months)</label>
                <select 
                  {...register('tenure', { required: true })}
                  className="w-full px-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                >
                  <option value="6">6 Months</option>
                  <option value="12">12 Months (1 Year)</option>
                  <option value="24">24 Months (2 Years)</option>
                  <option value="36">36 Months (3 Years)</option>
                </select>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase">Est. Interest</span>
                    <span className="text-xs font-black text-emerald-800">8.5% p.a.</span>
                </div>
                <p className="text-[10px] text-emerald-600">Special seasonal rate for FPO members.</p>
              </div>

              <div className="pt-4">
                <Button disabled={isApplying} className="w-full py-4 text-lg shadow-lg">
                  {isApplying ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Submit for Review'}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-sage-900">Application Status</h2>
            <div className="space-y-4">
              {isLoading ? (
                <div className="flex justify-center p-12">
                  <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
                </div>
              ) : loans.length === 0 ? (
                <Card className="text-center p-12 bg-sage-50/30 border-dashed border-sage-200">
                  <Landmark className="w-12 h-12 text-sage-200 mx-auto mb-4" />
                  <p className="text-sage-500 font-medium">No active loan applications.</p>
                </Card>
              ) : (
                <AnimatePresence initial={false}>
                  {loans.map((loan, idx) => (
                    <motion.div
                      key={loan.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Card className="hover:border-primary-100 transition-all group">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                                    <Wallet className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-sage-900">₹{Number(loan.amount).toLocaleString()}</p>
                                    <p className="text-[10px] text-sage-400 font-bold uppercase tracking-widest">{loan.purpose}</p>
                                </div>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                loan.status === 'disbursed' ? 'bg-emerald-100 text-emerald-700' : 
                                loan.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-primary-100 text-primary-700'
                            }`}>
                                {loan.status}
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-sage-50">
                          <div className="flex gap-6">
                              <div className="space-y-0.5">
                                  <p className="text-[9px] uppercase font-bold text-sage-400">Tenure</p>
                                  <p className="text-xs font-bold text-sage-700">{loan.tenure} Months</p>
                              </div>
                              <div className="space-y-0.5">
                                  <p className="text-[9px] uppercase font-bold text-sage-400">Interest</p>
                                  <p className="text-xs font-bold text-sage-700">{loan.interest_rate}%</p>
                              </div>
                              <div className="space-y-0.5">
                                  <p className="text-[9px] uppercase font-bold text-sage-400">Applied on</p>
                                  <p className="text-xs font-bold text-sage-700">{new Date(loan.created_at).toLocaleDateString()}</p>
                              </div>
                          </div>
                          <Button variant="ghost" className="text-primary-600 text-[10px] font-black uppercase tracking-widest p-0 flex items-center gap-1">
                              Details <ArrowUpRight className="w-3 h-3" />
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-sage-900">Transaction History</h2>
              <button className="text-[10px] font-black uppercase text-primary-600 hover:underline">View All</button>
            </div>
            
            <div className="space-y-3">
              {[
                { type: 'Escrow Lock', amount: '+₹45,000', label: 'Grapes Order #TX-4921', status: 'Locked' },
                { type: 'Payout', amount: '-₹1,20,000', label: 'Rice Sale #TX-8820', status: 'Completed' },
                { type: 'Service Fee', amount: '-₹450', label: 'Logistics #LG-3112', status: 'Paid' },
              ].map((tx, i) => (
                <Card key={i} className="py-3 px-5 border-sage-50 group hover:border-primary-100 transition-all cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={clsx(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        tx.amount.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-sage-50 text-sage-500"
                      )}>
                        {tx.type === 'Escrow Lock' ? <ShieldCheck className="w-5 h-5" /> : <Download className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-xs font-black text-sage-900 uppercase tracking-tight">{tx.type}</p>
                        <p className="text-[10px] text-sage-400 font-bold">{tx.label}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={clsx(
                        "text-sm font-black",
                        tx.amount.startsWith('+') ? "text-emerald-600" : "text-sage-900"
                      )}>{tx.amount}</p>
                      <p className="text-[9px] text-sage-400 font-bold uppercase">{tx.status}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-emerald-50 border-emerald-100 border-dashed">
                  <div className="flex gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shrink-0 shadow-sm border border-emerald-50">
                          <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                          <p className="text-xs font-black text-emerald-900 uppercase">Save on Interest</p>
                          <p className="text-[11px] text-emerald-700 mt-1">Repay within 6 months to get a 2% interest cashback.</p>
                      </div>
                  </div>
              </Card>
              <Card className="bg-blue-50 border-blue-100 border-dashed">
                  <div className="flex gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shrink-0 shadow-sm border border-blue-50">
                          <PieChart className="w-5 h-5" />
                      </div>
                      <div>
                          <p className="text-xs font-black text-blue-900 uppercase">Credit Advisor</p>
                          <p className="text-[11px] text-blue-700 mt-1">Maintain 90% yield accuracy to boost limit by ₹2L.</p>
                      </div>
                  </div>
              </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
