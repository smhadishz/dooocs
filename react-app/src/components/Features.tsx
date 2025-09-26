import { Card, CardContent } from "@/components/ui/card";
import { 
  Calendar, 
  MessageSquare, 
  FileText, 
  Users, 
  BarChart3, 
  Zap,
  Shield,
  Globe,
  Smartphone
} from "lucide-react";
import collaborationImage from "@/assets/collaboration-feature.jpg";
import mobileApp from "@/assets/mobile-app.jpg";
import { CollaborationAnimation } from "@/components/animations/AnimatedSVG";

const Features = () => {
  const features = [
    {
      icon: Calendar,
      title: "مدیریت زمان هوشمند",
      description: "برنامه‌ریزی و ردیابی زمان با هوش مصنوعی"
    },
    {
      icon: MessageSquare,
      title: "ارتباطات یکپارچه",
      description: "چت، ویدیو کال و اشتراک‌گذاری فایل در یک مکان"
    },
    {
      icon: FileText,
      title: "مدیریت اسناد",
      description: "ذخیره، سازماندهی و همکاری روی اسناد"
    },
    {
      icon: Users,
      title: "همکاری تیمی",
      description: "ابزارهای قدرتمند برای کار گروهی موثر"
    },
    {
      icon: BarChart3,
      title: "آنالیز و گزارش",
      description: "نمودارها و گزارش‌های تفصیلی از عملکرد"
    },
    {
      icon: Zap,
      title: "اتوماسیون",
      description: "خودکارسازی فرآیندهای تکراری"
    }
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            ویژگی‌های
            <span className="bg-gradient-to-l from-primary to-primary-glow bg-clip-text text-transparent"> قدرتمند</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            همه چیزی که برای بهتر کردن کار تیمتون نیاز دارید، توی یک اپلیکیشن زیبا و کاربردی
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-primary-glow rounded-2xl flex items-center justify-center shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20 relative">
          <CollaborationAnimation />
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">همکاری بدون مرز</h3>
            <p className="text-lg text-muted-foreground">
              با ابزارهای همکاری پیشرفته، تیمتون می‌تونه از هر جای دنیا با هم کار کنه.
              چت لحظه‌ای، اشتراک‌گذاری فایل و مدیریت پروژه همه توی یک پلتفرم.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Shield className="w-5 h-5 text-green-500" />
                <span>امنیت بالا و رمزگذاری end-to-end</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Globe className="w-5 h-5 text-blue-500" />
                <span>دسترسی از هر نقطه جهان</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Smartphone className="w-5 h-5 text-purple-500" />
                <span>اپلیکیشن موبایل و دسکتاپ</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src={collaborationImage} 
              alt="Team Collaboration"
              className="w-full h-auto rounded-3xl shadow-2xl"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="lg:order-2 space-y-6">
            <h3 className="text-3xl font-bold">همیشه در دسترس</h3>
            <p className="text-lg text-muted-foreground">
              اپلیکیشن موبایل ما بهتون امکان مدیریت کار و همکاری با تیم رو حتی توی راه می‌ده.
              رابط کاربری بهینه شده برای موبایل و تمام امکانات دسکتاپ.
            </p>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-primary-soft rounded-xl">
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <div className="text-sm text-muted-foreground">آپتایم</div>
              </div>
              <div className="p-4 bg-primary-soft rounded-xl">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">پشتیبانی</div>
              </div>
            </div>
          </div>
          <div className="lg:order-1 relative">
            <img 
              src={mobileApp} 
              alt="Mobile App"
              className="w-full max-w-sm mx-auto h-auto rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;