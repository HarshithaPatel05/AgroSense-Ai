import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Leaf, Mail, Lock, User, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Farmer');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: { full_name: fullName }
          }
        });
        if (error) throw error;
        
        if (data.user) {
          // Create user role in our table
          const { error: roleError } = await supabase
            .from('user_roles')
            .insert([{ user_id: data.user.id, role }]);
          if (roleError) console.error("Error setting role:", roleError);
        }
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 bg-gradient-to-b from-primary-50/30 to-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-primary-700 mb-4">
            <Leaf className="w-10 h-10" />
            <span className="text-3xl font-black tracking-tight">AgroSense AI</span>
          </div>
          <p className="text-sage-500 font-medium">
            {isLogin ? 'Welcome back! Please login to your account.' : 'Join 10,000+ farmers scaling their business.'}
          </p>
        </div>

        <Card className="shadow-premium border-primary-50">
          <form onSubmit={handleAuth} className="space-y-6">
            {!isLogin && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-400 uppercase tracking-widest">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-300" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sage-400 uppercase tracking-widest">I am a...</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-300" />
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm appearance-none"
                    >
                      <option>Farmer</option>
                      <option>Transport Owner</option>
                      <option>Storage Manager</option>
                      <option>FPO Officer</option>
                      <option>Admin</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold text-sage-400 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-300" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-sage-400 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-300" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-sage-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-100 text-sm"
                />
              </div>
            </div>

            {error && <p className="text-xs font-bold text-red-500 bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

            <Button disabled={loading} className="w-full py-4 shadow-lg gap-2 text-base">
              {loading ? 'Processing...' : isLogin ? 'Login Now' : 'Create Account'}
              {!loading && <ArrowRight className="w-5 h-5" />}
            </Button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors"
              >
                {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Login'}
              </button>
            </div>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
