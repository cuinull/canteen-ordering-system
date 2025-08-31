import { Button, NavBar, TabBar, Card, List, Avatar, Grid, Toast, Dialog } from "antd-mobile"
import { 
  AppOutline, 
  UserOutline, 
  UnorderedListOutline, 
  AddOutline, 
  CheckOutline, 
  ClockCircleOutline, 
  SetOutline,
  BellOutline,
  FileOutline,
  TeamOutline,
  HistogramOutline,
  RightOutline
} from "antd-mobile-icons"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

function App() {
  const [activeKey, setActiveKey] = useState("home")
  const [prevKey, setPrevKey] = useState("home")
  const [direction, setDirection] = useState(0)
  const [todos, setTodos] = useState([
    { id: 1, title: '完成项目报告', status: 'completed', time: '09:00', date: '今天' },
    { id: 2, title: '团队会议', status: 'pending', time: '14:30', date: '今天' },
    { id: 3, title: '代码审查', status: 'in-progress', time: '16:00', date: '今天' },
    { id: 4, title: '客户演示', status: 'pending', time: '10:00', date: '明天' },
  ])

  const tabs = [
    {
      key: "home",
      title: "首页",
      icon: <AppOutline />,
      index: 0
    },
    {
      key: "todo",
      title: "任务",
      icon: <UnorderedListOutline />,
      index: 1
    },
    {
      key: "profile",
      title: "我的",
      icon: <UserOutline />,
      index: 2
    },
  ]

  // 计算页面切换方向
  useEffect(() => {
    const currentIndex = tabs.find(t => t.key === activeKey)?.index || 0
    const prevIndex = tabs.find(t => t.key === prevKey)?.index || 0
    setDirection(currentIndex > prevIndex ? 1 : -1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey])

  const handleTabChange = (key) => {
    if (key !== activeKey) {
      setPrevKey(activeKey)
      setActiveKey(key)
    }
  }

  const handleAddTodo = () => {
    Dialog.confirm({
      content: '添加新任务功能开发中',
      onConfirm: () => {
        Toast.show('即将推出')
      },
    })
  }

  const handleTodoClick = (todo) => {
    Toast.show(`查看: ${todo.title}`)
  }

  const toggleTodoStatus = (id) => {
    setTodos(todos.map(todo => {
      if (todo.id === id) {
        const newStatus = todo.status === 'completed' ? 'pending' : 'completed'
        return { ...todo, status: newStatus }
      }
      return todo
    }))
    Toast.show('状态已更新')
  }

  // 页面切换动画变体 - 根据方向动态调整
  const pageVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    })
  }

  const pageTransition = {
    type: "spring",
    stiffness: 300,
    damping: 30,
    mass: 0.5
  }

  // 滑动手势配置
  const swipeConfidenceThreshold = 10000
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity
  }

  // 卡片动画变体
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.02,
      boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
      transition: {
        duration: 0.2
      }
    }
  }

  // 列表项动画变体
  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeOut"
      }
    })
  }

  // 统计数字动画
  const Counter = ({ value, label }) => {
    const [displayValue, setDisplayValue] = useState(0)
    
    useEffect(() => {
      let start = 0
      const increment = value / 20
      const timer = setInterval(() => {
        start += increment
        if (start >= value) {
          setDisplayValue(value)
          clearInterval(timer)
        } else {
          setDisplayValue(Math.floor(start))
        }
      }, 50)
      return () => clearInterval(timer)
    }, [value])

    return (
      <motion.div 
        className="todo-stat"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.span 
          className="stat-value"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          {displayValue}
        </motion.span>
        <span className="stat-label">{label}</span>
      </motion.div>
    )
  }

  const renderContent = () => {
    switch (activeKey) {
      case "home":
        return (
          <motion.div 
            key="home"
            className="home-page page-content"
            custom={direction}
            initial="enter"
            animate="center"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x)
              if (swipe < -swipeConfidenceThreshold) {
                handleTabChange('todo')
              }
            }}
          >
            {/* 欢迎卡片 */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Card className="welcome-card">
                <div className="welcome-content">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Avatar 
                      src=""
                      style={{ 
                        '--size': '60px',
                        backgroundColor: '#f0f3ff',
                        color: '#5569ff'
                      }}
                    >
                      <UserOutline />
                    </Avatar>
                  </motion.div>
                  <div className="welcome-text">
                    <motion.h2
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                    >
                      欢迎回来
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3, duration: 0.4 }}
                    >
                      今天是美好的一天
                    </motion.p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* 统计网格 */}
            <div className="stats-grid">
              {[
                { icon: CheckOutline, color: '#4caf50', bg: '#e8f5e9', value: 12, label: '已完成' },
                { icon: ClockCircleOutline, color: '#ff9800', bg: '#fff3e0', value: 5, label: '进行中' },
                { icon: FileOutline, color: '#9c27b0', bg: '#f3e5f5', value: 8, label: '待处理' },
                { icon: TeamOutline, color: '#2196f3', bg: '#e3f2fd', value: 3, label: '团队' }
              ].map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={index}
                    className="stat-card"
                    custom={index}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    variants={cardVariants}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div 
                      className="stat-icon" 
                      style={{ backgroundColor: stat.bg }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon style={{ color: stat.color }} />
                    </motion.div>
                    <div className="stat-info">
                      <motion.h3
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ 
                          delay: index * 0.1 + 0.3,
                          type: "spring",
                          stiffness: 200
                        }}
                      >
                        {stat.value}
                      </motion.h3>
                      <p>{stat.label}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* 快捷操作 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <Card className="quick-actions">
                <h3 className="section-title">快捷操作</h3>
                <Grid columns={4} gap={16}>
                  {[
                    { icon: AddOutline, label: '新建', onClick: handleAddTodo },
                    { icon: HistogramOutline, label: '统计' },
                    { icon: BellOutline, label: '通知' },
                    { icon: SetOutline, label: '设置' }
                  ].map((action, index) => {
                    const Icon = action.icon
                    return (
                      <Grid.Item key={index}>
                        <motion.div 
                          className="action-item"
                          onClick={action.onClick}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.9 }}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ 
                            delay: index * 0.1 + 0.5,
                            type: "spring",
                            stiffness: 300
                          }}
                        >
                          <Icon />
                          <span>{action.label}</span>
                        </motion.div>
                      </Grid.Item>
                    )
                  })}
                </Grid>
              </Card>
            </motion.div>

            {/* 最近任务 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <Card className="recent-tasks">
                <h3 className="section-title">最近任务</h3>
                <List>
                  {todos.slice(0, 3).map((todo, index) => (
                    <motion.div
                      key={todo.id}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      variants={listItemVariants}
                      whileHover={{ x: 10 }}
                    >
                      <List.Item
                        prefix={
                          <motion.div 
                            className="task-status"
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            {todo.status === 'completed' ? 
                              <CheckOutline style={{ color: '#4caf50' }} /> : 
                              <ClockCircleOutline style={{ color: '#ff9800' }} />
                            }
                          </motion.div>
                        }
                        description={`${todo.date} ${todo.time}`}
                        onClick={() => handleTodoClick(todo)}
                      >
                        <span style={{ 
                          textDecoration: todo.status === 'completed' ? 'line-through' : 'none',
                          color: todo.status === 'completed' ? '#999' : '#333'
                        }}>
                          {todo.title}
                        </span>
                      </List.Item>
                    </motion.div>
                  ))}
                </List>
              </Card>
            </motion.div>
          </motion.div>
        )
      
      case "todo": {
        const completedCount = todos.filter(t => t.status === 'completed').length
        const inProgressCount = todos.filter(t => t.status === 'in-progress').length
        const pendingCount = todos.filter(t => t.status === 'pending').length

        return (
          <motion.div 
            key="todo"
            className="todo-page page-content"
            custom={direction}
            initial="enter"
            animate="center"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x)
              if (swipe < -swipeConfidenceThreshold) {
                handleTabChange('profile')
              } else if (swipe > swipeConfidenceThreshold) {
                handleTabChange('home')
              }
            }}
          >
            {/* 任务统计 */}
            <motion.div 
              className="todo-stats"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Counter value={completedCount} label="已完成" />
              <Counter value={inProgressCount} label="进行中" />
              <Counter value={pendingCount} label="待处理" />
            </motion.div>

            {/* 任务列表 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Card className="todo-list-card">
                <div className="todo-header">
                  <h3>所有任务</h3>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      size="small" 
                      color="primary"
                      onClick={handleAddTodo}
                    >
                      <AddOutline /> 添加
                    </Button>
                  </motion.div>
                </div>
                
                <List>
                  <AnimatePresence>
                    {todos.map((todo, index) => (
                      <motion.div
                        key={todo.id}
                        initial={{ opacity: 0, x: -50, height: 0 }}
                        animate={{ 
                          opacity: 1, 
                          x: 0, 
                          height: "auto",
                          transition: {
                            delay: index * 0.1,
                            duration: 0.3
                          }
                        }}
                        exit={{ 
                          opacity: 0, 
                          x: 50, 
                          height: 0,
                          transition: { duration: 0.2 }
                        }}
                        whileHover={{ 
                          backgroundColor: "#f7f8fa",
                          transition: { duration: 0.2 }
                        }}
                      >
                        <List.Item
                          prefix={
                            <motion.div 
                              className="checkbox"
                              onClick={(e) => {
                                e.stopPropagation()
                                toggleTodoStatus(todo.id)
                              }}
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.8, rotate: 360 }}
                              transition={{ type: "spring", stiffness: 400 }}
                            >
                              <AnimatePresence mode="wait">
                                {todo.status === 'completed' ? 
                                  <motion.div
                                    key="check"
                                    initial={{ scale: 0, rotate: -360 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    exit={{ scale: 0, rotate: 360 }}
                                    transition={{ duration: 0.3 }}
                                  >
                                    <CheckOutline style={{ color: '#4caf50' }} />
                                  </motion.div> : 
                                  <motion.div
                                    key="empty"
                                    className="checkbox-empty"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    transition={{ duration: 0.3 }}
                                  />
                                }
                              </AnimatePresence>
                            </motion.div>
                          }
                          description={
                            <div className="todo-meta">
                              <motion.span 
                                className={`status-badge status-${todo.status}`}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ 
                                  delay: index * 0.1 + 0.2,
                                  type: "spring",
                                  stiffness: 300
                                }}
                              >
                                {todo.status === 'completed' ? '已完成' : 
                                 todo.status === 'in-progress' ? '进行中' : '待处理'}
                              </motion.span>
                              <span className="todo-time">{todo.date} {todo.time}</span>
                            </div>
                          }
                          onClick={() => handleTodoClick(todo)}
                          arrow={
                            <motion.div
                              whileHover={{ x: 5 }}
                              transition={{ duration: 0.2 }}
                            >
                              <RightOutline />
                            </motion.div>
                          }
                        >
                          <motion.span 
                            className={todo.status === 'completed' ? 'todo-completed' : ''}
                            animate={{
                              opacity: todo.status === 'completed' ? 0.5 : 1
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            {todo.title}
                          </motion.span>
                        </List.Item>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </List>
              </Card>
            </motion.div>
          </motion.div>
        )
      }
      
      case "profile":
        return (
          <motion.div 
            key="profile"
            className="profile-page page-content"
            custom={direction}
            initial="enter"
            animate="center"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x)
              if (swipe > swipeConfidenceThreshold) {
                handleTabChange('todo')
              }
            }}
          >
            {/* 用户信息卡片 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Card className="profile-card">
                <div className="profile-header">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Avatar 
                      src=""
                      style={{ 
                        '--size': '80px',
                        backgroundColor: '#f0f3ff',
                        color: '#5569ff'
                      }}
                    >
                      <UserOutline />
                    </Avatar>
                  </motion.div>
                  <motion.div 
                    className="profile-info"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    <h2>用户名</h2>
                    <p>user@example.com</p>
                  </motion.div>
                </div>
              </Card>
            </motion.div>

            {/* 设置列表 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Card className="settings-card">
                <List>
                  {[
                    { icon: BellOutline, title: '通知设置' },
                    { icon: SetOutline, title: '账户设置' },
                    { icon: FileOutline, title: '隐私政策' },
                    { icon: TeamOutline, title: '关于我们' }
                  ].map((item, index) => {
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + 0.3, duration: 0.3 }}
                        whileHover={{ x: 10 }}
                      >
                        <List.Item 
                          prefix={
                            <motion.div
                              whileHover={{ scale: 1.2, rotate: 360 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Icon />
                            </motion.div>
                          }
                          onClick={() => Toast.show(item.title)}
                          arrow={
                            <motion.div
                              whileHover={{ x: 5 }}
                              transition={{ duration: 0.2 }}
                            >
                              <RightOutline />
                            </motion.div>
                          }
                        >
                          {item.title}
                        </List.Item>
                      </motion.div>
                    )
                  })}
                </List>
              </Card>
            </motion.div>

            {/* 退出按钮 */}
            <motion.div 
              className="logout-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  block 
                  color="danger" 
                  fill="outline"
                  onClick={() => {
                    Dialog.confirm({
                      content: '确定要退出登录吗？',
                      onConfirm: () => Toast.show('已退出')
                    })
                  }}
                >
                  退出登录
                </Button>
              </motion.div>
            </motion.div>

            {/* 版本信息 */}
            <motion.div 
              className="version-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <p>版本 1.0.0</p>
              <p>© 2024 Mobile WebApp</p>
            </motion.div>
          </motion.div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="app">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <NavBar 
          backArrow={false}
          className="app-navbar"
        >
          <motion.span
            key={activeKey}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {tabs.find(tab => tab.key === activeKey)?.title || 'Mobile App'}
          </motion.span>
        </NavBar>
      </motion.div>
      
      <div className="app-content">
        <AnimatePresence mode="wait" custom={direction}>
          {renderContent()}
        </AnimatePresence>
      </div>
      
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="app-tabbar-wrapper"
      >
        <TabBar
          activeKey={activeKey}
          onChange={handleTabChange}
          className="app-tabbar"
        >
          {tabs.map(item => (
            <TabBar.Item 
              key={item.key} 
              icon={
                <motion.div
                  className="tab-icon"
                  animate={{
                    scale: activeKey === item.key ? [1, 1.2, 1.1] : 1,
                    color: activeKey === item.key ? '#5569ff' : '#999'
                  }}
                  transition={{ 
                    scale: {
                      duration: 0.3,
                      type: "spring",
                      stiffness: 400
                    }
                  }}
                  whileTap={{ scale: 0.8 }}
                >
                  {item.icon}
                </motion.div>
              } 
              title={
                <motion.span
                  animate={{
                    scale: activeKey === item.key ? 1.05 : 1,
                    fontWeight: activeKey === item.key ? 600 : 400
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {item.title}
                </motion.span>
              } 
            />
          ))}
        </TabBar>
        
        {/* Tab指示器动画 */}
        <motion.div 
          className="tab-indicator"
          animate={{
            x: tabs.find(t => t.key === activeKey)?.index * (100 / tabs.length) + '%'
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30
          }}
        />
      </motion.div>
    </div>
  )
}

export default App