import type { Metadata } from 'next'
import { OrderStatusView } from '@/components/order-status-view'

export const metadata: Metadata = {
  title: 'Order Status | BESEGEM',
  robots: {
    index: false,
    follow: false,
  },
}

export default function OrderStatusRoute() {
  return <OrderStatusView />
}
