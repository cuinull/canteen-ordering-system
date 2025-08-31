import { SpinLoading } from 'antd-mobile'

const Loading = ({ text = '加载中...' }) => {
  return (
    <div className="loading-container">
      <SpinLoading style={{ '--size': '32px' }} color="primary" />
      <div className="loading-text">{text}</div>
    </div>
  )
}

export default Loading