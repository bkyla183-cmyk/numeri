import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts';

export interface ChartDatum {
  rank: number;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  count: number;
  sharePct: number;
}

const BAR_COLORS = ['#0d9488', '#14b8a6', '#4f46e5', '#6366f1', '#64748b'];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: ChartDatum }>;
}

const ChartTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 shadow-lg text-xs space-y-1 max-w-[230px]">
      <div className="font-semibold text-slate-900 dark:text-slate-100 leading-snug">
        #{item.rank} {item.name}
      </div>
      <div className="text-[11px] text-slate-500 dark:text-slate-400 capitalize">
        {item.category}
      </div>
      <div className="pt-1 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4 font-mono tabular-nums">
        <span className="font-bold text-teal-600 dark:text-teal-400">
          {`${item.count} ${item.count === 1 ? 'use' : 'uses'}`}
        </span>
        <span className="text-slate-500 dark:text-slate-400">
          {item.sharePct}% share
        </span>
      </div>
    </div>
  );
};

interface InnerProps {
  data: ChartDatum[];
  onSelectCalculator: (slug: string) => void;
}

export const TopUsedCalculatorsBarChart: React.FC<InnerProps> = ({
  data,
  onSelectCalculator,
}) => {
  return (
    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 42, left: 4, bottom: 8 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          horizontal={false}
          stroke="rgba(148, 163, 184, 0.25)"
        />
        <XAxis
          type="number"
          allowDecimals={false}
          tick={{ fill: '#64748b', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="shortName"
          width={136}
          tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ fill: 'rgba(13, 148, 136, 0.08)' }}
          content={<ChartTooltip />}
        />
        <Bar
          dataKey="count"
          radius={[0, 6, 6, 0]}
          maxBarSize={30}
          className="cursor-pointer"
          onClick={(entryData) => {
            const slug = (entryData as unknown as { slug?: string })?.slug;
            if (slug) onSelectCalculator(slug);
          }}
        >
          {data.map((entry, idx) => (
            <Cell
              key={entry.slug}
              fill={BAR_COLORS[idx % BAR_COLORS.length]}
            />
          ))}
          <LabelList
            dataKey="count"
            position="right"
            fill="#64748b"
            fontSize={11}
            fontWeight={600}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
