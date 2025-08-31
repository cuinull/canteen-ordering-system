import React, { useState } from 'react'
import { Card, Tabs, List, Button, Tag, Divider, Toast, Image, ProgressBar } from 'antd-mobile'
import { ShopbagOutline, ClockCircleOutline, TruckOutline } from 'antd-mobile-icons'
import { motion } from 'framer-motion'
import useStore from '../store/useStore'
import PastryOrder from '../components/PastryOrder'

const HomePage = () => {
  const { weeklyMenu, todayTakeaway, pastries } = useStore()
  const [showOrder, setShowOrder] = useState(false)
  const [activeTab, setActiveTab] = useState('menu')
  
  // 获取今天是星期几
  const getDayOfWeek = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
    const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    const today = new Date().getDay()
    return { key: days[today], name: dayNames[today] }
  }
  
  const currentDay = getDayOfWeek()
  const todayMenu = weeklyMenu[currentDay.key] || {}
  
  // 获取当前是周几的索引（周一到周末）
  const weekDayIndex = (() => {
    const day = new Date().getDay()
    if (day === 0) return 5 // 周日归到周末
    if (day === 6) return 5 // 周六归到周末
    return day - 1 // 周一到周五
  })()
  
  const [selectedDay, setSelectedDay] = useState(weekDayIndex)
  
  // 每周菜单Tab组件
  const WeeklyMenuTab = () => (
    <div className="weekly-menu-section">
      {/* 今日外带 */}
      <Card className="takeaway-card">
        <div className="takeaway-header">
          <TruckOutline style={{ color: '#52c41a', fontSize: 20 }} />
          <span className="takeaway-title">今日外带</span>
        </div>
        <div className="takeaway-content">
          <div className="takeaway-info">
            <h3>{todayTakeaway.name}</h3>
            <p>{todayTakeaway.description}</p>
          </div>
          <Image 
            src={todayTakeaway.image} 
            className="takeaway-image"
            fit="cover"
          />
        </div>
      </Card>
      
      {/* 今日菜单 */}
      <Card title={`今日菜单（${currentDay.name}）`} className="today-menu-card">
        <div className="menu-section">
          <div className="menu-time-slot">
            <h4>早餐（08:20 - 09:00）</h4>
            <div className="menu-grid">
              {todayMenu.breakfast?.map((item, index) => (
                <div key={index} className="menu-grid-item">
                  {item}
                </div>
              ))}
            </div>
          </div>
          
          <Divider />
          
          <div className="menu-time-slot">
            <h4>午餐（12:00 - 12:40）</h4>
            <div className="menu-grid">
              {todayMenu.lunch?.map((item, index) => (
                <div key={index} className="menu-grid-item lunch">
                  {item}
                </div>
              ))}
            </div>
            {todayMenu.soup && (
              <div className="menu-soup-card">
                <div className="soup-icon">🍲</div>
                <div className="soup-info">
                  <span className="soup-label">今日汤品</span>
                  <span className="soup-name">{todayMenu.soup}</span>
                </div>
              </div>
            )}
          </div>
          
          <Divider />
          
          <div className="menu-time-slot">
            <h4>外带</h4>
            <div className="menu-grid">
              <div className="menu-grid-item takeaway">
                {todayMenu.takeaway}
              </div>
            </div>
          </div>
        </div>
      </Card>
      
      {/* 本周菜单安排 */}
      <Card title="本周菜单安排" className="weekly-schedule-card">
        <div className="week-tabs">
          {['周一', '周二', '周三', '周四', '周五', '周末'].map((day, index) => (
            <div 
              key={index}
              className={`week-tab ${selectedDay === index ? 'active' : ''}`}
              onClick={() => setSelectedDay(index)}
            >
              {day}
            </div>
          ))}
        </div>
        <div className="menu-content-wrapper">
          {selectedDay === 0 && <MenuDetail menu={weeklyMenu.monday} />}
          {selectedDay === 1 && <MenuDetail menu={weeklyMenu.tuesday} />}
          {selectedDay === 2 && <MenuDetail menu={weeklyMenu.wednesday} />}
          {selectedDay === 3 && <MenuDetail menu={weeklyMenu.thursday} />}
          {selectedDay === 4 && <MenuDetail menu={weeklyMenu.friday} />}
          {selectedDay === 5 && (
            <div className="weekend-menu">
              <div className="weekend-section">
                <h5>周六</h5>
                <MenuDetail menu={weeklyMenu.saturday} />
              </div>
              <Divider />
              <div className="weekend-section">
                <h5>周日</h5>
                <MenuDetail menu={weeklyMenu.sunday} />
              </div>
            </div>
          )}
        </div>
      </Card>
      
      {/* 温馨提示 */}
      <Card className="notice-card">
        <div className="notice-info">
          <h4>温馨提示</h4>
          <ul className="notice-list">
            <li>早餐供应时间：08:20 - 09:00</li>
            <li>午餐供应时间：12:00 - 12:40</li>
            <li>外带需提前30分钟预订</li>
            <li>如需批量订购请联系食堂管理员</li>
          </ul>
        </div>
      </Card>
    </div>
  )
  
  // 面点展示Tab组件
  const PastryTab = () => (
    <div className="pastry-section">
      <Card title="今日供应" className="pastry-card">
        <div className="pastry-list">
          {pastries.map((item) => (
            <div key={item.id} className="pastry-item">
              <Image 
                src={item.image} 
                className="pastry-thumb"
                fit="cover"
              />
              <div className="pastry-details">
                <h4>{item.name}</h4>
                <p className="pastry-desc">{item.description}</p>
                <div className="pastry-footer">
                  <Tag color="primary">{item.category}</Tag>
                  {item.available ? (
                    <Tag color="success">供应中</Tag>
                  ) : (
                    <Tag color="default">已售罄</Tag>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
  
  return (
    <div className="home-page">
      {/* 顶部Tab切换 */}
      <Tabs 
        activeKey={activeTab}
        onChange={setActiveTab}
        className="home-tabs"
      >
        <Tabs.Tab title="每周菜单" key="menu">
          <WeeklyMenuTab />
        </Tabs.Tab>
        <Tabs.Tab title="面点展示" key="pastry">
          <PastryTab />
        </Tabs.Tab>
      </Tabs>
      
      {/* 浮动订餐按钮 */}
      <motion.div 
        className="floating-order-btn"
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowOrder(true)}
      >
        <ShopbagOutline fontSize={24} />
        <span>预订面点</span>
      </motion.div>
      
      {/* 订餐弹窗 */}
      <PastryOrder 
        visible={showOrder}
        onClose={() => setShowOrder(false)}
      />
    </div>
  )
}

// 菜单详情组件
const MenuDetail = ({ menu }) => (
  <div className="menu-detail">
    <div className="detail-section">
      <h5>早餐</h5>
      <div className="menu-grid">
        {menu.breakfast?.map((item, index) => (
          <div key={index} className="menu-grid-item">
            {item}
          </div>
        ))}
      </div>
    </div>
    
    <Divider />
    
    <div className="detail-section">
      <h5>午餐</h5>
      <div className="menu-grid">
        {menu.lunch?.map((item, index) => (
          <div key={index} className="menu-grid-item lunch">
            {item}
          </div>
        ))}
      </div>
      {menu.soup && (
        <div className="menu-soup-card mini">
          <span className="soup-icon">🍲</span>
          <span>{menu.soup}</span>
        </div>
      )}
    </div>
    
    <Divider />
    
    <div className="detail-section">
      <h5>外带</h5>
      <div className="menu-grid">
        <div className="menu-grid-item takeaway">
          {menu.takeaway}
        </div>
      </div>
    </div>
  </div>
)

export default HomePage