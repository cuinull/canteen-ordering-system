import React, { useState } from 'react'
import { List, Avatar, Button, Dialog, Empty } from 'antd-mobile'
import { 
  UserOutline, 
  BillOutline, 
  ClockCircleOutline,
  SetOutline,
  RightOutline
} from 'antd-mobile-icons'
import useStore from '../store/useStore'
import LoginModal from '../components/LoginModal'
import OrderList from '../components/OrderList'

const ProfilePage = () => {
  const { user, isLoggedIn, logout, getUserOrders } = useStore()
  const [showLogin, setShowLogin] = useState(false)
  const [showOrders, setShowOrders] = useState(false)
  const [orderFilter, setOrderFilter] = useState('all')
  
  const orders = getUserOrders()
  
  const handleLogout = () => {
    Dialog.confirm({
      content: '确定要退出登录吗？',
      onConfirm: () => {
        logout()
      }
    })
  }
  
  const menuItems = [
    { 
      title: '历史订单', 
      icon: <BillOutline />,
      onClick: () => {
        if (!isLoggedIn) {
          setShowLogin(true)
        } else {
          setOrderFilter('all')
          setShowOrders(true)
        }
      },
      badge: orders.length > 0 ? orders.length : null
    },
    { 
      title: '待取餐', 
      icon: <ClockCircleOutline />,
      onClick: () => {
        if (!isLoggedIn) {
          setShowLogin(true)
        } else {
          setOrderFilter('pending')
          setShowOrders(true)
        }
      },
      badge: orders.filter(o => ['已支付', '准备中', '已完成'].includes(o.status)).length || null
    },
    { 
      title: '设置', 
      icon: <SetOutline />,
      onClick: () => {
        // 设置页面
      }
    }
  ]
  
  return (
    <div className="profile-page">
      {/* 用户信息区域 */}
      <div className="profile-header">
        {isLoggedIn ? (
          <div className="user-info">
            <Avatar 
              src={user?.avatar} 
              style={{ '--size': '64px' }}
            >
              {user?.nickname?.[0] || <UserOutline />}
            </Avatar>
            <div className="user-details">
              <h3>{user?.nickname || '用户'}</h3>
              <p>{user?.phone}</p>
            </div>
          </div>
        ) : (
          <div className="login-prompt">
            <Avatar style={{ '--size': '64px' }}>
              <UserOutline />
            </Avatar>
            <Button 
              color="primary" 
              size="middle"
              onClick={() => setShowLogin(true)}
              style={{ marginTop: '12px' }}
            >
              点击登录
            </Button>
          </div>
        )}
      </div>
      
      {/* 功能菜单 */}
      <List className="profile-menu">
        {menuItems.map((item, index) => (
          <List.Item
            key={index}
            prefix={item.icon}
            onClick={item.onClick}
            arrow={<RightOutline />}
            extra={item.badge && (
              <span className="menu-badge">{item.badge}</span>
            )}
          >
            {item.title}
          </List.Item>
        ))}
      </List>
      
      {/* 退出登录按钮 */}
      {isLoggedIn && (
        <div className="logout-section">
          <Button 
            block 
            color="danger" 
            fill="none"
            onClick={handleLogout}
          >
            退出登录
          </Button>
        </div>
      )}
      
      {/* 登录弹窗 */}
      <LoginModal 
        visible={showLogin}
        onClose={() => setShowLogin(false)}
      />
      
      {/* 订单列表弹窗 */}
      <OrderList
        visible={showOrders}
        onClose={() => setShowOrders(false)}
        filter={orderFilter}
      />
    </div>
  )
}

export default ProfilePage