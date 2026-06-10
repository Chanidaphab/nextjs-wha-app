import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/lib/utils";
import { AdminOrderItem } from "@/types/admin";

type RecentOrdersTableProps = {
  orders: AdminOrderItem[] | null;
  loading: boolean;
};

const statusMap: Record<AdminOrderItem['status'], { label: string; variant: 'outline' | 'secondary' | 'destructive' | 'default' }> = {
  pending: { label: 'รอดำเนินการ', variant: 'secondary' },
  completed: { label: 'เสร็จสิ้น', variant: 'default' },
  cancelled: { label: 'ยกเลิก', variant: 'destructive' },
};

export function RecentOrdersTable({ orders, loading }: RecentOrdersTableProps) {
  if (loading) {
    return (
      <Card className="p-6">
        <div className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </Card>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <Card className="p-6 text-center text-muted-foreground">
        ไม่มีรายการสั่งซื้อล่าสุด
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>วันที่</TableHead>
            <TableHead>ลูกค้า</TableHead>
            <TableHead className="text-right">ยอดรวม</TableHead>
            <TableHead className="text-center">สถานะ</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>{new Date(order.createdAt).toLocaleDateString('th-TH')}</TableCell>
              <TableCell>{order.customerName}</TableCell>
              <TableCell className="text-right">
                {formatCurrency(order.totalAmount)}
              </TableCell>
              <TableCell className="text-center">
                <Badge variant={statusMap[order.status].variant}>
                  {statusMap[order.status].label}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
