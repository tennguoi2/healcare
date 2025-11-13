import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/contexts/LanguageContext";

const faqData = {
  vi: [
    {
      question: "Phòng khám có chấp nhận bảo hiểm y tế không?",
      answer: "Có, chúng tôi chấp nhận hầu hết các loại bảo hiểm y tế bao gồm BHYT, bảo hiểm tư nhân. Vui lòng mang theo thẻ bảo hiểm khi đến khám."
    },
    {
      question: "Thủ tục đặt lịch hẹn như thế nào?",
      answer: "Bạn có thể đặt lịch hẹn qua: 1) Website (nhấn nút Đặt lịch hẹn), 2) Gọi điện thoại: 1900-xxxx, 3) Trực tiếp tại quầy lễ tân. Vui lòng đặt trước ít nhất 24 giờ."
    },
    {
      question: "Giờ làm việc của phòng khám?",
      answer: "Thứ 2-6: 8:00-20:00, Thứ 7: 8:00-17:00, Chủ nhật: 9:00-15:00. Chúng tôi cũng có dịch vụ cấp cứu 24/7."
    },
    {
      question: "Tôi có thể hủy hoặc đổi lịch hẹn không?",
      answer: "Có, bạn có thể hủy hoặc đổi lịch hẹn bằng cách gọi điện trước 24 giờ. Việc hủy muộn có thể bị tính phí."
    },
    {
      question: "Phòng khám có dịch vụ khám tại nhà không?",
      answer: "Có, chúng tôi cung cấp dịch vụ khám bệnh tại nhà cho người cao tuổi và bệnh nhân không thể di chuyển. Vui lòng liên hệ để biết thêm chi tiết."
    },
    {
      question: "Chi phí khám bệnh là bao nhiêu?",
      answer: "Khám tổng quát: 200.000đ, Khám chuyên khoa: 300.000đ. Giá có thể thay đổi tùy dịch vụ. Bảo hiểm y tế được chấp nhận."
    },
    {
      question: "Tôi cần chuẩn bị gì khi đến khám?",
      answer: "Vui lòng mang theo: CMND/CCCD, thẻ bảo hiểm y tế (nếu có), hồ sơ bệnh án cũ (nếu có), danh sách thuốc đang dùng."
    },
    {
      question: "Phòng khám có bãi đỗ xe không?",
      answer: "Có, chúng tôi có bãi đỗ xe miễn phí cho bệnh nhân. Vui lòng lấy phiếu đỗ xe tại quầy lễ tân."
    },
    {
      question: "Làm thế nào để lấy kết quả xét nghiệm?",
      answer: "Kết quả xét nghiệm thường có sau 24-48 giờ. Bạn có thể nhận trực tiếp tại phòng khám hoặc qua email."
    },
    {
      question: "Phòng khám có dịch vụ tiêm chủng không?",
      answer: "Có, chúng tôi cung cấp đầy đủ các loại vắc xin cho trẻ em và người lớn. Vui lòng đặt lịch trước."
    }
  ],
  en: [
    {
      question: "Do you accept health insurance?",
      answer: "Yes, we accept most health insurance plans including national health insurance and private insurance. Please bring your insurance card when visiting."
    },
    {
      question: "How do I book an appointment?",
      answer: "You can book an appointment via: 1) Website (click Book Appointment button), 2) Phone: 1900-xxxx, 3) Walk-in at reception. Please book at least 24 hours in advance."
    },
    {
      question: "What are your operating hours?",
      answer: "Mon-Fri: 8:00 AM-8:00 PM, Saturday: 8:00 AM-5:00 PM, Sunday: 9:00 AM-3:00 PM. We also have 24/7 emergency services."
    },
    {
      question: "Can I cancel or reschedule my appointment?",
      answer: "Yes, you can cancel or reschedule by calling 24 hours in advance. Late cancellations may incur a fee."
    },
    {
      question: "Do you offer home visit services?",
      answer: "Yes, we provide home visit services for elderly patients and those unable to travel. Please contact us for more details."
    },
    {
      question: "How much does a consultation cost?",
      answer: "General consultation: 200,000 VND, Specialist consultation: 300,000 VND. Prices may vary by service. Health insurance accepted."
    },
    {
      question: "What should I bring to my appointment?",
      answer: "Please bring: ID card, health insurance card (if applicable), previous medical records (if any), list of current medications."
    },
    {
      question: "Is parking available?",
      answer: "Yes, we have free parking for patients. Please get a parking ticket from the reception desk."
    },
    {
      question: "How do I get my test results?",
      answer: "Test results are usually available within 24-48 hours. You can collect them at the clinic or receive them via email."
    },
    {
      question: "Do you provide vaccination services?",
      answer: "Yes, we provide all types of vaccines for children and adults. Please book an appointment in advance."
    }
  ]
};

export default function FAQSection() {
  const { language, t } = useLanguage();
  const faqs = faqData[language];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-4">
            {t("faq.title")}
          </h2>
          <p className="text-center text-gray-600 mb-8">
            {t("faq.subtitle")}
          </p>
          
          <Card>
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
