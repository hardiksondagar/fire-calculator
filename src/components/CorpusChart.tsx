import type { SimulationYear } from '@/types';
import { formatIndianCurrency } from '@/lib/utils';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

interface CorpusChartProps {
  data: SimulationYear[];
}

export function CorpusChart({ data }: CorpusChartProps) {
  // Transform data for Recharts
  const chartData = data.map((year) => ({
    age: year.age,
    corpus: Math.round(year.corpus),
    status: year.status,
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-xl border border-white/10 bg-[#1a1a1a]/95 backdrop-blur-md p-4 shadow-2xl">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Age {data.age}</span>
            {data.status && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wide border ${
                data.status === 'Working'
                  ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                  : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              }`}>
                {data.status}
              </span>
            )}
          </div>
          <p className="text-xl font-mono font-bold text-white tracking-tight">
            {formatIndianCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom Y-axis tick formatter
  const formatYAxis = (value: number) => {
    if (value === 0) return '0';
    if (value >= 10000000) return `${(value / 10000000).toFixed(0)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(0)}L`;
    return `${value}`;
  };

  return (
    <div className="w-full h-[400px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="corpusGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#34d399" stopOpacity={0.05} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="rgba(255,255,255,0.05)"
          />

          <XAxis
            dataKey="age"
            tickLine={false}
            axisLine={false}
            tick={{ fill: '#525252', fontSize: 12 }}
            dy={10}
          />

          <YAxis
            tickFormatter={formatYAxis}
            tickLine={false}
            axisLine={false}
            tick={{ fill: '#525252', fontSize: 12 }}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '5 5' }}
          />

          <Area
            type="monotone"
            dataKey="corpus"
            stroke="#34d399"
            strokeWidth={3}
            fill="url(#corpusGradient)"
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
