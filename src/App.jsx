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
  HistogramOutline
} from "antd-mobile-icons"
import { useState } from "react"

function App() {
  const [activeKey, setActiveKey] = useState("home")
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
    },
    {
      key: "todo",
      title: "任务",
      icon: <UnorderedListOutline />,
    },
    {
      key: "profile",
      title: "我的",
      icon: <UserOutline />,
    },
  ]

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

  const renderContent = () => {
    switch (activeKey) {
      case "home":
        return (
          <div className="home-page">
            {/* 欢迎卡片 */}
            <Card className="welcome-card">
              <div className="welcome-content">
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
                <div className="welcome-text">
                  <h2>欢迎回来</h2>
                  <p>今天是美好的一天</p>
                </div>
              </div>
            </Card>

            {/* 统计网格 */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#e8f5e9' }}>
                  <CheckOutline style={{ color: '#4caf50' }} />
                </div>
                <div className="stat-info">
                  <h3>12</h3>
                  <p>已完成</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#fff3e0' }}>
                  <ClockCircleOutline style={{ color: '#ff9800' }} />
                </div>
                <div className="stat-info">
                  <h3>5</h3>
                  <p>进行中</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#f3e5f5' }}>
                  <FileOutline style={{ color: '#9c27b0' }} />
                </div>
                <div className="stat-info">
                  <h3>8</h3>
                  <p>待处理</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#e3f2fd' }}>
                  <TeamOutline style={{ color: '#2196f3' }} />
                </div>
                <div className="stat-info">
                  <h3>3</h3>
                  <p>团队</p>
                </div>
              </div>
            </div>

            {/* 快捷操作 */}
            <Card className="quick-actions">
              <h3 className="section-title">快捷操作</h3>
              <Grid columns={4} gap={16}>
                <Grid.Item>
                  <div className="action-item" onClick={handleAddTodo}>
                    <AddOutline />
                    <span>新建</span>
                  </div>
                </Grid.Item>
                <Grid.Item>
                  <div className="action-item">
                    <HistogramOutline />
                    <span>统计</span>
                  </div>
                </Grid.Item>
                <Grid.Item>
                  <div className="action-item">
                    <BellOutline />
                    <span>通知</span>
                  </div>
                </Grid.Item>
                <Grid.Item>
                  <div className="action-item">
                    <SetOutline />
                    <span>设置</span>
                  </div>
                </Grid.Item>
              </Grid>
            </Card>

            {/* 最近任务 */}
            <Card className="recent-tasks">
              <h3 className="section-title">最近任务</h3>
              <List>
                {todos.slice(0, 3).map(todo => (
                  <List.Item
                    key={todo.id}
                    prefix={
                      <div className="task-status">
                        {todo.status === 'completed' ? 
                          <CheckOutline style={{ color: '#4caf50' }} /> : 
                          <ClockCircleOutline style={{ color: '#ff9800' }} />
                        }
                      </div>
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
                ))}
              </List>
            </Card>
          </div>
        )
      
      case "todo":
        return (
          <div className="todo-page">
            {/* 任务统计 */}
            <div className="todo-stats">
              <div className="todo-stat">
                <span className="stat-value">{todos.filter(t => t.status === 'completed').length}</span>
                <span className="stat-label">已完成</span>
              </div>
              <div className="todo-stat">
                <span className="stat-value">{todos.filter(t => t.status === 'in-progress').length}</span>
                <span className="stat-label">进行中</span>
              </div>
              <div className="todo-stat">
                <span className="stat-value">{todos.filter(t => t.status === 'pending').length}</span>
                <span className="stat-label">待处理</span>
              </div>
            </div>

            {/* 任务列表 */}
            <Card className="todo-list-card">
              <div className="todo-header">
                <h3>所有任务</h3>
                <Button 
                  size="small" 
                  color="primary"
                  onClick={handleAddTodo}
                >
                  <AddOutline /> 添加
                </Button>
              </div>
              
              <List>
                {todos.map(todo => (
                  <List.Item
                    key={todo.id}
                    prefix={
                      <div 
                        className="checkbox"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleTodoStatus(todo.id)
                        }}
                      >
                        {todo.status === 'completed' ? 
                          <CheckOutline style={{ color: '#4caf50' }} /> : 
                          <div className="checkbox-empty" />
                        }
                      </div>
                    }
                    description={
                      <div className="todo-meta">
                        <span className={`status-badge status-${todo.status}`}>
                          {todo.status === 'completed' ? '已完成' : 
                           todo.status === 'in-progress' ? '进行中' : '待处理'}
                        </span>
                        <span className="todo-time">{todo.date} {todo.time}</span>
                      </div>
                    }
                    onClick={() => handleTodoClick(todo)}
                  >
                    <span className={todo.status === 'completed' ? 'todo-completed' : ''}>
                      {todo.title}
                    </span>
                  </List.Item>
                ))}
              </List>
            </Card>
          </div>
        )
      
      case "profile":
        return (
          <div className="profile-page">
            {/* 用户信息卡片 */}
            <Card className="profile-card">
              <div className="profile-header">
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
                <div className="profile-info">
                  <h2>用户名</h2>
                  <p>user@example.com</p>
                </div>
              </div>
            </Card>

            {/* 设置列表 */}
            <Card className="settings-card">
              <List>
                <List.Item 
                  prefix={<BellOutline />}
                  onClick={() => Toast.show('通知设置')}
                  arrow
                >
                  通知设置
                </List.Item>
                <List.Item 
                  prefix={<SetOutline />}
                  onClick={() => Toast.show('账户设置')}
                  arrow
                >
                  账户设置
                </List.Item>
                <List.Item 
                  prefix={<FileOutline />}
                  onClick={() => Toast.show('隐私政策')}
                  arrow
                >
                  隐私政策
                </List.Item>
                <List.Item 
                  prefix={<TeamOutline />}
                  onClick={() => Toast.show('关于我们')}
                  arrow
                >
                  关于我们
                </List.Item>
              </List>
            </Card>

            {/* 退出按钮 */}
            <div className="logout-section">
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
            </div>

            {/* 版本信息 */}
            <div className="version-info">
              <p>版本 1.0.0</p>
              <p>© 2024 Mobile WebApp</p>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="app">
      <NavBar 
        backArrow={false}
        className="app-navbar"
      >
        {tabs.find(tab => tab.key === activeKey)?.title || 'Mobile App'}
      </NavBar>
      
      <div className="app-content">
        {renderContent()}
      </div>
      
      <TabBar
        activeKey={activeKey}
        onChange={setActiveKey}
        className="app-tabbar"
      >
        {tabs.map(item => (
          <TabBar.Item key={item.key} icon={item.icon} title={item.title} />
        ))}
      </TabBar>
    </div>
  )
}

export default App