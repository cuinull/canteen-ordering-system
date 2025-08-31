import React, { useState } from 'react'
import { NavBar, TabBar } from 'antd-mobile'
import {
  AppOutline,
  UserOutline
} from 'antd-mobile-icons'
import { AnimatePresence, motion } from 'framer-motion'
import HomePage from './pages/HomePage'
import ProfilePage from './pages/ProfilePage'
import './App.css'

const App = () => {
  const [activeKey, setActiveKey] = useState('home')
  const [direction, setDirection] = useState(0)
  
  const tabs = [
    {
      key: 'home',
      title: '首页',
      icon: <AppOutline />,
      component: HomePage
    },
    {
      key: 'profile',
      title: '我的',
      icon: <UserOutline />,
      component: ProfilePage
    }
  ]
  
  const currentTab = tabs.find(tab => tab.key === activeKey)
  const PageComponent = currentTab?.component
  
  const handleTabChange = (key) => {
    const oldIndex = tabs.findIndex(t => t.key === activeKey)
    const newIndex = tabs.findIndex(t => t.key === key)
    setDirection(newIndex > oldIndex ? 1 : -1)
    setActiveKey(key)
  }
  
  const pageVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  }
  
  return (
    <div className="app">
      <NavBar 
        backArrow={false}
        className="app-navbar"
      >
        {currentTab?.title || '面点销售'}
      </NavBar>
      
      <div className="app-content">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeKey}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            style={{ width: '100%', height: '100%' }}
          >
            {PageComponent && <PageComponent />}
          </motion.div>
        </AnimatePresence>
      </div>
      
      <TabBar
        activeKey={activeKey}
        onChange={handleTabChange}
        className="app-tabbar"
      >
        {tabs.map(item => (
          <TabBar.Item 
            key={item.key} 
            icon={item.icon} 
            title={item.title} 
          />
        ))}
      </TabBar>
    </div>
  )
}

export default App