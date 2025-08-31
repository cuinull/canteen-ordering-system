import React, { useState } from 'react'
import { Modal, List, Button, Toast, Dialog } from 'antd-mobile'
import useStore from '../store/useStore'
import api from '../services/api'

const CheckoutModal = ({ visible, onClose }) => {
  const { cart, createOrder, updateOrderStatus, isLoggedIn, user } = useStore()
  const [loading, setLoading] = useState(false)
  
  const handleCheckout = async () => {
    if (!isLoggedIn) {
      Toast.show('请先登录')
      return
    }
    
    setLoading(true)
    try {
      // 创建订单
      const order = createOrder({
        deliveryTime: new Date(Date.now() + 30 * 60 * 1000).toISOString() // 30分钟后
      })
      
      // 调用API创建订单
      const result = await api.createOrder(order)
      
      if (result.success) {
        // 更新订单状态
        updateOrderStatus(order.id, '已确认')
        Toast.show({
          icon: 'success',
          content: '预订成功'
        })
        
        // 模拟订单状态流转
        setTimeout(() => {
          updateOrderStatus(order.id, '准备中')
        }, 2000)
        
        setTimeout(() => {
          updateOrderStatus(order.id, '已完成')
          Toast.show('您的订单已准备完成，请及时取餐')
        }, 10000)
        
        onClose()
        Toast.show('可在"我的"页面查看订单状态')
      }
    } catch (error) {
      Toast.show('创建订单失败，请重试')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <Modal
      visible={visible}
      onClose={onClose}
      title="确认订单"
      content={
        <div className="checkout-modal">
          <List header="订单详情">
            {cart.map((item) => (
              <List.Item
                key={item.id}
                description={`数量: ${item.quantity}`}
              >
                {item.name}
              </List.Item>
            ))}
          </List>
          
          <div className="checkout-summary">
            <div className="summary-row">
              <span>合计数量</span>
              <span>{cart.reduce((sum, item) => sum + item.quantity, 0)} 份</span>
            </div>
          </div>
          
          {isLoggedIn && (
            <div className="delivery-info">
              <p>取餐人：{user?.nickname}</p>
              <p>手机号：{user?.phone}</p>
              <p>预计取餐时间：30分钟后</p>
            </div>
          )}
        </div>
      }
      actions={[
        {
          key: 'cancel',
          text: '取消',
          onClick: onClose
        },
        {
          key: 'confirm',
          text: '确认预订',
          color: 'primary',
          onClick: handleCheckout,
          disabled: loading
        }
      ]}
    />
  )
}

export default CheckoutModal