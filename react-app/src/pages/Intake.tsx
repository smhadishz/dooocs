import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Inbox, Filter, CheckCircle, Clock, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Intake = () => {
  const features = [
    {
      icon: <Inbox className="w-6 h-6" />,
      title: "صف دریافت",
      description: "تمام درخواست‌های جدید در یک مکان متمرکز"
    },
    {
      icon: <Filter className="w-6 h-6" />,
      title: "فیلتر هوشمند",
      description: "دسته‌بندی خودکار درخواست‌ها بر اساس اولویت و نوع"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "تأیید پیش از کار",
      description: "بررسی و تأیید درخواست‌ها قبل از شروع کار"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "ردیابی زمان",
      description: "نظارت بر زمان صرف شده برای هر درخواست"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-orange-500/20 via-transparent to-red-500/20">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <Inbox className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-bold mb-6 text-balance">
              سیستم دریافت پلنو
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-balance">
              صف تأیید پیش از کار برای همه آیتم‌های کاری جمع‌آوری شده خارج از پلنو. کنترل کامل بر درخواست‌های ورودی
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
              <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold">
                شروع رایگان
                <Plus className="w-5 h-5 mr-2" />
              </a>
              <Button variant="outline" size="lg" className="btn-secondary text-lg px-10 py-4 rounded-xl font-semibold">
                <ArrowRight className="w-5 h-5 mr-2" />
                مشاهده دمو
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">ویژگی‌های سیستم دریافت</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              مدیریت حرفه‌ای درخواست‌های ورودی با ابزارهای قدرتمند
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-enhanced p-8 text-center hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-balance">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-6xl mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">فرآیند دریافت</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              از دریافت درخواست تا تأیید نهایی، همه چیز تحت کنترل شما
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Inbox className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">دریافت</h3>
              <p className="text-muted-foreground">درخواست‌ها از منابع مختلف جمع‌آوری می‌شوند</p>
            </div>
            
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Filter className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">بررسی</h3>
              <p className="text-muted-foreground">درخواست‌ها بررسی و اولویت‌بندی می‌شوند</p>
            </div>
            
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">تأیید</h3>
              <p className="text-muted-foreground">درخواست‌های تأیید شده به پروژه اضافه می‌شوند</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">کنترل کامل بر درخواست‌ها</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed text-balance">
              سیستم دریافت پلنو را امتحان کنید و ببینید چگونه می‌تواند فرآیندهای شما را بهبود دهد
            </p>
            <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center text-lg px-12 py-4 rounded-xl font-semibold">
              شروع رایگان
              <Plus className="w-5 h-5 mr-2" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Intake;
