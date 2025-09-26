import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Clock, BarChart, Users, DollarSign, Plus, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const TimeTracking = () => {
  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "ردیابی آسان",
      description: "شروع و توقف ردیابی زمان با یک کلیک ساده"
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: "گزارش‌های دقیق",
      description: "گزارش‌های جامع از زمان صرف شده در پروژه‌ها"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "گزارش مشتری",
      description: "گزارش‌های حرفه‌ای برای ارائه به مشتریان"
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "محاسبه هزینه",
      description: "محاسبه خودکار هزینه‌ها بر اساس نرخ ساعتی"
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
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-bold mb-6 text-balance">
              ردیابی زمان پلنو
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-balance">
              آسان‌ترین ردیاب زمان ۳ در ۱ روی کره زمین شامل گزارش‌های مشتری‌محور. مدیریت زمان حرفه‌ای
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
              <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold">
                شروع رایگان
                <Plus className="w-5 h-5 mr-2" />
              </a>
              <Button variant="outline" size="lg" className="btn-secondary text-lg px-10 py-4 rounded-xl font-semibold">
                <Play className="w-5 h-5 mr-2" />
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
            <h2 className="font-bold mb-6 text-balance">ویژگی‌های ردیابی زمان</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              ابزارهای قدرتمند برای مدیریت و ردیابی زمان تیم
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-enhanced p-8 text-center hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-balance">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timer Demo Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-6xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="font-bold mb-6 text-balance">ردیاب زمان ساده</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-balance">
                با ردیاب زمان پلنو، مدیریت زمان تیم شما آسان‌تر از همیشه می‌شود. شروع، توقف و گزارش‌گیری با چند کلیک
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">شروع و توقف آسان با یک کلیک</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">گزارش‌های خودکار و دقیق</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">ادغام با پروژه‌ها و وظایف</span>
                </div>
              </div>
            </div>
            <div className="animate-scale-in">
              <div className="card-enhanced p-8 rounded-2xl">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-xl">
                  <div className="flex items-center space-x-3 mb-6">
                    <Clock className="w-6 h-6" />
                    <span className="font-semibold">ردیاب زمان فعال</span>
                  </div>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold mb-2">02:34:15</div>
                    <div className="text-sm opacity-80">پروژه: طراحی وب‌سایت</div>
                  </div>
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      توقف
                    </button>
                    <button className="flex-1 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      ذخیره
                    </button>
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
            <h2 className="font-bold mb-6 text-balance">زمان را بهتر مدیریت کنید</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed text-balance">
              با ردیاب زمان پلنو، بهره‌وری تیم خود را به سطح بعدی ببرید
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

export default TimeTracking;
