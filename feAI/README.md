# AI Chat UI - React + Spring Boot

Một ứng dụng chat AI đơn giản sử dụng React JS và kết nối với Spring Boot backend.

## 📋 Yêu cầu

- Node.js 16+ 
- npm hoặc yarn
- Spring Boot backend chạy trên `http://localhost:8080`

## 🚀 Cài đặt

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Chạy development server
```bash
npm run dev
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

### 3. Build production
```bash
npm run build
```

## 🔧 Cấu hình Spring Boot Backend

### Endpoint cần thiết

API của bạn cần có endpoint sau:

```
POST /chat
```

**Request body:**
```json
{
  "message": "Xin chào"
}
```

**Response:**
```json
{
  "response": "Xin chào! Tôi có thể giúp gì cho bạn?",
  "message": "Xin chào! Tôi có thể giúp gì cho bạn?"
}
```

### Ví dụ Spring Boot Controller

```java
@RestController
@RequestMapping("/chat")
@CrossOrigin(origins = "http://localhost:3000")
public class ChatController {
    
    @PostMapping
    public ResponseEntity<?> chat(@RequestBody ChatRequest request) {
        String userMessage = request.getMessage();
        // Xử lý tin nhắn với AI model
        String response = aiService.generateResponse(userMessage);
        
        return ResponseEntity.ok(new ChatResponse(response));
    }
}

class ChatRequest {
    private String message;
    // getters/setters
}

class ChatResponse {
    private String response;
    // getters/setters
}
```

## 🎨 Tính năng

✅ Giao diện chat modern  
✅ Scroll tự động đến tin nhắn mới  
✅ Hiển thị trạng thái loading  
✅ Xóa lịch sử chat  
✅ Responsive design (di động, tablet, desktop)  
✅ Xử lý lỗi kết nối  
✅ Timestamp cho mỗi tin nhắn  

## 📁 Cấu trúc Project

```
feAI/
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies
├── src/
│   ├── main.jsx        # React entry point
│   ├── App.jsx         # Chat component
│   ├── index.css       # Global styles
│   └── App.css         # Chat styles
└── README.md
```

## 🔗 Proxy Configuration

Vite được cấu hình để proxy requests từ `/api` tới `http://localhost:8080`:

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, '')
  }
}
```

Vì vậy request từ client sẽ được gửi tới:
```
http://localhost:3000/api/chat → http://localhost:8080/chat
```

## 🐛 Troubleshooting

### Lỗi "Cannot GET /api/chat"
- Đảm bảo Spring Boot đang chạy trên port 8080
- Kiểm tra endpoint trong Spring Boot controller

### CORS Error
- Thêm `@CrossOrigin(origins = "http://localhost:3000")` trong Spring Boot
- Hoặc cấu hình CORS globally trong Spring Boot

### Không hiển thị tin nhắn
- Kiểm tra response format từ server
- Đảm bảo response có `response` hoặc `message` field

## 📝 License

MIT
