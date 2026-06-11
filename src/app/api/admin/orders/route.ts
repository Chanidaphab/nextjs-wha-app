import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const requestHeaders = await headers();

    const session = await auth.api.getSession({
      headers: requestHeaders,
    });

    if (!session || (session.user as any).role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '5');

    const orders = await prisma.orders.findMany({
      orderBy: { date: 'desc' },
      take: limit,
      include: {
        customers: true,
      },
    });

    const formattedOrders = orders.map(order => ({
      id: order.id.toString(),
      createdAt: order.date?.toISOString() || new Date().toISOString(),
      customerName: order.customers?.name || 'ไม่ระบุชื่อ',
      totalAmount: Number(order.total_amount || 0),
      status: order.status || 'processing',
    }));

    const total = await prisma.orders.count();

    return NextResponse.json({
      orders: formattedOrders,
      total,
    });
  } catch (error) {
    console.error('Admin Orders API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
