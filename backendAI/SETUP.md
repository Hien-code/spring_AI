# Backend AI - Spring Boot with Google Gemini API

Một ứng dụng Spring Boot đơn giản tích hợp Google Generative AI (Gemini) API cho các ứng dụng ReactJS.

## 🎯 Tính năng

- ✅ Giao diện chat hiện đại với gradient
- ✅ Gửi nhận tin nhắn real-time
- ✅ Loading animation khi chờ response
- ✅ Cuộn tự động đến tin nhắn mới
- ✅ Xoá lịch sử chat
- ✅ Responsive design (mobile-friendly)
- ✅ Xủ lý lỗi toàn diện
- ✅ Timestamp cho mỗi tin nhắn
- ✅ CORS support cho ReactJS frontend

## 📋 Yêu cầu

- Java 17+
- Maven 3.6+
- Google AI API Key (từ [Google AI Studio](https://aistudio.google.com))

## 🚀 Cài đặt

### 1. Lấy Google API Key

1. Truy cập [Google AI Studio](https://aistudio.google.com)
2. Đăng nhập bằng tài khoản Google
3. Tạo một API key mới
4. Copy API key

### 2. Build Project

```bash
cd /Users/nguyenconghien/Downloads/backendAI
mvn clean install
```

### 3. Chạy ứng dụng

#### Option 1: Sử dụng Maven
```bash
export GOOGLE_API_KEY="your-api-key-here"
mvn spring-boot:run
```

#### Option 2: Sử dụng Java
```bash
java -Dgoogle.ai.api.key="your-api-key-here" -jar target/backendAI-0.0.1-SNAPSHOT.jar
```

#### Option 3: Sử dụng environment variable
```bash
export GOOGLE_API_KEY="your-api-key-here"
java -jar target/backendAI-0.0.1-SNAPSHOT.jar
```

Ứng dụng sẽ chạy tại: **http://localhost:8080**

## 📡 API Endpoints

### 1. Chat Endpoint
**POST** `/api/chat`

**Request Body:**
```json
{
  "message": "Xin chào! Bạn tên gì?"
}
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Xin chào! Bạn tên gì?",
  "response": "Xin chào! Tôi là Claude, một trợ lý AI...",
  "timestamp": "2024-05-06T10:30:00"
}
```

**Response Error (500):**
```json
{
  "success": false,
  "error": "Error message",
  "timestamp": "2024-05-06T10:30:00"
}
```

### 2. Health Check
**GET** `/api/chat/health`

**Response:**
```
Backend AI is running!
```

## 🔧 Cấu hình

Các cấu hình có sẵn trong `application.properties`:

```properties
# Server
server.port=8080

# API Key (hoặc đặt GOOGLE_API_KEY environment variable)
google.ai.api.key=${GOOGLE_API_KEY:}

# CORS - cho phép ReactJS frontend kết nối
server.servlet.cors.allowed-origins=http://localhost:3000,http://localhost:5173
server.servlet.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
server.servlet.cors.allowed-headers=*
server.servlet.cors.allow-credentials=true
```

## 💡 Sử dụng với ReactJS

### Cài đặt axios hoặc fetch
```bash
npm install axios
```

### Ví dụ gọi API từ ReactJS

#### Sử dụng Axios:
```javascript
import axios from 'axios';

const sendMessage = async (message) => {
  try {
    const response = await axios.post('http://localhost:8080/api/chat', {
      message: message
    });
    
    console.log('AI Response:', response.data.response);
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

#### Sử dụng Fetch API:
```javascript
const sendMessage = async (message) => {
  try {
    const response = await fetch('http://localhost:8080/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: message })
    });
    
    const data = await response.json();
    console.log('AI Response:', data.response);
    return data;
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

### Component React ví dụ:
```javascript
import { useState } from 'react';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });

      const data = await response.json();
      
      setMessages([
        ...messages,
        { user: input, ai: data.response }
      ]);
      setInput('');
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i}>
            <p><strong>You:</strong> {msg.user}</p>
            <p><strong>AI:</strong> {msg.ai}</p>
          </div>
        ))}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        placeholder="Type your message..."
      />
      <button onClick={handleSend} disabled={loading}>
        {loading ? 'Loading...' : 'Send'}
      </button>
    </div>
  );
}
```

## 📁 Cấu trúc Project

```
backendAI/
├── src/
│   ├── main/
│   │   ├── java/vn/edu/iuh/backendai/
│   │   │   ├── BackendAiApplication.java
│   │   │   ├── controller/
│   │   │   │   └── ChatController.java         # REST endpoints
│   │   │   ├── service/
│   │   │   │   └── ChatService.java            # Google AI logic
│   │   │   ├── dto/
│   │   │   │   ├── ChatRequest.java            # Request DTO
│   │   │   │   └── ChatResponse.java           # Response DTO
│   │   │   └── config/
│   │   │       └── WebConfig.java              # CORS configuration
│   │   └── resources/
│   │       └── application.properties
│   └── test/
│       └── java/...
├── pom.xml
├── mvnw
└── README.md
```

## 🔐 Bảo mật

- **Không để lộ API Key**: Luôn sử dụng environment variables
- **CORS Restriction**: Chỉ cho phép origin từ React app của bạn
- **Input Validation**: Kiểm tra tin nhắn không được rỗng
- **Error Handling**: Không hiển thị chi tiết lỗi nhạy cảm

## 🐛 Troubleshooting

### "API Key not configured"
```bash
# Kiểm tra API key
echo $GOOGLE_API_KEY

# Thiết lập nếu chưa có
export GOOGLE_API_KEY="your-key-here"
```

### CORS Error
- Kiểm tra ports React (3000, 5173) và Spring (8080)
- Đảm bảo WebConfig.java được load

### "Failed to generate content"
- Kiểm tra API key có hợp lệ
- Kiểm tra kết nối internet
- Xem logs: `tail -f logs.txt`

## 📚 Tài liệu tham khảo

- [Google Generative AI - Java](https://github.com/google/generative-ai-java)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)

## 📄 License

MIT License

---

**Tác giả**: Developed with ❤️
**Last Updated**: May 2024

