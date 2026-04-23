
import React from 'react';
import { Order } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format, parseISO } from 'date-fns';

interface OrderCardProps {
  order: Order;
}

const OrderStatusBadge: React.FC<{ status: string }> = ({ status }) => {
  switch (status) {
    case 'pending':
      return <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-300">Pending</Badge>;
    case 'accepted':
      return <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-300">Accepted</Badge>;
    case 'preparing':
      return <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-300">Preparing</Badge>;
    case 'out_for_delivery':
      return <Badge variant="outline" className="bg-orange-100 text-orange-800 border-orange-300">Out for Delivery</Badge>;
    case 'delivered':
      return <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300">Delivered</Badge>;
    case 'cancelled':
      return <Badge variant="outline" className="bg-red-100 text-red-800 border-red-300">Cancelled</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
  const dateCreated = parseISO(order.createdAt);

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">Order #{order.id}</CardTitle>
          <OrderStatusBadge status={order.status} />
        </div>
        <div className="text-sm text-gray-500">
          {format(dateCreated, 'MMM d, yyyy • h:mm a')}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between items-center">
              <div>
                <span className="font-medium">{item.quantity}x </span>
                <span>{item.menuItem.name}</span>
              </div>
              <div className="text-gray-700">${item.subtotal.toFixed(2)}</div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="border-t pt-3 flex justify-between">
        <div className="text-sm">
          <strong className="block">Delivery Address:</strong>
          <span className="text-gray-700">{order.deliveryAddress}</span>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Total</div>
          <div className="font-bold">${order.totalPrice.toFixed(2)}</div>
        </div>
      </CardFooter>
    </Card>
  );
};

export default OrderCard;
