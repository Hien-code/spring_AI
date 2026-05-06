# 🚀 Backend AI - Spring Boot + Google Gemini API

Một ứng dụng **Spring Boot** đơn giản và mạnh mẽ, tích hợp **Google Generative AI (Gemini) API** để tạo một chatbot AI phản hồi real-time cho **ReactJS**.

![Java](https://img.shields.io/badge/Java-17-orange?logo=java)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.6-green?logo=spring)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Mục lục

- [✨ Tính năng](#-tính-năng)
- [📦 Yêu cầu](#-yêu-cầu)
- [🚀 Cài đặt nhanh](#-cài-đặt-nhanh)
- [🔧 Cấu hình](#-cấu-hình)
- [📡 API Documentation](#-api-documentation)
- [💻 ReactJS Integration](#-reactjs-integration)
- [📁 Cấu trúc Project](#-cấu-trúc-project)
- [🐛 Troubleshooting](#-troubleshooting)

---

## ✨ Tính năng

- ✅ **Giao diện chat hiện đại** với gradient đẹp mắt
- ✅ **Real-time messaging** - gửi/nhận tin nhắn tức thì
- ✅ **Loading animation** khi chờ phản hồi từ AI
- ✅ **Auto-scroll** cuộn tự động đến tin nhắn mới nhất
- ✅ **Xoá lịch sử chat** - làm sạch cuộc hội thoại
- ✅ **Responsive design** - hoạt động tốt trên mobile
- ✅ **Error handling** - xử lý lỗi toàn diện
- ✅ **Timestamp** - hiển thị thời gian cho mỗi tin nhắn
- ✅ **CORS support** - hỗ trợ kết nối từ ReactJS
- ✅ **Google Gemini 1.5 Flash** - AI model mạnh mẽ

---

## 📦 Yêu cầu

### Backend
- **Java 17+** ([Download](https://www.oracle.com/java/technologies/downloads/#java17))
- **Maven 3.6+** ([Download](https://maven.apache.org/download.cgi))

### Frontend
- **Node.js 16+** ([Download](https://nodejs.org/))
- **npm** hoặc **yarn**

### API Key
- **Google API Key** từ [Google AI Studio](https://aistudio.google.com/app/apikey)

---

## 🚀 Cài đặt nhanh

### 1️⃣ Lấy Google API Key

1. Truy cập: https://aistudio.google.com/app/apikey
2. Đăng nhập bằng tài khoản Google
3. Bấm **"Create API Key"**
4. **Copy API Key** (lưu ở nơi an toàn)

### 2️⃣ Clone & Build Backend

```bash
# Clone hoặc đi tới thư mục project
cd /Users/nguyenconghien/Downloads/backendAI

# Build project
mvn clean install
```

### 3️⃣ Chạy Backend

#### **Option 1: Với Maven**
```bash
export GOOGLE_API_KEY="your-api-key-here"
mvn spring-boot:run
```

#### **Option 2: Với Java Runtime**
```bash
export GOOGLE_API_KEY="your-api-key-here"
java -jar target/backendAI-0.0.1-SNAPSHOT.jar
```

#### **Option 3: Trên Windows**
```cmd
set GOOGLE_API_KEY=your-api-key-here
mvn spring-boot:run
```

✅ **Backend sẽ chạy tại**: `http://localhost:8080`

### 4️⃣ Kiểm tra Backend

```bash
# Kiểm tra health check
curl http://localhost:8080/api/chat/health
# Output: "Backend AI is running!"
```

---

## 🔧 Cấu hình

### application.properties

```properties
# Server Configuration
spring.application.name=backendAI
server.port=8080

# Google Generative AI Configuration
google.ai.api.key=${GOOGLE_API_KEY:}

# CORS Configuration
server.servlet.cors.allowed-origins=http://localhost:3000,http://localhost:5173,http://localhost:4173
server.servlet.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
server.servlet.cors.allowed-headers=*
server.servlet.cors.allow-credentials=true

# Logging
logging.level.root=INFO
```

### Biến môi trường

```bash
# Linux/Mac
export GOOGLE_API_KEY="your-key-here"
echo $GOOGLE_API_KEY  # Kiểm tra

# Windows
set GOOGLE_API_KEY=your-key-here
echo %GOOGLE_API_KEY%  # Kiểm tra
```

---

## 📡 API Documentation

### 1. Chat Endpoint

**POST** `/api/chat`

**Headers:**
```json
{
  "Content-Type": "application/json"
}
```

**Request Body:**
```json
{
  "message": "Xin chào! Bạn tên gì?"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Xin chào! Bạn tên gì?",
  "response": "Xin chào! Tôi là Claude, một trợ lý AI được tạo bởi Anthropic...",
  "timestamp": "2024-05-06T10:30:00"
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "error": "Message cannot be empty",
  "timestamp": "2024-05-06T10:30:00"
}
```

### 2. Health Check

**GET** `/api/chat/health`

**Response:**
```
Backend AI is running!
```

---

## 💻 ReactJS Integration

### 📦 Cài đặt (nếu chưa có)

```bash
# Tạo React project (nếu chưa có)
npx create-react-app ai-chat-app
cd ai-chat-app

# Cài đặt axios (optional)
npm install axios
```

### 📝 Sử dụng Component

**Cách 1: Copy file `ChatApp.jsx` vào project React**

```bash
# Copy file vào thư mục src
cp /Users/nguyenconghien/Downloads/backendAI/ChatApp.jsx ~/path-to-react-app/src/
```

**Cách 2: Update `App.jsx`**

```javascript
import ChatApp from './ChatApp';

function App() {
  return <ChatApp />;
}

export default App;
```

**Cách 3: Chạy React**

```bash
npm start
# Ứng dụng sẽ mở tại: http://localhost:3000
```

### 🔗 Ví dụ gọi API từ React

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

#### Sử dụng Axios:
```javascript
import axios from 'axios';

const sendMessage = async (message) => {
  try {
    const response = await axios.post(
      'http://localhost:8080/api/chat',
      { message: message }
    );
    
    console.log('AI Response:', response.data.response);
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
  }
};
```

#### Component Hook Example:
```javascript
import { useState } from 'react';

export default function ChatComponent() {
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
      
      if (data.success) {
        setMessages([
          ...messages,
          { user: input, ai: data.response }
        ]);
        setInput('');
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div>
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
        placeholder="Type message..."
      />
      <button onClick={handleSend} disabled={loading}>
        {loading ? 'Loading...' : 'Send'}
      </button>
    </div>
  );
}
```

---

## 📁 Cấu trúc Project

```
backendAI/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── vn/edu/iuh/backendai/
│   │   │       ├── BackendAiApplication.java       # Entry point
│   │   │       ├── controller/
│   │   │       │   └── ChatController.java          # REST endpoints
│   │   │       ├── service/
│   │   │       │   └── ChatService.java             # AI logic
│   │   │       ├── dto/
│   │   │       │   ├── ChatRequest.java             # Request model
│   │   │       │   └── ChatResponse.java            # Response model
│   │   │       └── config/
│   │   │           └── WebConfig.java               # CORS config
│   │   └── resources/
│   │       └── application.properties               # Config file
│   └── test/
│       └── java/... (unit tests)
├── pom.xml                                          # Maven dependencies
├── ChatApp.jsx                                      # React component
├── SETUP.md                                         # Setup guide
├── README.md                                        # This file
└── target/
    └── backendAI-0.0.1-SNAPSHOT.jar                # JAR file (runnable)
```

---

## 🐛 Troubleshooting

### ❌ "API Key not configured"

**Nguyên nhân:** Biến môi trường `GOOGLE_API_KEY` chưa được set

**Giải pháp:**
```bash
# Kiểm tra API key
echo $GOOGLE_API_KEY

# Nếu rỗng, set API key
export GOOGLE_API_KEY="your-api-key-here"

# Khởi động lại ứng dụng
mvn spring-boot:run
```

### ❌ CORS Error

**Nguyên nhân:** React và Spring chạy trên ports khác nhau

**Giải pháp:**
- Đảm bảo React chạy trên port: `3000`, `5173`, hoặc `4173`
- Đảm bảo Spring chạy trên port: `8080`
- Xóa browser cache hoặc mở tab incognito

### ❌ "Connection refused"

**Nguyên nhân:** Backend không chạy

**Giải pháp:**
```bash
# Kiểm tra backend đang chạy hay không
curl http://localhost:8080/api/chat/health

# Nếu không, started backend
export GOOGLE_API_KEY="your-key-here"
mvn spring-boot:run
```

### ⚠️ "Bad Request" hoặc "Unauthorized"

**Nguyên nhân:** API key không hợp lệ hoặc quota hết

**Giải pháp:**
1. Kiểm tra API key tại: https://aistudio.google.com/app/apikey
2. Tạo API key mới nếu cần
3. Kiểm tra quota tại Google Cloud Console

### 📊 Kiểm tra logs

```bash
# Xem logs chi tiết
mvn spring-boot:run -X

# Hoặc từ JAR file
java -jar target/backendAI-0.0.1-SNAPSHOT.jar --debug
```

---

## 🔐 Bảo mật

- ✅ **Không để lộ API Key**: Luôn sử dụng environment variables
- ✅ **CORS Restriction**: Chỉ cho phép origin từ React app
- ✅ **Input Validation**: Kiểm tra tin nhắn không được rỗng
- ✅ **Error Handling**: Không hiển thị chi tiết lỗi nhạy cảm
- ✅ **HTTPS Ready**: Chuẩn bị để deploy với HTTPS

---

## 📚 Tài liệu tham khảo

- [Google Generative AI API](https://ai.google.dev/)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [Gemini API Pricing](https://ai.google.dev/pricing)

---

## 🤝 Đóng góp

Chào mừng các pull request! Hãy fork project và submit PR của bạn.

---

## 📄 License

MIT License - Tự do sử dụng cho mục đích cá nhân hoặc thương mại.

---

## 👤 Tác giả

Được phát triển với ❤️

**Contact:** [GitHub Issues](https://github.com/your-repo/issues)

---

## ⭐ Hỗ trợ

Nếu project này hữu ích, hãy ⭐ **Star** repo để hỗ trợ!

---

**Last Updated:** May 2024  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

