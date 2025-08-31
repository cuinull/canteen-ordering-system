import { SpinLoading } from 'antd-mobile'
import { motion } from 'framer-motion'

const Loading = ({ text = '加载中...' }) => {
  return (
    <motion.div 
      className="loading-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          rotate: {
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          },
          scale: {
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        <SpinLoading style={{ '--size': '48px' }} color="primary" />
      </motion.div>
      <motion.div 
        className="loading-text"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        {text}
      </motion.div>
      
      {/* 装饰性动画元素 */}
      <div className="loading-dots">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="loading-dot"
            animate={{
              y: [-10, 0, -10],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default Loading