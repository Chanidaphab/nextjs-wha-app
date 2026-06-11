import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import prisma from '@/lib/prisma';
import { AuthUser } from '@/types/auth';

export async function GET(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || (session.user as AuthUser).role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30d';

    let days = 30;
    if (period === '7d') days = 7;
    if (period === '90d') days = 90;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const orders = await prisma.orders.findMany({
      where: {
        date: { gte: startDate },
      },
    });

    const revenueMap: Record<string, { revenue: number; orders: number }> = {};

    orders.forEach((order) => {
      if (!order.date) return;
      const dateStr = order.date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' });
      const amount = Number(order.total_amount || 0);
      
      if (!revenueMap[dateStr]) {
        revenueMap[dateStr] = { revenue: 0, orders: 0 };
      }
      revenueMap[dateStr].revenue += amount;
      revenueMap[dateStr].orders += 1;
    });

    const result = Object.entries(revenueMap).map(([date, data]) => ({
      date,
      ...data,
    })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return NextResponse.json(result);
  } catch (error) {
    console.error('Admin Revenue API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
