import { ShieldCheck, Star, Award, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';

interface TrustBadgeProps {
  score: number;
  level?: 'Silver' | 'Gold' | 'Platinum';
  compact?: boolean;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({ score, level = 'Silver', compact = false }) => {
  const getLevelColor = () => {
    switch (level) {
      case 'Platinum': return 'from-indigo-600 to-primary-600';
      case 'Gold': return 'from-amber-500 to-orange-600';
      default: return 'from-sage-400 to-sage-600';
    }
  };

  if (compact) {
    return (
      <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-lg border border-emerald-100">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span className="text-[10px] font-black uppercase tracking-widest">{score}% Trust</span>
      </div>
    );
  }

  return (
    <div className={clsx(
      "relative overflow-hidden p-6 rounded-[2rem] border-none shadow-premium bg-gradient-to-br text-white",
      getLevelColor()
    )}>
      <div className="relative z-10 flex items-center justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-2 bg-white/20 w-fit px-3 py-1 rounded-full border border-white/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{level} Farmer</span>
          </div>
          
          <div>
            <h3 className="text-3xl font-black tracking-tight">{score}%</h3>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Official Reputation Score</p>
          </div>

          <div className="flex gap-4 pt-2">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" />
              <span className="text-[10px] font-black">4.9/5</span>
            </div>
            <div className="flex items-center gap-1">
              <Award className="w-3 h-3" />
              <span className="text-[10px] font-black">Certified</span>
            </div>
          </div>
        </div>

        <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center rotate-12 border border-white/20">
          <ShieldCheck className="w-12 h-12 text-white" />
        </div>
      </div>

      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[60px] -mr-16 -mt-16"></div>
    </div>
  );
};
