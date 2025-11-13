# Chatbot Service - Python Flask

API chatbot y tế cho HealthCare Clinic

## Cài đặt

### 1. Yêu cầu
- Python 3.8+
- pip

### 2. Cài đặt dependencies

```bash
cd chatbot-service
pip install -r requirements.txt
```

### 3. Cấu hình

Tạo file `.env`:
```bash
cp .env.example .env
```

### 4. Chạy server

```bash
python app.py
```

Server sẽ chạy tại: `http://localhost:5000`

## API Endpoints

### POST /api/chat
Gửi tin nhắn và nhận phản hồi từ chatbot

**Request:**
```json
{
  "message": "Xin chào"
}
```

**Response:**
```json
{
  "success": true,
  "response": "Xin chào! Tôi là trợ lý ảo...",
  "suggestions": ["Dịch vụ khám bệnh", "Đặt lịch hẹn", "Giờ làm việc"]
}
```

### GET /api/health
Kiểm tra trạng thái service

**Response:**
```json
{
  "status": "healthy",
  "service": "chatbot"
}
```

## Tính năng

Chatbot có thể trả lời về:

1. **Dịch vụ khám chữa bệnh**
   - Khám tổng quát
   - Nha khoa
   - Nhi khoa
   - Tim mạch
   - Da liễu

2. **Đặt lịch hẹn**
   - Giờ làm việc
   - Quy trình đặt lịch
   - Hủy lịch hẹn

3. **Triệu chứng**
   - Sốt
   - Đau đầu
   - Ho
   - Đau bụng

4. **Thông tin bác sĩ**
   - Chuyên khoa
   - Kinh nghiệm

5. **Giá dịch vụ**
   - Bảng giá
   - Phương thức thanh toán
   - Bảo hiểm

6. **Liên hệ**
   - Hotline
   - Email
   - Địa chỉ

## Testing

### Với cURL:

```bash
# Test health check
curl http://localhost:5000/api/health

# Test chat
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Xin chào"}'
```

### Với Postman:

1. **Health Check:**
   - Method: GET
   - URL: `http://localhost:5000/api/health`

2. **Chat:**
   - Method: POST
   - URL: `http://localhost:5000/api/chat`
   - Body (JSON):
   ```json
   {
     "message": "Tôi muốn đặt lịch khám"
   }
   ```

## Tích hợp với Frontend

Cập nhật `ChatWidget.tsx` để gọi API:

```typescript
const sendMessage = async (message: string) => {
  try {
    const response = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await response.json();
    return data.response;
  } catch (error) {
    console.error('Chat error:', error);
    return 'Xin lỗi, có lỗi xảy ra. Vui lòng thử lại.';
  }
};
```

## Production Deployment

### Với Gunicorn:

```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Với Docker:

```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

## Nâng cấp với OpenAI

Để sử dụng GPT cho câu trả lời thông minh hơn:

1. Thêm OpenAI API key vào `.env`
2. Uncomment code OpenAI trong `app.py`
3. Chatbot sẽ tự động sử dụng GPT khi có API key

## Lưu ý

- Đây là chatbot rule-based đơn giản
- Có thể mở rộng với NLP/ML models
- Có thể tích hợp với database để lưu lịch sử chat
- Có thể thêm authentication nếu cần
