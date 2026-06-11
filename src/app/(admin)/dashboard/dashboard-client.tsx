'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { 
  FiTrendingUp, 
  FiShoppingBag, 
  FiClock, 
  FiUsers, 
  FiAlertCircle 
} from 'react-icons/fi';
import { KpiCard } from '@/components/admin/kpi-card';
import { PeriodSelector } from '@/components/admin/period-selector';
import { RecentOrdersTable } from '@/components/admin/recent-orders-table';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { AdminStats, RevenuePoint, AdminOrderItem } from '@/types/admin';

const RevenueChart = dynamic(() => import('@/components/admin/revenue-chart'), { ssr: false });

export default function DashboardClient() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  const [revenue, setRevenue] = useState<RevenuePoint[]>([]);
  const [revenueLoading, setRevenueLoading] = useState(true);
  const [revenueError, setRevenueError] = useState<string | null>(null);
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  const [orders, setOrders] = useState<AdminOrderItem[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  const fetchStatsAndOrders = useCallback(async () => {
    setStatsError(null);
    setOrdersError(null);
    
    try {
      const [statsRes, ordersRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/orders?limit=5')
      ]);

      if (!statsRes.ok || !ordersRes.ok) throw new Error('Failed to fetch dashboard data');

      const statsData = await statsRes.json();
      const ordersData = await ordersRes.json();

      setStats(statsData);
      setOrders(ordersData.orders);
    } catch (err) {
      setStatsError(err instanceof Error ? err.message : 'An unknown error occurred');
      setOrdersError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setStatsLoading(false);
      setOrdersLoading(false);
    }
  }, []);

  const fetchRevenue = useCallback(async () => {
    setRevenueLoading(true);
    setRevenueError(null);
    try {
      const res = await fetch(`/api/admin/revenue?period=${period}`);
      if (!res.ok) throw new Error('Failed to fetch revenue data');
      const data = await res.json();
      setRevenue(data);
    } catch (err) {
      setRevenueError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setRevenueLoading(false);
    }
  }, [period]);

  useEffect(() => {
    const init = async () => {
      await fetchStatsAndOrders();
      await fetchRevenue();
    };
    init();

    const interval = setInterval(fetchStatsAndOrders, 30000);
    return () => clearInterval(interval);
  }, [fetchStatsAndOrders, fetchRevenue]);

  if (statsError || ordersError || revenueError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <FiAlertCircle className="w-12 h-12 text-destructive" />
        <p className="text-lg font-medium">{statsError || ordersError || revenueError || 'เกิดข้อผิดพลาดในการโหลดข้อมูล'}</p>
        <Button onClick={() => {
          fetchStatsAndOrders();
          fetchRevenue();
        }}>ลองใหม่อีกครั้ง</Button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <div className="flex items-center gap-2">
          <PeriodSelector value={period} onChange={setPeriod} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard 
          title="ยอดขายวันนี้" 
          value={stats ? formatCurrency(stats.todaySales) : '฿0.00'} 
          loading={statsLoading} 
          icon={<FiTrendingUp className="w-4 h-4" />} 
        />
        <KpiCard 
          title="คำสั่งซื้อวันนี้" 
          value={stats ? stats.todayOrders : '0'} 
          loading={statsLoading} 
          icon={<FiShoppingBag className="w-4 h-4" />} 
        />
        <KpiCard 
          title="คำสั่งซื้อที่ค้างอยู่" 
          value={stats ? stats.pendingOrders : '0'} 
          loading={statsLoading} 
          icon={<FiClock className="w-4 h-4" />} 
        />
        <KpiCard 
          title="จำนวนผู้ใช้ทั้งหมด" 
          value={stats ? stats.totalUsers : '0'} 
          loading={statsLoading} 
          icon={<FiUsers className="w-4 h-4" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">สถิติรายได้</h2>
            {revenueError && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <FiAlertCircle className="w-4 h-4" />
                <span>{revenueError}</span>
              </div>
            )}
          </div>
          <RevenueChart data={revenue} loading={revenueLoading} />
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">รายการสั่งซื้อล่าสุด</h2>
            {ordersError && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <FiAlertCircle className="w-4 h-4" />
                <span>{ordersError}</span>
              </div>
            )}
          </div>
          <RecentOrdersTable orders={orders} loading={ordersLoading} />
        </div>
      </div>
    </div>
  );
}
