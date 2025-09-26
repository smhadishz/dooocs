import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Rocket, Zap, Target, TrendingUp, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Startups = () => {
  const features = [
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "شروع سریع",
      description: "راه‌اندازی سریع و آسان برای استارتاپ‌ها"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "انعطاف‌پذیری",
      description: "قابلیت تنظیم و تطبیق با نیازهای در حال رشد"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "تمرکز بر هدف",
      description: "ابزارهای ساده برای تمرکز بر اهداف اصلی"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "رشد مقیاس‌پذیر",
      description: "همراه با رشد استارتاپ شما رشد می‌کند"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-yellow-500/20 via-transparent to-orange-500/20">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-bold mb-6 text-balance">
              پلنو برای استارتاپ‌ها
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-balance">
              فقط ساختار کافی برای بنیان‌گذاران و اولین استخدام‌ها. مدیریت پروژه ساده و مؤثر برای استارتاپ‌ها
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
            <h2 className="font-bold mb-6 text-balance">ویژگی‌های مخصوص استارتاپ‌ها</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              ابزارهای ساده و مؤثر برای رشد سریع استارتاپ‌ها
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-enhanced p-8 text-center hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-balance">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Startup Journey Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-6xl mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">سفر استارتاپ شما</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              از ایده تا اجرا، پلنو همراه شماست
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">ایده‌پردازی</h3>
              <p className="text-muted-foreground">تعریف اهداف و برنامه‌ریزی اولیه</p>
            </div>
            
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">اجرا</h3>
              <p className="text-muted-foreground">شروع کار و مدیریت وظایف</p>
            </div>
            
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">رشد</h3>
              <p className="text-muted-foreground">مقیاس‌پذیری و توسعه تیم</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">قیمت‌گذاری مناسب استارتاپ‌ها</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed text-balance">
              شروع رایگان با قابلیت‌های کامل برای تیم‌های کوچک
            </p>
            <div className="card-enhanced p-8 rounded-2xl max-w-md mx-auto">
              <div className="text-4xl font-bold mb-2">رایگان</div>
              <div className="text-muted-foreground mb-6">برای همیشه</div>
              <div className="space-y-3 text-right">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">تا ۵ عضو تیم</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">پروژه‌های نامحدود</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">ردیابی زمان</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">گزارش‌های پایه</span>
                </div>
              </div>
              <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center w-full mt-6 text-lg px-6 py-3 rounded-xl font-semibold">
                شروع رایگان
                <Plus className="w-5 h-5 mr-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Startups;
