import React from 'react'
import { ErrorBlock } from 'antd-mobile'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(_error, _errorInfo) {
    // 生产环境可以将错误发送到日志服务
    // logErrorToService(_error, _errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <ErrorBlock
            status="default"
            title="出现了一些问题"
            description="应用运行时遇到错误，请刷新页面重试"
          />
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary