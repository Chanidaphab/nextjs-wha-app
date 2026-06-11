'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { RevenuePoint } from '@/types/admin';

type RevenueChartProps = {
  data: RevenuePoint[] | null;
  loading: boolean;
};

export default function RevenueChart({ data, loading }: RevenueChartProps) {
  if (loading) {
    return (
      <Card className="p-6 h-[400px] flex items-center justify-center">
        <Skeleton className="h-64 w-full" />
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card className="p-6 h-[400px] flex items-center justify-center">
        <p className="text-muted-foreground">ไม่มีข้อมูลรายได้สำหรับช่วงเวลานี้</p>
      </Card>
    );
  }

  return (
    <Card className="p-6 h-[400px]">
      <div className="h-full w-full pb-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="date" 
              tickLine={false} 
              axisLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(value) => `${value.toLocaleString()} ฿`}
               tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
             <Tooltip 
                formatter={(value: unknown) => [`${Number(value)?.toLocaleString() ?? 0} ฿`, 'รายได้']}
               labelStyle={{ color: 'hsl(var(--foreground))' }}
             />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2} 
              dot={{ r: 4 }} 
              activeDot={{ r: 6 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
