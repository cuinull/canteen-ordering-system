import React, { useState } from 'react'
import { Popup, Card, Image, Button, Stepper, Badge, Empty, Toast, List } from 'antd-mobile'
import { ShopbagOutline, CloseOutline } from 'antd-mobile-icons'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store/useStore'
import CheckoutModal from './CheckoutModal'
import LoginModal from './LoginModal'

const PastryOrder = ({ visible, onClose }) => {
  const { pastries, addToCart, cart, getCartItemCount, updateCartItemQuantity, removeFromCart, clearCart, isLoggedIn } = useStore()
  const [quantities, setQuantities] = useState({})
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  
  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: value })
  }
  
  const handleAddToCart = (pastry) => {
    const quantity = quantities[pastry.id] || 1
    addToCart(pastry, quantity)
    setQuantities({ ...quantities, [pastry.id]: 0 })
    Toast.show({
      content: `已添加 ${pastry.name} x${quantity}`,
      position: 'bottom'
    })
  }
  
  const cartItemCount = getCartItemCount()
  
  const handleCheckout = () => {
    if (!isLoggedIn) {
      Toast.show('请先登录')
      setShowLogin(true)
    } else if (cart.length === 0) {
      Toast.show('购物车是空的')
    } else {
      setShowCheckout(true)
    }
  }
  
  return (
    <>
      <Popup
        visible={visible}
        onMaskClick={onClose}
        position="bottom"
        bodyStyle={{ height: '85vh' }}
      >
        <div className="pastry-order-container">
          {/* 头部 */}
          <div className="order-header">
            <h3>选择面点</h3>
            <div className="header-actions">
              <Badge content={cartItemCount > 0 ? cartItemCount : null}>
                <Button 
                  size="small" 
                  onClick={() => setShowCart(!showCart)}
                >
                  <ShopbagOutline /> 购物车
                </Button>
              </Badge>
              <Button size="small" fill="none" onClick={onClose}>
                <CloseOutline />
              </Button>
            </div>
          </div>
          
          {/* 面点列表 */}
          <div className="pastry-order-grid">
            {pastries.map((pastry) => (
              <Card key={pastry.id} className="order-pastry-card">
                <div className="order-pastry-image-container">
                  <Image
                    src={pastry.image}
                    alt={pastry.name}
                    className="order-pastry-image"
                    fit="cover"
                  />
                  <div className="order-pastry-category">{pastry.category}</div>
                </div>
                
                <div className="order-pastry-info">
                  <h4 className="order-pastry-name">{pastry.name}</h4>
                  <p className="order-pastry-description">{pastry.description}</p>
                  
                  <div className="order-pastry-actions">
                    <Stepper
                      min={0}
                      max={99}
                      value={quantities[pastry.id] || 1}
                      onChange={(value) => handleQuantityChange(pastry.id, value)}
                    />
                    <Button
                      color="primary"
                      size="small"
                      onClick={() => handleAddToCart(pastry)}
                      disabled={!quantities[pastry.id] && quantities[pastry.id] !== undefined}
                    >
                      选择
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          {/* 购物车面板 */}
          <AnimatePresence>
            {showCart && (
              <motion.div
                className="order-cart-panel"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25 }}
              >
                <div className="cart-panel-header">
                  <h4>购物车</h4>
                  <Button size="small" fill="none" onClick={() => setShowCart(false)}>
                    收起
                  </Button>
                </div>
                
                <div className="cart-panel-content">
                  {cart.length === 0 ? (
                    <Empty description="购物车是空的" />
                  ) : (
                    <>
                      <List>
                        {cart.map((item) => (
                          <List.Item
                            key={item.id}
                            prefix={
                              <Image
                                src={item.image}
                                className="cart-item-thumb"
                                fit="cover"
                              />
                            }
                            description={`数量: ${item.quantity}`}
                            extra={
                              <div className="cart-item-actions">
                                <Stepper
                                  min={0}
                                  max={99}
                                  value={item.quantity}
                                  onChange={(value) => updateCartItemQuantity(item.id, value)}
                                />
                              </div>
                            }
                          >
                            {item.name}
                          </List.Item>
                        ))}
                      </List>
                      
                      <div className="cart-panel-footer">
                        <div className="cart-summary">
                          <span>共计：</span>
                          <span className="cart-total">{cart.reduce((sum, item) => sum + item.quantity, 0)} 份</span>
                        </div>
                        <div className="cart-actions">
                          <Button size="small" fill="none" onClick={clearCart}>
                            清空
                          </Button>
                          <Button color="primary" onClick={handleCheckout}>
                            确认预订
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Popup>
      
      {/* 结算弹窗 */}
      <CheckoutModal 
        visible={showCheckout}
        onClose={() => setShowCheckout(false)}
      />
      
      {/* 登录弹窗 */}
      <LoginModal
        visible={showLogin}
        onClose={() => setShowLogin(false)}
      />
    </>
  )
}

export default PastryOrder