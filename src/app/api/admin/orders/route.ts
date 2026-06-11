import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import prisma from '@/lib/prisma';
import { AuthUser } from '@/types/auth';

export async function GET(request: Request) {
  try {
    // ใช้ request.headers แทน headers()
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    // ตรวจสอบสิทธิ์ผู้ดูแล
    if (!session || (session.user as AuthUser).role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // ดึง query params จาก URL
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '5', 10);

    // ดึง orders จากฐานข้อมูล
    const orders = await prisma.orders.findMany({
      orderBy: { date: 'desc' },
      take: limit,
      include: {
        customers: true,
      },
    });

    // จัดรูปแบบข้อมูล
    const formattedOrders = orders.map(order => ({
      id: order.id.toString(),
      createdAt: order.date?.toISOString() || new Date().toISOString(),
      customerName: order.customers?.name || 'ไม่ระบุชื่อ',
      totalAmount: Number(order.total_amount || 0),
      status: order.status || 'processing',
    }));

    // นับจำนวนทั้งหมด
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
