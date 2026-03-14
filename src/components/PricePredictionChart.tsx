import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import { Card } from './ui/Card';
import { LineChart } from 'lucide-react';

interface PricePoint {
  date: string;
  actual?: number;
  predicted?: number;
}

interface PricePredictionChartProps {
  data: PricePoint[];
  cropName: string;
}

export const PricePredictionChart: React.FC<PricePredictionChartProps> = ({ data, cropName }) => {
  return (
    <Card className="h-[450px] flex flex-col p-8 border-sage-100 shadow-premium">

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">

        <div>
          <h3 className="text-xl font-black text-sage-900 flex items-center gap-2">
            <LineChart className="w-5 h-5 text-primary-600" />
            {cropName} Price Forecast
          </h3>

          <p className="text-xs text-sage-500 font-medium mt-1 uppercase tracking-widest">
            30-Day Predictive Analysis
          </p>
        </div>

        <div className="flex items-center gap-6">

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary-500 shadow-sm shadow-primary-200"></div>
            <span className="text-[10px] font-black text-sage-400 uppercase tracking-widest">
              Predicted
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-sage-200"></div>
            <span className="text-[10px] font-black text-sage-400 uppercase tracking-widest">
              Actual
            </span>
          </div>

        </div>
      </div>

      <div
        style={{ width: "100%", height: 350, minWidth: 0 }}
        className="flex-1 -ml-6 -mb-4"
      >
        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <defs>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#059669" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f1f5f9"
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
              tickFormatter={(value) => `₹${value}`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                border: 'none',
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
              }}
              itemStyle={{
                fontSize: '12px',
                fontWeight: 900,
                textTransform: 'uppercase'
              }}
            />

            <Area
              type="monotone"
              dataKey="actual"
              stroke="#cbd5e1"
              strokeWidth={3}
              fill="transparent"
              dot={{
                r: 4,
                fill: '#fff',
                stroke: '#cbd5e1',
                strokeWidth: 2
              }}
            />

            <Area
              type="monotone"
              dataKey="predicted"
              stroke="#059669"
              strokeWidth={4}
              fillOpacity={1}
              fill="url(#colorPredicted)"
              dot={{
                r: 6,
                fill: '#fff',
                stroke: '#059669',
                strokeWidth: 3
              }}
            />

          </AreaChart>

        </ResponsiveContainer>
      </div>

    </Card>
  );
};
