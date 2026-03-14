import { TrendingUp, TrendingDown, Minus, Target, BadgeCheck, AlertCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { clsx } from 'clsx';

interface RecommendationProps {
  recommendation: 'SELL' | 'HOLD' | 'STRONG_SELL' | 'STRONG_BUY';
  confidence: number;
  reason: string;
  marketTrend: 'UP' | 'DOWN' | 'STABLE';
}

export const SellHoldRecommendationCard: React.FC<RecommendationProps> = ({
  recommendation,
  confidence,
  reason,
  marketTrend
}) => {
  const isPositive = recommendation.includes('BUY') || (recommendation === 'HOLD' && marketTrend === 'UP');
  
  return (
    <Card className={clsx(
      "relative overflow-hidden border-none shadow-premium",
      isPositive ? "bg-emerald-900 text-white" : "bg-orange-900 text-white"
    )}>
      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-2 rounded-xl">
              <Target className="w-5 h-5 text-white" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">AI Recommendation</p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/10">
            <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{confidence}% Confidence</span>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-4xl font-black tracking-tight">{recommendation.replace('_', ' ')}</h3>
          <div className="flex items-center gap-2 text-white/70">
            {marketTrend === 'UP' ? <TrendingUp className="w-4 h-4 text-emerald-400" /> :
             marketTrend === 'DOWN' ? <TrendingDown className="w-4 h-4 text-red-400" /> :
             <Minus className="w-4 h-4 text-sage-400" />}
            <span className="text-sm font-medium">Market Trend: {marketTrend}</span>
          </div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-3">
          <AlertCircle className="w-5 h-5 text-white/50 shrink-0 mt-0.5" />
          <p className="text-sm font-medium leading-relaxed opacity-90">{reason}</p>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-[80px] -ml-24 -mb-24"></div>
    </Card>
  );
};
