import { motion } from 'framer-motion';
import { 
  Sprout, 
  TrendingUp, 
  Truck, 
  MessageSquare, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { NavLink } from 'react-router-dom';

export default function LandingPage() {
  const features = [
    {
      title: "AI Crop Advisor",
      description: "Get instant answers about crop diseases, pest control, and irrigation needs from our advanced AI.",
      icon: MessageSquare,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Marketplace",
      description: "Connect directly with buyers and sellers. Get the best market prices for your crops without middlemen.",
      icon: TrendingUp,
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Logistics Support",
      description: "Book trucks and track your shipments from farm to market with real-time updates.",
      icon: Truck,
      color: "bg-orange-50 text-orange-600"
    },
    {
      title: "Weather Intelligence",
      description: "Hyper-local weather forecasts and soil-specific farming recommendations.",
      icon: Sprout,
      color: "bg-purple-50 text-purple-600"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-40 bg-gradient-to-b from-primary-50/50 to-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-bold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary-600 animate-pulse"></span>
              NEW: AI Disease Detection is now live
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-sage-900 leading-[1.1] mb-8">
              Grow Smarter with <span className="text-primary-600">AgroSense AI</span>
            </h1>
            <p className="text-xl text-sage-600 mb-10 max-w-lg leading-relaxed">
              The all-in-one platform for modern farmers. Get AI insights, access global markets, and manage logistics effortlessly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <NavLink to="/dashboard">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  Start Farming Smarter <ArrowRight className="w-5 h-5" />
                </Button>
              </NavLink>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Watch Demo
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary-200 blur-[120px] opacity-30 rounded-full -z-10 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2000&auto=format&fit=crop" 
              alt="Dashboard Preview" 
              className="rounded-3xl shadow-premium border border-white/50"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-sage-900 mb-6">Everything you need to scale your farm</h2>
            <p className="text-sage-600 text-lg">Our platform combines cutting-edge AI with practical tools designed by farmers, for farmers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:border-primary-200 transition-colors group cursor-default">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-sage-900 mb-3">{feature.title}</h3>
                  <p className="text-sage-500 leading-relaxed text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-sage-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-sage-900 mb-8 leading-tight">
                "AgroSense AI helped me increase my yield by 40% in just one season."
              </h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center font-bold text-primary-700 text-lg">RK</div>
                <div>
                  <p className="font-bold text-sage-900">Rajesh Kumar</p>
                  <p className="text-sage-500">Tomato Farmer, Karnataka</p>
                </div>
              </div>
            </div>
            
            <div className="grid gap-6">
              {[
                "Increased crop market value by 25%",
                "Reduced water usage by 30% via AI irrigation",
                "Instant disease identification and cure",
                "Zero middlemen marketplace"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-soft border border-white/50">
                  <CheckCircle2 className="w-6 h-6 text-primary-600 shrink-0" />
                  <span className="font-medium text-sage-700 leading-tight">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-primary-900 rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8">Ready to transform your farming business?</h2>
              <p className="text-primary-100 text-xl mb-12">Join 10,000+ farmers already using AgroSense AI to build a more sustainable and profitable future.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary-900 hover:bg-primary-50">Get Started Free</Button>
                <Button size="lg" variant="ghost" className="text-white hover:bg-white/10">Talk to Sales</Button>
              </div>
            </div>
            {/* Abstract shapes */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-800 rounded-full blur-[140px] opacity-40"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800 rounded-full blur-[140px] opacity-40"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
