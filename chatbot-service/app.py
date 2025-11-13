from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Medical knowledge base
MEDICAL_KNOWLEDGE = {
    "services": {
        "general_checkup": "Khám sức khỏe tổng quát bao gồm: đo huyết áp, kiểm tra tim mạch, xét nghiệm máu cơ bản. Thời gian: 30-45 phút.",
        "dental": "Dịch vụ nha khoa: khám răng, lấy cao răng, trám răng, nhổ răng. Bác sĩ nha khoa chuyên nghiệp.",
        "pediatrics": "Khám nhi khoa: theo dõi phát triển trẻ, tiêm chủng, điều trị bệnh thường gặp ở trẻ em.",
        "cardiology": "Khám tim mạch: siêu âm tim, điện tâm đồ, tư vấn về bệnh tim mạch.",
        "dermatology": "Khám da liễu: điều trị mụn, dị ứng da, bệnh nấm, các vấn đề về da."
    },
    "symptoms": {
        "fever": "Sốt có thể do nhiễm trùng, cảm cúm, hoặc các bệnh khác. Nên đo nhiệt độ và đến khám nếu sốt trên 38.5°C hoặc kéo dài.",
        "headache": "Đau đầu có nhiều nguyên nhân: căng thẳng, thiếu ngủ, huyết áp. Nếu đau đầu dữ dội hoặc kéo dài, nên đến khám.",
        "cough": "Ho có thể do cảm lạnh, dị ứng, hoặc nhiễm trùng đường hô hấp. Ho kéo dài trên 2 tuần nên đi khám.",
        "stomach_pain": "Đau bụng có thể do tiêu hóa, viêm dạ dày, hoặc các vấn đề khác. Đau dữ dội cần khám ngay."
    },
    "booking_info": {
        "hours": "Phòng khám mở cửa: Thứ 2-6: 8:00-20:00, Thứ 7: 8:00-17:00, Chủ nhật: 9:00-15:00",
        "process": "Quy trình đặt lịch: 1) Chọn dịch vụ, 2) Chọn bác sĩ, 3) Chọn ngày giờ, 4) Điền thông tin, 5) Xác nhận",
        "cancel": "Hủy lịch hẹn: Vui lòng hủy trước 24 giờ. Liên hệ: 1900-xxxx hoặc qua email."
    }
}

def get_bot_response(user_message):
    """Generate response based on user message"""
    message_lower = user_message.lower()
    
    # Greeting
    if any(word in message_lower for word in ["xin chào", "hello", "hi", "chào"]):
        return {
            "message": "Xin chào! Tôi là trợ lý ảo của HealthCare Clinic. Tôi có thể giúp bạn:\n\n• Thông tin về dịch vụ khám chữa bệnh\n• Tư vấn về triệu chứng\n• Hướng dẫn đặt lịch hẹn\n• Giờ làm việc và liên hệ\n\nBạn cần hỗ trợ gì?",
            "suggestions": ["Dịch vụ khám bệnh", "Đặt lịch hẹn", "Giờ làm việc"]
        }
    
    # Services inquiry
    if any(word in message_lower for word in ["dịch vụ", "khám", "service", "chữa bệnh"]):
        services_list = "\n".join([f"• {key.replace('_', ' ').title()}: {value}" 
                                   for key, value in MEDICAL_KNOWLEDGE["services"].items()])
        return {
            "message": f"Chúng tôi cung cấp các dịch vụ:\n\n{services_list}\n\nBạn muốn biết thêm về dịch vụ nào?",
            "suggestions": ["Đặt lịch khám", "Giá dịch vụ", "Bác sĩ"]
        }
    
    # Booking inquiry
    if any(word in message_lower for word in ["đặt lịch", "booking", "hẹn", "appointment"]):
        return {
            "message": f"Thông tin đặt lịch:\n\n{MEDICAL_KNOWLEDGE['booking_info']['hours']}\n\n{MEDICAL_KNOWLEDGE['booking_info']['process']}\n\nBạn có thể nhấn nút 'Đặt lịch hẹn' ở góc phải màn hình để bắt đầu đặt lịch.",
            "suggestions": ["Xem bác sĩ", "Hủy lịch hẹn", "Liên hệ"]
        }
    
    # Hours inquiry
    if any(word in message_lower for word in ["giờ", "mở cửa", "hours", "time", "khi nào"]):
        return {
            "message": MEDICAL_KNOWLEDGE['booking_info']['hours'],
            "suggestions": ["Đặt lịch hẹn", "Dịch vụ", "Địa chỉ"]
        }
    
    # Symptoms inquiry
    if any(word in message_lower for word in ["triệu chứng", "bệnh", "đau", "sốt", "ho", "symptom"]):
        symptoms_list = "\n".join([f"• {key.replace('_', ' ').title()}: {value}" 
                                   for key, value in MEDICAL_KNOWLEDGE["symptoms"].items()])
        return {
            "message": f"Một số triệu chứng thường gặp:\n\n{symptoms_list}\n\n⚠️ Lưu ý: Đây chỉ là thông tin tham khảo. Vui lòng đến khám để được chẩn đoán chính xác.",
            "suggestions": ["Đặt lịch khám", "Khám cấp cứu", "Tư vấn thêm"]
        }
    
    # Doctor inquiry
    if any(word in message_lower for word in ["bác sĩ", "doctor", "bs"]):
        return {
            "message": "Đội ngũ bác sĩ của chúng tôi:\n\n• Bác sĩ nội khoa: 5+ năm kinh nghiệm\n• Bác sĩ nhi khoa: Chuyên khoa I\n• Bác sĩ tim mạch: Chuyên khoa II\n• Bác sĩ da liễu: 10+ năm kinh nghiệm\n\nBạn có thể xem chi tiết và đặt lịch với bác sĩ trên trang chủ.",
            "suggestions": ["Đặt lịch hẹn", "Xem hồ sơ bác sĩ", "Dịch vụ"]
        }
    
    # Price inquiry
    if any(word in message_lower for word in ["giá", "phí", "chi phí", "price", "cost", "bao nhiêu"]):
        return {
            "message": "Bảng giá dịch vụ:\n\n• Khám tổng quát: 200.000đ\n• Khám chuyên khoa: 300.000đ\n• Xét nghiệm cơ bản: 150.000đ\n• Siêu âm: 250.000đ\n\n💳 Chúng tôi chấp nhận: Tiền mặt, thẻ, chuyển khoản\n🏥 Bảo hiểm y tế được chấp nhận",
            "suggestions": ["Đặt lịch hẹn", "Bảo hiểm", "Dịch vụ"]
        }
    
    # Emergency
    if any(word in message_lower for word in ["cấp cứu", "khẩn cấp", "emergency", "gấp"]):
        return {
            "message": "🚨 TRƯỜNG HỢP KHẨN CẤP:\n\nVui lòng gọi ngay:\n📞 Cấp cứu: 115\n📞 Phòng khám: 1900-xxxx\n\nĐịa chỉ: 123 Đường ABC, Quận XYZ\n\nNếu không khẩn cấp, bạn có thể đặt lịch khám thường.",
            "suggestions": ["Đặt lịch khám", "Địa chỉ", "Liên hệ"]
        }
    
    # Contact
    if any(word in message_lower for word in ["liên hệ", "contact", "địa chỉ", "phone", "email"]):
        return {
            "message": "📞 Liên hệ với chúng tôi:\n\n• Hotline: 1900-xxxx\n• Email: contact@healthcareclinic.com\n• Địa chỉ: 123 Đường ABC, Quận XYZ, TP.HCM\n• Facebook: fb.com/healthcareclinic\n\nChúng tôi luôn sẵn sàng hỗ trợ bạn!",
            "suggestions": ["Đặt lịch hẹn", "Giờ làm việc", "Dịch vụ"]
        }
    
    # Default response
    return {
        "message": "Xin lỗi, tôi chưa hiểu rõ câu hỏi của bạn. Tôi có thể giúp bạn về:\n\n• Thông tin dịch vụ khám chữa bệnh\n• Đặt lịch hẹn\n• Giờ làm việc\n• Thông tin bác sĩ\n• Giá dịch vụ\n• Liên hệ\n\nBạn muốn hỏi về vấn đề gì?",
        "suggestions": ["Dịch vụ", "Đặt lịch hẹn", "Liên hệ"]
    }

@app.route('/api/chat', methods=['POST'])
def chat():
    """Handle chat messages"""
    try:
        data = request.json
        user_message = data.get('message', '')
        
        if not user_message:
            return jsonify({'error': 'Message is required'}), 400
        
        response = get_bot_response(user_message)
        
        return jsonify({
            'success': True,
            'response': response['message'],
            'suggestions': response.get('suggestions', [])
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'service': 'chatbot'})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
