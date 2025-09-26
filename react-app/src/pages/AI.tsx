import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Brain, Zap, MessageSquare, BarChart, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const AI = () => {
  const features = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "چت هوشمند",
      description: "دستیار هوش مصنوعی برای پاسخ به سوالات و راهنمایی تیم"
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: "تحلیل پیشرفته",
      description: "تحلیل خودکار داده‌ها و ارائه بینش‌های ارزشمند"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "خودکارسازی",
      description: "خودکارسازی وظایف تکراری و بهبود بهره‌وری"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "پیش‌بینی",
      description: "پیش‌بینی روندها و پیشنهاد اقدامات بهینه"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-purple-500/20 via-transparent to-blue-500/20">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <div className="animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-bold mb-6 text-balance">
              هوش مصنوعی پلنو
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-balance">
              قابلیت‌های پیشرفته هوش مصنوعی، ساخته شده در فضای کاری شما. آینده مدیریت پروژه همینجاست
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
              <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold">
                شروع رایگان
                <Plus className="w-5 h-5 mr-2" />
              </a>
              <Button variant="outline" size="lg" className="btn-secondary text-lg px-10 py-4 rounded-xl font-semibold">
                <Sparkles className="w-5 h-5 mr-2" />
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
            <h2 className="font-bold mb-6 text-balance">قابلیت‌های هوش مصنوعی</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
              هوش مصنوعی که کار شما را آسان‌تر و هوشمندتر می‌کند
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-enhanced p-8 text-center hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-balance">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Demo Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-6xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="font-bold mb-6 text-balance">هوش مصنوعی در عمل</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-balance">
                ببینید چگونه هوش مصنوعی پلنو می‌تواند کارهای روزمره شما را خودکار کند و بینش‌های ارزشمندی ارائه دهد
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">تحلیل خودکار پیشرفت پروژه</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">پیشنهاد بهینه‌سازی فرآیندها</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">پاسخ‌دهی هوشمند به سوالات تیم</span>
                </div>
              </div>
            </div>
            <div className="animate-scale-in">
              <div className="card-enhanced p-8 rounded-2xl">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-xl">
                  <div className="flex items-center space-x-3 mb-4">
                    <Brain className="w-6 h-6" />
                    <span className="font-semibold">دستیار هوشمند پلنو</span>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <p className="text-sm">"پروژه ما چطور پیش می‌ره؟"</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-lg">
                      <p className="text-sm">پروژه شما 75% تکمیل شده. 3 وظیفه باقی مانده که باید تا پایان هفته انجام شوند.</p>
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
            <h2 className="font-bold mb-6 text-balance">آینده مدیریت پروژه</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed text-balance">
              با هوش مصنوعی پلنو، تیم شما را به سطح بعدی ببرید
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

export default AI;
