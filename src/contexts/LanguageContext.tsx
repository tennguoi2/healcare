import { createContext, useContext, useState, ReactNode } from "react";

type Language = "vi" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  vi: {
    // Navigation
    "nav.services": "Dịch vụ",
    "nav.doctors": "Bác sĩ",
    "nav.contact": "Liên hệ",
    "nav.faq": "Câu hỏi thường gặp",
    "nav.bookAppointment": "Đặt lịch hẹn",
    
    // Hero
    "hero.title": "Sức khỏe của bạn, Ưu tiên của chúng tôi",
    "hero.subtitle": "Trải nghiệm dịch vụ chăm sóc sức khỏe đẳng cấp thế giới với đội ngũ chuyên gia tận tâm. Đặt lịch hẹn ngay hôm nay và bước đầu tiên hướng tới sức khỏe tốt hơn.",
    "hero.cta": "Đặt lịch khám",
    
    // Services
    "services.title": "Dịch vụ của chúng tôi",
    "services.general": "Khám tổng quát",
    "services.general.desc": "Chăm sóc sức khỏe toàn diện cho mọi lứa tuổi",
    "services.specialist": "Tư vấn chuyên khoa",
    "services.specialist.desc": "Chăm sóc chuyên môn từ các bác sĩ chuyên khoa",
    "services.scheduling": "Đặt lịch dễ dàng",
    "services.scheduling.desc": "Đặt lịch hẹn theo thời gian thuận tiện",
    "services.support": "Hỗ trợ 24/7",
    "services.support.desc": "Hỗ trợ y tế suốt ngày đêm",
    "services.insurance": "Bảo hiểm y tế",
    "services.insurance.desc": "Chấp nhận tất cả các loại bảo hiểm chính",
    "services.family": "Chăm sóc gia đình",
    "services.family.desc": "Chăm sóc sức khỏe toàn diện cho gia đình bạn",
    
    // Doctors
    "doctors.title": "Đội ngũ bác sĩ",
    "doctors.generalPhysician": "Bác sĩ đa khoa",
    "doctors.cardiologist": "Bác sĩ tim mạch",
    "doctors.pediatrician": "Bác sĩ nhi khoa",
    
    // Contact
    "contact.title": "Liên hệ",
    "contact.address": "Địa chỉ",
    "contact.phone": "Điện thoại",
    "contact.email": "Email",
    "contact.hours": "Giờ làm việc",
    "contact.hours.weekday": "Thứ 2 - Thứ 6: 8:00 - 20:00",
    "contact.hours.weekend": "Thứ 7 - Chủ nhật: 9:00 - 17:00",
    
    // FAQ
    "faq.title": "Câu hỏi thường gặp",
    "faq.subtitle": "Tìm câu trả lời cho các câu hỏi phổ biến",
    
    // Dashboard
    "dashboard.patients": "Bệnh nhân",
    "dashboard.appointments": "Lịch hẹn",
    "dashboard.records": "Hồ sơ bệnh án",
    "dashboard.prescriptions": "Toa thuốc",
    "dashboard.profile": "Hồ sơ cá nhân",
    
    // Common
    "common.save": "Lưu",
    "common.cancel": "Hủy",
    "common.edit": "Chỉnh sửa",
    "common.delete": "Xóa",
    "common.add": "Thêm",
    "common.view": "Xem",
    "common.search": "Tìm kiếm",
    "common.filter": "Lọc",
    "common.export": "Xuất",
    "common.print": "In",
    "common.loading": "Đang tải...",
    "common.success": "Thành công",
    "common.error": "Lỗi",
    
    // Footer
    "footer.rights": "© 2024 HealthCare Clinic. Tất cả quyền được bảo lưu.",
    "footer.staffLogin": "Đăng nhập nhân viên",
  },
  en: {
    // Navigation
    "nav.services": "Services",
    "nav.doctors": "Doctors",
    "nav.contact": "Contact",
    "nav.faq": "FAQ",
    "nav.bookAppointment": "Book Appointment",
    
    // Hero
    "hero.title": "Your Health, Our Priority",
    "hero.subtitle": "Experience world-class healthcare with our team of dedicated professionals. Book your appointment today and take the first step towards better health.",
    "hero.cta": "Schedule Your Visit",
    
    // Services
    "services.title": "Our Services",
    "services.general": "General Medicine",
    "services.general.desc": "Comprehensive healthcare for all ages",
    "services.specialist": "Specialist Consultations",
    "services.specialist.desc": "Expert care from certified specialists",
    "services.scheduling": "Easy Scheduling",
    "services.scheduling.desc": "Book appointments at your convenience",
    "services.support": "24/7 Support",
    "services.support.desc": "Round-the-clock medical assistance",
    "services.insurance": "Health Insurance",
    "services.insurance.desc": "We accept all major insurance plans",
    "services.family": "Family Care",
    "services.family.desc": "Complete healthcare for your family",
    
    // Doctors
    "doctors.title": "Meet Our Doctors",
    "doctors.generalPhysician": "General Physician",
    "doctors.cardiologist": "Cardiologist",
    "doctors.pediatrician": "Pediatrician",
    
    // Contact
    "contact.title": "Get In Touch",
    "contact.address": "Address",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.hours": "Hours",
    "contact.hours.weekday": "Monday - Friday: 8:00 AM - 8:00 PM",
    "contact.hours.weekend": "Saturday - Sunday: 9:00 AM - 5:00 PM",
    
    // FAQ
    "faq.title": "Frequently Asked Questions",
    "faq.subtitle": "Find answers to common questions",
    
    // Dashboard
    "dashboard.patients": "Patients",
    "dashboard.appointments": "Appointments",
    "dashboard.records": "Medical Records",
    "dashboard.prescriptions": "Prescriptions",
    "dashboard.profile": "Profile",
    
    // Common
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.add": "Add",
    "common.view": "View",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.export": "Export",
    "common.print": "Print",
    "common.loading": "Loading...",
    "common.success": "Success",
    "common.error": "Error",
    
    // Footer
    "footer.rights": "© 2024 HealthCare Clinic. All rights reserved.",
    "footer.staffLogin": "Staff Login",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("vi");

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.vi] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
