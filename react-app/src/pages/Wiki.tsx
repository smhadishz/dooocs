import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { BookOpen, Search, Users, FileText, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Wiki = () => {
  const features = [
    {
      icon: <Search className="w-6 h-6" />,
      title: "جستجوی قدرتمند",
      description: "جستجوی فوری در تمام محتوای ویکی با فیلترهای پیشرفته"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "همکاری تیمی",
      description: "ویرایش همزمان و نظرات تیمی روی صفحات ویکی"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "قالب‌های آماده",
      description: "قالب‌های از پیش تعریف شده برای انواع مختلف محتوا"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "سازماندهی هوشمند",
      description: "دسته‌بندی خودکار و برچسب‌گذاری محتوا"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-soft/30 via-transparent to-primary-soft/10">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-bold mb-6 text-balance">
              ویکی پلنو
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-balance">
              دانش متمرکز برای پروژه‌ها، فضای تیمی و کل شرکت. تمام اطلاعات مهم تیم شما در یک مکان
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
              <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold">
                شروع رایگان
                <Plus className="w-5 h-5 mr-2" />
              </a>
              <Button variant="outline" size="lg" className="btn-secondary text-lg px-10 py-4 rounded-xl font-semibold">
                <BookOpen className="w-5 h-5 mr-2" />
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
            <h2 className="font-bold mb-6 text-balance">ویژگی‌های ویکی پلنو</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              ابزارهای قدرتمند برای مدیریت و سازماندهی دانش تیمی
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-enhanced p-8 text-center hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-balance">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <h2 className="font-bold mb-6 text-balance">آماده شروع هستید؟</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed text-balance">
              ویکی پلنو را امتحان کنید و ببینید چگونه می‌تواند دانش تیم شما را متحول کند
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

export default Wiki;
