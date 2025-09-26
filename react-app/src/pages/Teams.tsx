import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, MessageSquare, Calendar, Target, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Teams = () => {
  const features = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "همکاری تیمی",
      description: "ابزارهای قدرتمند برای همکاری و ارتباط تیمی"
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "چت و نظرات",
      description: "ارتباط مستقیم و نظرات روی پروژه‌ها و وظایف"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "برنامه‌ریزی",
      description: "برنامه‌ریزی مشترک و مدیریت زمان تیمی"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "اهداف مشترک",
      description: "تعیین و پیگیری اهداف تیمی و فردی"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-green-500/20 via-transparent to-blue-500/20">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-bold mb-6 text-balance">
              مدیریت تیم‌ها
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-balance">
              همکاری تیمی مؤثر با ابزارهای قدرتمند پلنو. تیم‌های خود را بهتر مدیریت کنید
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
            <h2 className="font-bold mb-6 text-balance">ویژگی‌های مدیریت تیم</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              ابزارهای جامع برای مدیریت و همکاری تیمی
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-enhanced p-8 text-center hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-balance">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Collaboration Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-6xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="font-bold mb-6 text-balance">همکاری تیمی مؤثر</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-balance">
                با ابزارهای همکاری پلنو، تیم‌های شما می‌توانند بهتر از همیشه کار کنند. ارتباط، هماهنگی و بهره‌وری در یک مکان
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">ارتباط مستقیم و فوری</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">اشتراک‌گذاری فایل و اسناد</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">نظارت بر پیشرفت تیمی</span>
                </div>
              </div>
            </div>
            <div className="animate-scale-in">
              <div className="card-enhanced p-8 rounded-2xl">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">A</span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm">احمد محمدی</div>
                      <div className="text-xs text-muted-foreground">در حال کار روی طراحی UI</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">س</span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm">سارا احمدی</div>
                      <div className="text-xs text-muted-foreground">تکمیل تست‌های واحد</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">م</span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm">محمد رضایی</div>
                      <div className="text-xs text-muted-foreground">بررسی کدهای جدید</div>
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
            <h2 className="font-bold mb-6 text-balance">تیم‌های بهتر، نتایج بهتر</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed text-balance">
              با ابزارهای مدیریت تیم پلنو، همکاری تیمی خود را به سطح بعدی ببرید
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

export default Teams;
