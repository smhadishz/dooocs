import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Layers, Download, Star, Plus, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Templates = () => {
  const templates = [
    {
      title: "قالب توسعه نرم‌افزار",
      description: "قالب کامل برای پروژه‌های توسعه نرم‌افزار",
      category: "توسعه",
      rating: 4.8,
      downloads: 1250
    },
    {
      title: "قالب بازاریابی دیجیتال",
      description: "قالب مخصوص کمپین‌های بازاریابی",
      category: "بازاریابی",
      rating: 4.9,
      downloads: 890
    },
    {
      title: "قالب مدیریت محصول",
      description: "قالب برای تیم‌های محصول",
      category: "محصول",
      rating: 4.7,
      downloads: 1100
    },
    {
      title: "قالب طراحی UX/UI",
      description: "قالب برای پروژه‌های طراحی",
      category: "طراحی",
      rating: 4.6,
      downloads: 750
    },
    {
      title: "قالب فروش و CRM",
      description: "قالب برای تیم‌های فروش",
      category: "فروش",
      rating: 4.8,
      downloads: 950
    },
    {
      title: "قالب منابع انسانی",
      description: "قالب برای مدیریت منابع انسانی",
      category: "HR",
      rating: 4.5,
      downloads: 650
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-purple-500/20 via-transparent to-pink-500/20">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <Layers className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-bold mb-6 text-balance">
              قالب‌های پلنو
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-balance">
              پروژه‌ها را با قالب‌های آماده شروع کنید. قالب‌های حرفه‌ای برای انواع مختلف پروژه‌ها
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
              <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold">
                شروع رایگان
                <Plus className="w-5 h-5 mr-2" />
              </a>
              <Button variant="outline" size="lg" className="btn-secondary text-lg px-10 py-4 rounded-xl font-semibold">
                <ArrowRight className="w-5 h-5 mr-2" />
                مشاهده همه قالب‌ها
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">قالب‌های محبوب</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              قالب‌های آماده برای شروع سریع پروژه‌های شما
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template, index) => (
              <div
                key={index}
                className="card-enhanced p-6 hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {template.category}
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current text-yellow-500" />
                    <span className="text-sm text-muted-foreground">{template.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-balance">{template.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed text-balance">{template.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Download className="w-4 h-4" />
                    <span>{template.downloads} دانلود</span>
                  </div>
                  <Button size="sm" className="btn-primary">
                    استفاده
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-6xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="font-bold mb-6 text-balance">چرا از قالب‌ها استفاده کنیم؟</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-balance">
                قالب‌های پلنو به شما کمک می‌کنند تا سریع‌تر شروع کنید و زمان بیشتری برای کارهای مهم صرف کنید
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-muted-foreground">شروع سریع پروژه‌ها</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-muted-foreground">ساختار حرفه‌ای از پیش تعریف شده</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-muted-foreground">قابلیت تنظیم و شخصی‌سازی</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-muted-foreground">صرفه‌جویی در زمان</span>
                </div>
              </div>
            </div>
            <div className="animate-scale-in">
              <div className="card-enhanced p-8 rounded-2xl">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl">
                  <div className="flex items-center space-x-3 mb-4">
                    <Layers className="w-6 h-6" />
                    <span className="font-semibold">قالب آماده</span>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <div className="text-sm font-medium mb-2">مراحل پروژه</div>
                      <div className="space-y-1">
                        <div className="w-full bg-white/30 rounded h-2"></div>
                        <div className="w-3/4 bg-white/30 rounded h-2"></div>
                        <div className="w-1/2 bg-white/30 rounded h-2"></div>
                      </div>
                    </div>
                    <div className="bg-white/20 p-3 rounded-lg">
                      <div className="text-sm font-medium mb-2">وظایف پیش‌فرض</div>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                          <span className="text-xs">برنامه‌ریزی اولیه</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                          <span className="text-xs">اجرای پروژه</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                          <span className="text-xs">بررسی و تست</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">آماده شروع هستید؟</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed text-balance">
              از قالب‌های پلنو استفاده کنید و پروژه‌های خود را سریع‌تر شروع کنید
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

export default Templates;