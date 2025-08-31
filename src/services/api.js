// 模拟API服务
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// 模拟验证码存储
const verificationCodes = new Map()

export const api = {
  // 发送验证码
  sendVerificationCode: async (phone) => {
    await delay(500)
    
    // 生成6位验证码
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    verificationCodes.set(phone, { code, timestamp: Date.now() })
    
    // 在开发环境下，将验证码打印到控制台
    console.log(`[DEV] 验证码: ${code}`)
    
    return {
      success: true,
      message: '验证码已发送'
    }
  },
  
  // 验证手机号和验证码
  verifyCode: async (phone, code) => {
    await delay(500)
    
    const storedData = verificationCodes.get(phone)
    
    if (!storedData) {
      return {
        success: false,
        message: '请先获取验证码'
      }
    }
    
    // 检查验证码是否过期（5分钟）
    if (Date.now() - storedData.timestamp > 5 * 60 * 1000) {
      verificationCodes.delete(phone)
      return {
        success: false,
        message: '验证码已过期'
      }
    }
    
    // 验证验证码
    if (storedData.code !== code) {
      return {
        success: false,
        message: '验证码错误'
      }
    }
    
    // 验证成功，清除验证码
    verificationCodes.delete(phone)
    
    // 返回用户信息
    return {
      success: true,
      user: {
        id: phone,
        phone,
        nickname: `用户${phone.slice(-4)}`,
        avatar: null,
        createTime: new Date().toISOString()
      }
    }
  },
  
  // 创建订单
  createOrder: async (orderData) => {
    await delay(800)
    
    return {
      success: true,
      order: {
        ...orderData,
        orderNo: `ORD${Date.now()}`,
        paymentUrl: '#' // 模拟支付链接
      }
    }
  },
  
  // 模拟支付
  mockPayment: async (orderId) => {
    await delay(1500)
    
    return {
      success: true,
      message: '支付成功'
    }
  },
  
  // 更新订单状态
  updateOrderStatus: async (orderId, status) => {
    await delay(500)
    
    return {
      success: true,
      status
    }
  }
}

export default api