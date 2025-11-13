# Clinic Management Backend - Spring Boot

## Cấu trúc Project

```
clinic-backend/
├── src/main/java/com/clinic/
│   ├── ClinicApplication.java          # Main application
│   ├── config/
│   │   ├── SecurityConfig.java         # Spring Security configuration
│   │   └── CorsConfig.java             # CORS configuration
│   ├── controller/
│   │   ├── AuthController.java         # Authentication endpoints
│   │   ├── AppointmentController.java  # Appointment management
│   │   └── DoctorController.java       # Doctor management
│   ├── model/
│   │   ├── User.java                   # User entity
│   │   ├── Appointment.java            # Appointment entity
│   │   ├── Doctor.java                 # Doctor entity
│   │   ├── Patient.java                # Patient entity
│   │   └── MedicalRecord.java          # Medical record entity
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── AppointmentRepository.java
│   │   ├── DoctorRepository.java
│   │   ├── PatientRepository.java
│   │   └── MedicalRecordRepository.java
│   ├── service/
│   │   ├── AuthService.java
│   │   └── UserDetailsServiceImpl.java
│   ├── security/
│   │   ├── JwtUtil.java
│   │   └── JwtAuthenticationFilter.java
│   └── dto/
│       ├── LoginRequest.java
│       ├── LoginResponse.java
│       └── AppointmentRequest.java
└── src/main/resources/
    └── application.properties
```

## Cài đặt và Chạy

### 1. Yêu cầu
- Java 17+
- Maven 3.6+
- MySQL 8.0+

### 2. Cấu hình Database

Tạo database MySQL:
```sql
CREATE DATABASE clinic_db;
```

Cập nhật `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/clinic_db
spring.datasource.username=root
spring.datasource.password=your_password
```

### 3. Build và Run

```bash
# Build project
mvn clean install

# Run application
mvn spring-boot:run
```

Server sẽ chạy tại: `http://localhost:8080`

### 4. Khởi tạo dữ liệu mẫu

Gọi API để tạo user mặc định:
```bash
curl -X POST http://localhost:8080/api/auth/init
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/init` - Tạo user mặc định

### Doctors
- `GET /api/doctors` - Lấy danh sách bác sĩ
- `GET /api/doctors/available` - Lấy bác sĩ có sẵn
- `GET /api/doctors/{id}` - Lấy thông tin bác sĩ
- `POST /api/doctors` - Tạo bác sĩ mới (Admin)

### Appointments
- `GET /api/appointments` - Lấy tất cả lịch hẹn
- `GET /api/appointments/{id}` - Lấy chi tiết lịch hẹn
- `GET /api/appointments/status/{status}` - Lấy lịch hẹn theo trạng thái
- `POST /api/appointments/book` - Đặt lịch hẹn (Public)
- `PUT /api/appointments/{id}/status` - Cập nhật trạng thái
- `DELETE /api/appointments/{id}` - Xóa lịch hẹn

## Tài khoản Demo

```
Admin:
- Email: admin@clinic.com
- Password: password123

Receptionist:
- Email: receptionist@clinic.com
- Password: password123

Doctor:
- Email: doctor@clinic.com
- Password: password123
```

## JWT Authentication

Tất cả API (trừ login và book appointment) yêu cầu JWT token trong header:
```
Authorization: Bearer <token>
```

## Testing với Postman

### 1. Login
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "admin@clinic.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "type": "Bearer",
  "id": 1,
  "name": "Admin User",
  "email": "admin@clinic.com",
  "role": "ADMIN"
}
```

### 2. Book Appointment
```
POST http://localhost:8080/api/appointments/book
Content-Type: application/json

{
  "doctorId": 1,
  "patientName": "John Doe",
  "patientEmail": "john@example.com",
  "patientPhone": "0123456789",
  "service": "General Checkup",
  "appointmentDateTime": "2024-01-20T10:00:00",
  "notes": "First visit"
}
```

### 3. Get Appointments (với JWT)
```
GET http://localhost:8080/api/appointments
Authorization: Bearer <your-token>
```

## Database Schema

### users
- id (PK)
- name
- email (unique)
- password (encrypted)
- role (ADMIN, RECEPTIONIST, DOCTOR)
- created_at

### doctors
- id (PK)
- name
- specialty
- qualification
- experience
- bio
- image_url
- available

### patients
- id (PK)
- name
- email
- phone
- address
- date_of_birth
- created_at

### appointments
- id (PK)
- patient_id (FK)
- doctor_id (FK)
- service
- appointment_date_time
- status (PENDING, CONFIRMED, CANCELLED, COMPLETED)
- notes
- created_at

### medical_records
- id (PK)
- patient_id (FK)
- doctor_id (FK)
- diagnosis
- symptoms
- treatment
- prescription
- visit_date
- created_at

## Lưu ý

1. Đổi `jwt.secret` trong `application.properties` thành một chuỗi bảo mật dài hơn
2. Trong production, sử dụng HTTPS
3. Cấu hình CORS cho phù hợp với domain frontend
4. Thêm rate limiting và validation cho production
