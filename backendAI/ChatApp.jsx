import React, { useState, useRef, useEffect } from 'react';

const ChatApp = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) {
      setError('Vui lòng nhập tin nhắn');
      return;
    }

    const userMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages([...messages, userMessage]);
    setInput('');
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        const aiMessage = { 
          role: 'ai', 
          text: data.response, 
          timestamp: new Date() 
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        setError(data.error || 'Lỗi từ AI');
      }
    } catch (err) {
      setError(`Lỗi: ${err.message}`);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError('');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>💬 AI Chat Assistant</h1>
        <button onClick={clearChat} style={styles.clearBtn}>
          Xoá lịch sử
        </button>
      </div>

      <div style={styles.messagesContainer}>
        {messages.length === 0 ? (
          <div style={styles.emptyState}>
            <h2>Chào mừng! 👋</h2>
            <p>Bắt đầu cuộc trò chuyện với AI</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                ...styles.message,
                ...(msg.role === 'user'
                  ? styles.userMessage
                  : styles.aiMessage)
              }}
            >
              <div style={styles.messageContent}>
                {msg.text}
              </div>
              <div style={styles.timestamp}>
                {msg.timestamp.toLocaleTimeString('vi-VN')}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div style={styles.loadingMessage}>
            <div style={styles.spinner}></div>
            <span>AI đang suy nghĩ...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && (
        <div style={styles.errorBox}>
          ⚠️ {error}
        </div>
      )}

      <div style={styles.inputContainer}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Nhập tin nhắn của bạn... (Enter để gửi, Shift+Enter để xuống dòng)"
          style={styles.input}
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{
            ...styles.sendBtn,
            ...(loading || !input.trim() ? styles.sendBtnDisabled : {})
          }}
        >
          {loading ? '⏳' : '📤'} {loading ? 'Đang gửi...' : 'Gửi'}
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  },
  header: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    color: 'white',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  clearBtn: {
    backgroundColor: '#ff6b6b',
    border: 'none',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background-color 0.3s ease',
  },
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  emptyState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    textAlign: 'center',
  },
  message: {
    display: 'flex',
    flexDirection: 'column',
    padding: '12px 16px',
    borderRadius: '12px',
    maxWidth: '70%',
    wordWrap: 'break-word',
    animation: 'slideIn 0.3s ease-out',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#667eea',
    color: 'white',
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: 'white',
    color: '#333',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  messageContent: {
    marginBottom: '4px',
    lineHeight: '1.4',
  },
  timestamp: {
    fontSize: '12px',
    opacity: 0.7,
  },
  loadingMessage: {
    alignSelf: 'flex-start',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'white',
    padding: '12px 16px',
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTop: '2px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  errorBox: {
    backgroundColor: '#ff6b6b',
    color: 'white',
    padding: '12px 16px',
    margin: '0 20px',
    borderRadius: '8px',
    fontWeight: 'bold',
  },
  inputContainer: {
    display: 'flex',
    gap: '10px',
    padding: '16px 20px',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderTop: '2px solid rgba(255, 255, 255, 0.1)',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    border: 'none',
    borderRadius: '24px',
    fontSize: '14px',
    fontFamily: 'inherit',
    resize: 'none',
    maxHeight: '100px',
    boxSizing: 'border-box',
  },
  sendBtn: {
    padding: '12px 24px',
    backgroundColor: '#667eea',
    border: 'none',
    color: 'white',
    borderRadius: '24px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    transition: 'background-color 0.3s ease',
  },
  sendBtnDisabled: {
    backgroundColor: '#ccc',
    cursor: 'not-allowed',
  },
};

// CSS Animation Keyframes
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @media (max-width: 768px) {
    .chat-message {
      max-width: 85% !important;
    }
  }
`;
document.head.appendChild(styleSheet);

export default ChatApp;

