import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (e) => {
    e.preventDefault()
    
    if (!input.trim()) return

    // Thêm tin nhắn người dùng
    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      // Gọi API Spring Boot
      const response = await axios.post('/api/chat', {
        message: input
      }, {
        timeout: 30000
      })

      // Thêm tin nhắn AI
      const aiMessage = {
        id: Date.now() + 1,
        text: response.data.response || response.data.message || 'Không có phản hồi',
        sender: 'ai',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Error:', error)
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Lỗi kết nối. Vui lòng thử lại.',
        sender: 'error',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([])
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>🤖 AI Chat</h1>
        <button className="clear-btn" onClick={clearChat}>Xóa</button>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>Bắt đầu cuộc trò chuyện với AI</p>
            <p className="subtitle">Nhập câu hỏi hoặc bình luận của bạn dưới đây</p>
          </div>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className={`message message-${msg.sender}`}>
              <div className="message-content">
                <span className="message-avatar">
                  {msg.sender === 'user' ? '👤' : msg.sender === 'error' ? '⚠️' : '🤖'}
                </span>
                <div className="message-text">
                  {msg.text}
                </div>
              </div>
              <div className="message-time">
                {msg.timestamp.toLocaleTimeString('vi-VN')}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="message message-loading">
            <div className="message-content">
              <span className="message-avatar">🤖</span>
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={sendMessage}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nhập tin nhắn..."
          disabled={loading}
          className="chat-input"
        />
        <button 
          type="submit" 
          disabled={loading || !input.trim()}
          className="send-btn"
        >
          {loading ? '...' : '📤'}
        </button>
      </form>
    </div>
  )
}

export default App
