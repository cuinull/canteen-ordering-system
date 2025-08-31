import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    (set, get) => ({
      // 用户状态
      user: null,
      isLoggedIn: false,
      
      // 每周菜单数据
      weeklyMenu: {
        monday: {
          breakfast: ['肉包子', '菜包子', '花卷', '葱油饼', '油条'],
          lunch: ['肉包子', '烧饼', '馒头', '花卷', '豆沙包'],
          soup: '番茄鸡蛋汤',
          takeaway: '葱油饼'
        },
        tuesday: {
          breakfast: ['豆沙包', '奶黄包', '烧饼', '馒头', '花卷'],
          lunch: ['肉包子', '菜包子', '葱油饼', '花卷', '馒头'],
          soup: '冬瓜排骨汤',
          takeaway: '肉包子'
        },
        wednesday: {
          breakfast: ['肉包子', '花卷', '油条', '烧饼', '馒头'],
          lunch: ['豆沙包', '奶黄包', '葱油饼', '花卷', '烧饼'],
          soup: '紫菜蛋花汤',
          takeaway: '豆沙包'
        },
        thursday: {
          breakfast: ['菜包子', '豆沙包', '葱油饼', '花卷', '馒头'],
          lunch: ['肉包子', '烧饼', '油条', '花卷', '馒头'],
          soup: '玉米排骨汤',
          takeaway: '烧饼'
        },
        friday: {
          breakfast: ['肉包子', '奶黄包', '花卷', '烧饼', '油条'],
          lunch: ['菜包子', '豆沙包', '葱油饼', '馒头', '花卷'],
          soup: '萝卜牛肉汤',
          takeaway: '花卷'
        },
        saturday: {
          breakfast: ['肉包子', '菜包子', '豆沙包', '花卷', '烧饼'],
          lunch: ['奶黄包', '葱油饼', '油条', '馒头', '花卷'],
          soup: '银耳莲子汤',
          takeaway: '肉包子'
        },
        sunday: {
          breakfast: ['豆沙包', '奶黄包', '花卷', '馒头', '烧饼'],
          lunch: ['肉包子', '菜包子', '葱油饼', '花卷', '油条'],
          soup: '绿豆汤',
          takeaway: '奶黄包'
        }
      },
      
      // 今日外带
      todayTakeaway: {
        name: '葱油饼',
        description: '今日可外带面点',
        quantity: 50,
        remaining: 32,
        image: 'https://images.unsplash.com/photo-1555196301-ace64f260222?w=400'
      },
      
      // 面点数据
      pastries: [
        {
          id: 1,
          name: '葱油饼',
          description: '香脆可口的传统葱油饼，外酥内软',
          image: 'https://images.unsplash.com/photo-1555196301-ace64f260222?w=400',
          category: '饼类',
          available: true
        },
        {
          id: 2,
          name: '肉包子',
          description: '鲜肉大包，皮薄馅多，汁水丰富',
          image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
          category: '包子',
          available: true
        },
        {
          id: 3,
          name: '豆沙包',
          description: '甜而不腻的红豆沙包，软糯香甜',
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
          category: '包子',
          available: true
        },
        {
          id: 4,
          name: '烧饼',
          description: '芝麻烧饼，层次分明，香酥可口',
          image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400',
          category: '饼类',
          available: true
        },
        {
          id: 5,
          name: '花卷',
          description: '葱香花卷，松软可口，营养丰富',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
          category: '馒头类',
          available: true
        },
        {
          id: 6,
          name: '奶黄包',
          description: '香滑奶黄馅，口感细腻，甜度适中',
          image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400',
          category: '包子',
          available: true
        },
        {
          id: 7,
          name: '菜包子',
          description: '新鲜蔬菜馅，清爽不腻',
          image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400',
          category: '包子',
          available: true
        },
        {
          id: 8,
          name: '油条',
          description: '金黄酥脆，经典早餐',
          image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400',
          category: '油炸类',
          available: true
        },
        {
          id: 9,
          name: '馒头',
          description: '松软白馒头，原味纯正',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
          category: '馒头类',
          available: true
        }
      ],
      
      // 购物车
      cart: [],
      
      // 订单列表
      orders: [],
      
      // 用户操作
      setUser: (user) => set({ user, isLoggedIn: !!user }),
      logout: () => set({ user: null, isLoggedIn: false }),
      
      // 购物车操作
      addToCart: (pastry, quantity) => {
        const cart = get().cart
        const existingItem = cart.find(item => item.id === pastry.id)
        
        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.id === pastry.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          })
        } else {
          set({
            cart: [...cart, { ...pastry, quantity }]
          })
        }
      },
      
      updateCartItemQuantity: (id, quantity) => {
        if (quantity <= 0) {
          set({
            cart: get().cart.filter(item => item.id !== id)
          })
        } else {
          set({
            cart: get().cart.map(item =>
              item.id === id ? { ...item, quantity } : item
            )
          })
        }
      },
      
      removeFromCart: (id) => {
        set({
          cart: get().cart.filter(item => item.id !== id)
        })
      },
      
      clearCart: () => set({ cart: [] }),
      
      getCartItemCount: () => {
        return get().cart.reduce((total, item) => total + item.quantity, 0)
      },
      
      // 订单操作
      createOrder: (orderData) => {
        const newOrder = {
          id: Date.now().toString(),
          userId: get().user?.id,
          items: [...get().cart],
          status: '待取餐',
          createTime: new Date().toISOString(),
          orderNo: `${new Date().getFullYear()}${(new Date().getMonth() + 1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}${Date.now().toString().slice(-4)}`,
          ...orderData
        }
        
        set({
          orders: [newOrder, ...get().orders],
          cart: []
        })
        
        return newOrder
      },
      
      updateOrderStatus: (orderId, status) => {
        set({
          orders: get().orders.map(order =>
            order.id === orderId
              ? { ...order, status, updateTime: new Date().toISOString() }
              : order
          )
        })
      },
      
      getOrderById: (orderId) => {
        return get().orders.find(order => order.id === orderId)
      },
      
      getUserOrders: () => {
        const userId = get().user?.id
        if (!userId) return []
        return get().orders.filter(order => order.userId === userId)
      }
    }),
    {
      name: 'pastry-store',
      partialize: (state) => ({
        user: state.user,
        isLoggedIn: state.isLoggedIn,
        cart: state.cart,
        orders: state.orders
      })
    }
  )
)

export default useStore