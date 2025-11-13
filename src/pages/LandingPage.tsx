import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, Heart, Shield, Stethoscope, Users } from "lucide-react";
import ChatWidget from "@/components/ChatWidget";
import FAQSection from "@/components/FAQSection";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LandingPage() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Heart,
      title: t("services.general"),
      description: t("services.general.desc")
    },
    {
      icon: Stethoscope,
      title: t("services.specialist"),
      description: t("services.specialist.desc")
    },
    {
      icon: Calendar,
      title: t("services.scheduling"),
      description: t("services.scheduling.desc")
    },
    {
      icon: Clock,
      title: t("services.support"),
      description: t("services.support.desc")
    },
    {
      icon: Shield,
      title: t("services.insurance"),
      description: t("services.insurance.desc")
    },
    {
      icon: Users,
      title: t("services.family"),
      description: t("services.family.desc")
    }
  ];

  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialty: t("doctors.generalPhysician"),
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
      name: "Dr. Michael Chen",
      specialty: t("doctors.cardiologist"),
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
    },
    {
      name: "Dr. Emily Williams",
      specialty: t("doctors.pediatrician"),
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-blue-900">HealthCare Clinic</h1>
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            <a href="#services" className="text-gray-600 hover:text-blue-600">{t("nav.services")}</a>
            <a href="#doctors" className="text-gray-600 hover:text-blue-600">{t("nav.doctors")}</a>
            <a href="#faq" className="text-gray-600 hover:text-blue-600">{t("nav.faq")}</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600">{t("nav.contact")}</a>
            <LanguageSwitcher />
          </nav>
          <Link to="/book">
            <Button size="lg">{t("nav.bookAppointment")}</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold text-blue-900 mb-6">
          {t("hero.title")}
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          {t("hero.subtitle")}
        </p>
        <Link to="/book">
          <Button size="lg" className="text-lg px-8 py-6">
            {t("hero.cta")}
          </Button>
        </Link>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center text-blue-900 mb-12">{t("services.title")}</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <service.icon className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Doctors Section */}
      <section id="doctors" className="bg-blue-50 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-blue-900 mb-12">{t("doctors.title")}</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <img 
                    src={doctor.image} 
                    alt={doctor.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4"
                  />
                  <CardTitle>{doctor.name}</CardTitle>
                  <CardDescription>{doctor.specialty}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div id="faq">
        <FAQSection />
      </div>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-blue-900 mb-6">{t("contact.title")}</h3>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4 text-left">
                <div>
                  <h4 className="font-semibold text-lg mb-2">{t("contact.address")}</h4>
                  <p className="text-gray-600">123 Healthcare Street, Medical District, City 12345</p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">{t("contact.phone")}</h4>
                  <p className="text-gray-600">(555) 123-4567</p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">{t("contact.email")}</h4>
                  <p className="text-gray-600">info@healthcareclinic.com</p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">{t("contact.hours")}</h4>
                  <p className="text-gray-600">{t("contact.hours.weekday")}</p>
                  <p className="text-gray-600">{t("contact.hours.weekend")}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>{t("footer.rights")}</p>
          <Link to="/staff/login" className="text-blue-300 hover:text-blue-100 text-sm mt-2 inline-block">
            {t("footer.staffLogin")}
          </Link>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
}