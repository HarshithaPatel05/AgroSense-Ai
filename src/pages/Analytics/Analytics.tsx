import { 
  CloudRain, 
  Sun, 
  Wind, 
  Droplets, 
  Thermometer, 
  CloudSun,
  AlertTriangle,
  Info,
  Calendar,
  Sparkles
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { motion } from 'framer-motion';
import { useWeather, useForecast } from '../../hooks/useWeather';

export default function WeatherIntelligence() {
  const { data: weather, isLoading: weatherLoading } = useWeather();
  const { data: forecast, isLoading: forecastLoading } = useForecast();

  const forecastDays = forecast?.list?.filter((_: any, i: number) => i % 8 === 0).slice(0, 5).map((item: any) => ({
    day: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
    temp: `${Math.round(item.main.temp)}°C`,
    icon: item.weather[0].main === 'Clear' ? Sun : (item.weather[0].main === 'Rain' ? CloudRain : CloudSun),
    status: item.weather[0].description,
    rain: `${Math.round(item.pop * 100)}%`
  })) || [];

  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-sage-900">Weather Intelligence</h1>
          <p className="text-sage-500 mt-1">Localized precision forecasts and farming recommendations.</p>
        </div>
        <div className="flex items-center gap-4 bg-white px-4 py-2 border border-sage-100 rounded-2xl shadow-sm">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full border-2 border-white bg-primary-100 flex items-center justify-center text-[10px] font-bold text-primary-700">ST</div>
          </div>
          <p className="text-xs font-semibold text-sage-600">
            {weatherLoading ? 'Updating station...' : `Weather Station #${weather?.id || '402'} (Active)`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Weather Card */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-primary-600 to-primary-800 text-white border-none relative overflow-hidden p-8">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Sun className="w-12 h-12 text-primary-200" />
                <div>
                  <h2 className="text-4xl font-black">{weather ? `${Math.round(weather.main.temp)}°C` : '32°C'}</h2>
                  <p className="text-primary-100 font-medium">
                    {weather ? `${weather.weather[0].main} | ${weather.name}, ${weather.sys.country}` : 'Clear Skies | Pune, MH'}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-2 mb-1">
                    <Droplets className="w-4 h-4 text-primary-200" />
                    <span className="text-[10px] uppercase font-bold text-primary-200 tracking-wider">Humidity</span>
                  </div>
                  <p className="text-xl font-bold">{weather ? `${weather.main.humidity}%` : '45%'}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-2 mb-1">
                    <Wind className="w-4 h-4 text-primary-200" />
                    <span className="text-[10px] uppercase font-bold text-primary-200 tracking-wider">Wind</span>
                  </div>
                  <p className="text-xl font-bold">{weather ? `${Math.round(weather.wind.speed * 3.6)} km/h` : '12 km/h'}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-6 text-sage-900 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="p-1 px-2.5 bg-primary-100 text-primary-700 rounded-lg text-[10px] font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-primary-600" /> AI INSIGHT
                </span>
              </div>
              <p className="text-sm font-bold text-sage-900 border-l-4 border-primary-500 pl-3 leading-relaxed">
                {weather?.main?.temp > 30 
                  ? "High temperatures detected. Increase irrigation frequency by 15% to maintain soil moisture."
                  : "Ideal day for Nitrogen fertilization. Low wind speeds and clear skies will ensure maximum absorption."}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-sage-400 font-bold uppercase tracking-widest">Visibility</p>
                  <p className="font-bold text-primary-700">{weather ? `${weather.visibility / 1000} km` : '10 km'}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-sage-400 font-bold uppercase tracking-widest">Feels Like</p>
                  <p className="font-bold text-orange-600">{weather ? `${Math.round(weather.main.feels_like)}°C` : '34°C'}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
        </Card>

        {/* Rain Prediction Check */}
        <Card className="flex flex-col">
          <h3 className="font-bold text-sage-900 mb-6 flex items-center gap-2">
            <CloudRain className="w-5 h-5 text-blue-500" />
            Next 24h Rain Prob.
          </h3>
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80" cy="80" r="70"
                  fill="transparent"
                  stroke="#f1f5f9"
                  strokeWidth="10"
                />
                <circle
                  cx="80" cy="80" r="70"
                  fill="transparent"
                  stroke="#3b82f6"
                  strokeWidth="10"
                  strokeDasharray={440}
                  strokeDashoffset={440 * (1 - (forecast?.list[0]?.pop || 0.15))}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-blue-600">
                  {forecast ? `${Math.round(forecast.list[0].pop * 100)}%` : '15%'}
                </span>
                <span className="text-[10px] text-sage-400 font-bold uppercase tracking-widest">Probability</span>
              </div>
            </div>
            <p className="mt-8 text-sm text-center text-sage-600 font-medium">
              {forecast?.list[0]?.pop > 0.5 
                ? "Significant rain expected soon. Prepare drainage systems."
                : "Significant rain unlikely in the next few hours. Good for field work."}
            </p>
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-sage-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary-600" /> 5-Day Forecast
          </h2>
          <button className="text-xs font-bold text-primary-600 hover:underline">Full Detailed History</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {(forecastDays.length > 0 ? forecastDays : Array(5).fill({})).map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card padding="sm" className="text-center group hover:border-primary-200 transition-colors h-full">
                <p className="text-xs font-bold text-sage-400 uppercase tracking-widest mb-4">{item.day || '...'}</p>
                <div className="w-12 h-12 bg-sage-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-50 transition-colors">
                  {item.icon ? <item.icon className="w-6 h-6 text-sage-700 group-hover:text-primary-600" /> : <div className="w-6 h-6 bg-sage-200 rounded-full animate-pulse" />}
                </div>
                <p className="text-lg font-bold text-sage-900">{item.temp || '--°C'}</p>
                <p className="text-[10px] font-medium text-sage-500 mt-1 line-clamp-1">{item.status || '...'}</p>
                <div className="mt-4 pt-4 border-t border-sage-50">
                   <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-blue-500">
                    <CloudRain className="w-3 h-3" /> {item.rain || '0%'}
                   </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Extreme Weather Warnings */}
      {weather?.main?.temp > 35 && (
        <div className="bg-orange-50 border border-orange-100/50 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center shrink-0">
            <AlertTriangle className="w-8 h-8 text-orange-600" />
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="font-bold text-orange-900">Heatwave Warning</h3>
            <p className="text-sm text-orange-800 leading-relaxed">
              Temperature is currently {weather.main.temp}°C. Increase irrigation frequency to prevent crop stress. 
              Cover sensitive seedlings if possible.
            </p>
          </div>
          <button className="px-6 py-2 bg-orange-600 text-white rounded-xl text-sm font-bold hover:bg-orange-700 transition-colors">
            View Detail Protocol
          </button>
        </div>
      )}

      {/* AI Market Prediction Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-sage-900 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary-600" /> AI Market Price Predictions (30 Days)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { crop: 'Basmati Rice', current: '₹85/kg', predicted: '₹94/kg', trend: '+10.5%', color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { crop: 'Wheat', current: '₹42/kg', predicted: '₹40/kg', trend: '-4.8%', color: 'text-red-500', bg: 'bg-red-50' },
            { crop: 'Cotton', current: '₹120/kg', predicted: '₹145/kg', trend: '+20.8%', color: 'text-emerald-500', bg: 'bg-emerald-50' }
          ].map((item, i) => (
            <Card key={i} className="hover:border-primary-100 transition-all group border-sage-50">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-black text-sage-900">{item.crop}</h3>
                  <p className="text-[10px] text-sage-400 font-bold uppercase tracking-widest mt-0.5">Predicted Trend</p>
                </div>
                <div className={`px-2 py-1 ${item.bg} ${item.color} rounded-lg text-[10px] font-black`}>
                  {item.trend}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold text-sage-400 uppercase">Current</p>
                  <p className="text-sm font-bold text-sage-700">{item.current}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-sage-400 uppercase">Next 30 Days</p>
                  <p className="text-sm font-black text-primary-600">{item.predicted}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-sage-50">
                <p className="text-[9px] text-sage-500 font-medium">
                  <Info className="w-3 h-3 inline mr-1" /> Best selling window: <span className="text-primary-700 font-bold">Week 3</span>
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
