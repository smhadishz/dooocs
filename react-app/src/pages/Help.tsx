import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { HelpCircle, MessageCircle, BookOpen, Video, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const Help = () => {
  const helpCategories = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "راهنمای شروع",
      description: "آموزش‌های گام به گام برای شروع کار با پلنو"
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: "ویدیوهای آموزشی",
      description: "آموزش‌های تصویری برای یادگیری بهتر"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "پشتیبانی آنلاین",
      description: "ارتباط مستقیم با تیم پشتیبانی"
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "سوالات متداول",
      description: "پاسخ به سوالات رایج کاربران"
    }
  ];

  const faqs = [
    {
      question: "چگونه می‌توانم پروژه جدیدی ایجاد کنم؟",
      answer: "برای ایجاد پروژه جدید، روی دکمه 'پروژه جدید' کلیک کنید و اطلاعات مورد نیاز را وارد کنید."
    },
    {
      question: "آیا می‌توانم تیم خود را دعوت کنم؟",
      answer: "بله، می‌توانید اعضای تیم خود را از طریق ایمیل دعوت کنید و دسترسی‌های مختلف به آن‌ها بدهید."
    },
    {
      question: "چگونه می‌توانم زمان کار را ردیابی کنم؟",
      answer: "از ابزار ردیابی زمان استفاده کنید که در هر پروژه و وظیفه در دسترس است."
    },
    {
      question: "آیا داده‌های من امن است؟",
      answer: "بله، تمام داده‌های شما با بالاترین استانداردهای امنیتی محافظت می‌شوند."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-500/20">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-bold mb-6 text-balance">
              مرکز راهنمایی پلنو
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-balance">
              راهنمای کامل برای استفاده از پلنو. آموزش‌ها، پشتیبانی و پاسخ به سوالات شما
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
              <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold">
                شروع رایگان
                <Plus className="w-5 h-5 mr-2" />
              </a>
              <Button variant="outline" size="lg" className="btn-secondary text-lg px-10 py-4 rounded-xl font-semibold">
                <MessageCircle className="w-5 h-5 mr-2" />
                تماس با پشتیبانی
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">راه‌های دریافت کمک</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              روش‌های مختلف برای یادگیری و دریافت پشتیبانی
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {helpCategories.map((category, index) => (
              <div
                key={index}
                className="card-enhanced p-8 text-center hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-balance">{category.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-balance">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">سوالات متداول</h2>
            <p className="text-xl text-muted-foreground leading-relaxed text-balance">
              پاسخ به سوالات رایج کاربران
            </p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="card-enhanced p-6 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-bold mb-3 text-balance">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed text-balance">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="font-bold mb-6 text-balance">نیاز به کمک بیشتری دارید؟</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-balance">
                تیم پشتیبانی ما آماده کمک به شماست. با ما تماس بگیرید و سوالات خود را بپرسید
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">پشتیبانی آنلاین ۲۴/۷</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">مستندات کامل</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Video className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">آموزش‌های تصویری</span>
                </div>
              </div>
            </div>
            <div className="animate-scale-in">
              <div className="card-enhanced p-8 rounded-2xl">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-xl">
                  <div className="flex items-center space-x-3 mb-4">
                    <MessageCircle className="w-6 h-6" />
                    <span className="font-semibold">تماس با پشتیبانی</span>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/20 p-4 rounded-lg">
                      <div className="text-sm font-medium mb-2">پشتیبانی آنلاین</div>
                      <div className="text-xs opacity-80">پاسخ فوری در کمتر از ۵ دقیقه</div>
                    </div>
                    <div className="bg-white/20 p-4 rounded-lg">
                      <div className="text-sm font-medium mb-2">ایمیل پشتیبانی</div>
                      <div className="text-xs opacity-80">support@planooo.com</div>
                    </div>
                    <div className="bg-white/20 p-4 rounded-lg">
                      <div className="text-sm font-medium mb-2">تلفن پشتیبانی</div>
                      <div className="text-xs opacity-80">۰۲۱-۱۲۳۴۵۶۷۸</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Help;
