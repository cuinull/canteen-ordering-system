import React from 'react'
import { Modal, List, Tag, Empty, Button } from 'antd-mobile'
import useStore from '../store/useStore'

const OrderList = ({ visible, onClose, filter = 'all' }) => {
  const { getUserOrders } = useStore()
  const orders = getUserOrders()
  
  const filteredOrders = filter === 'all' 
    ? orders 
    : filter === 'pending'
    ? orders.filter(o => ['已支付', '准备中', '已完成'].includes(o.status))
    : orders.filter(o => o.status === filter)
  
  const getStatusColor = (status) => {
    const statusColors = {
      '待支付': 'warning',
      '已支付': 'primary',
      '准备中': 'primary',
      '已完成': 'success',
      '已取餐': 'default'
    }
    return statusColors[status] || 'default'
  }
  
  const formatTime = (timeString) => {
    const date = new Date(timeString)
    return date.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  return (
    <Modal
      visible={visible}
      onClose={onClose}
      title={filter === 'pending' ? '待取餐订单' : '历史订单'}
      bodyStyle={{ height: '60vh', overflow: 'auto' }}
      content={
        filteredOrders.length === 0 ? (
          <Empty description="暂无订单" />
        ) : (
          <List>
            {filteredOrders.map((order) => (
              <List.Item
                key={order.id}
                className="order-item"
                arrow={false}
                description={
                  <div className="order-details">
                    <div className="order-time">{formatTime(order.createTime)}</div>
                    <div className="order-items">
                      {order.items.map((item, index) => (
                        <span key={index}>
                          {item.name} x{item.quantity}
                          {index < order.items.length - 1 && '、'}
                        </span>
                      ))}
                    </div>
                  </div>
                }
                extra={
                  <div className="order-extra">
                    <div className="order-total">¥{order.total.toFixed(2)}</div>
                    <Tag color={getStatusColor(order.status)}>{order.status}</Tag>
                  </div>
                }
              >
                <div className="order-header">
                  <span className="order-no">订单号：{order.orderNo || order.id}</span>
                </div>
              </List.Item>
            ))}
          </List>
        )
      }
    />
  )
}

export default OrderList