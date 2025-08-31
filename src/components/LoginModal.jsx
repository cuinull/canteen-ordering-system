import React, { useState, useEffect } from 'react'
import { Modal, Form, Input, Button, Toast } from 'antd-mobile'
import useStore from '../store/useStore'
import api from '../services/api'

const LoginModal = ({ visible, onClose }) => {
  const { setUser } = useStore()
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)
  
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])
  
  const handleSendCode = async () => {
    const phone = form.getFieldValue('phone')
    
    if (!phone) {
      Toast.show('请输入手机号')
      return
    }
    
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      Toast.show('请输入正确的手机号')
      return
    }
    
    setLoading(true)
    try {
      const result = await api.sendVerificationCode(phone)
      if (result.success) {
        Toast.show('验证码已发送')
        setCountdown(60)
      } else {
        Toast.show(result.message || '发送失败')
      }
    } catch (error) {
      Toast.show('发送失败，请重试')
    } finally {
      setLoading(false)
    }
  }
  
  const handleSubmit = async (values) => {
    setLoading(true)
    try {
      const result = await api.verifyCode(values.phone, values.code)
      if (result.success) {
        setUser(result.user)
        Toast.show('登录成功')
        form.resetFields()
        onClose()
      } else {
        Toast.show(result.message || '登录失败')
      }
    } catch (error) {
      Toast.show('登录失败，请重试')
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <Modal
      visible={visible}
      onClose={onClose}
      title="手机号登录"
      content={
        <Form
          form={form}
          onFinish={handleSubmit}
          layout="horizontal"
          footer={
            <Button 
              block 
              type="submit" 
              color="primary" 
              size="large"
              loading={loading}
            >
              登录
            </Button>
          }
        >
          <Form.Item
            name="phone"
            label="手机号"
            rules={[
              { required: true, message: '请输入手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }
            ]}
          >
            <Input placeholder="请输入手机号" type="tel" />
          </Form.Item>
          
          <Form.Item
            name="code"
            label="验证码"
            rules={[
              { required: true, message: '请输入验证码' },
              { pattern: /^\d{6}$/, message: '请输入6位验证码' }
            ]}
            extra={
              <Button
                size="small"
                disabled={countdown > 0}
                onClick={handleSendCode}
                loading={loading}
              >
                {countdown > 0 ? `${countdown}s后重发` : '获取验证码'}
              </Button>
            }
          >
            <Input placeholder="请输入验证码" type="number" maxLength={6} />
          </Form.Item>
        </Form>
      }
    />
  )
}

export default LoginModal