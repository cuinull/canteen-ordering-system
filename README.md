# 食堂面点预订系统

一个为食堂设计的移动端面点预订WebApp，提供便捷的在线预订服务。

## 🌟 项目特点

- 📱 **移动优先设计** - 专为移动端优化的响应式界面
- 🎨 **简洁美观** - 清晰的视觉设计，大字体易读
- ⚡ **快速响应** - 基于React的单页应用，操作流畅
- 🔐 **安全登录** - 手机验证码登录系统
- 📦 **状态管理** - 使用Zustand进行全局状态管理

## 🚀 技术栈

- **前端框架**: React 19.1.1
- **构建工具**: Vite 7.1.3
- **UI组件库**: Ant Design Mobile 5.39.0
- **动画库**: Framer Motion 12.23.12
- **样式**: Tailwind CSS 4.1.12
- **状态管理**: Zustand
- **开发语言**: JavaScript

## 📦 安装运行

### 环境要求
- Node.js 16.0 或更高版本
- npm 或 yarn 包管理器

### 安装步骤

1. 克隆项目到本地
```bash
git clone [项目地址]
cd mobile-webapp
```

2. 安装依赖
```bash
npm install
# 或
yarn install
```

3. 启动开发服务器
```bash
npm run dev
# 或
yarn dev
```

4. 打开浏览器访问
```
http://localhost:5173
```

### 构建部署

构建生产版本：
```bash
npm run build
# 或
yarn build
```

构建完成后，dist目录下即为可部署的静态文件。

## 📱 功能介绍

### 1. 首页功能
- **每周菜单展示** - 查看本周每日供应的面点
- **今日外带** - 显示当日可外带的面点
- **面点展示** - 浏览所有可供应的面点种类

### 2. 预订功能
- **在线选购** - 选择面点种类和数量
- **购物车管理** - 添加、修改、删除选中的面点
- **订单确认** - 确认预订信息并提交

### 3. 个人中心
- **用户登录** - 手机验证码快速登录
- **订单管理** - 查看历史订单和订单状态
- **个人信息** - 管理个人资料

### 4. 订单状态流转
- 待取餐 → 已确认 → 准备中 → 已完成 → 已取餐

## 📋 菜单时间安排

- **早餐供应时间**: 08:20 - 09:00
- **午餐供应时间**: 12:00 - 12:40
- **外带预订**: 需提前30分钟

## 🎯 适用场景

本系统适用于：
- 学校食堂
- 企业食堂
- 园区餐厅
- 其他集体用餐场所

## 📂 项目结构

```
mobile-webapp/
├── src/
│   ├── components/     # 组件目录
│   │   ├── CheckoutModal.jsx    # 订单确认组件
│   │   ├── LoginModal.jsx       # 登录组件
│   │   ├── OrderList.jsx        # 订单列表组件
│   │   └── PastryOrder.jsx      # 面点预订组件
│   ├── pages/          # 页面目录
│   │   ├── HomePage.jsx         # 首页
│   │   └── ProfilePage.jsx      # 个人中心页
│   ├── services/       # 服务层
│   │   └── api.js              # API接口
│   ├── store/          # 状态管理
│   │   └── useStore.js         # Zustand store
│   ├── App.jsx         # 主应用组件
│   ├── App.css         # 应用样式
│   └── main.jsx        # 入口文件
├── public/            # 静态资源
├── package.json       # 项目配置
└── vite.config.js     # Vite配置
```

## 🔧 配置说明

### 修改菜单数据
菜单数据位于 `src/store/useStore.js` 文件中的 `weeklyMenu` 对象，可根据实际需求修改。

### 修改供应时间
时间配置在 `src/pages/HomePage.jsx` 中，搜索相应时间文本进行修改。

## 🤝 贡献指南

欢迎提交Issue和Pull Request来帮助改进项目。

## 📄 开源协议

MIT License

## 👥 联系方式

如有问题或建议，请提交Issue。

---

*最后更新：2024年12月31日*