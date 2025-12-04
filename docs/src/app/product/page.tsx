"use client";

import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { 
  Calendar, 
  MessageSquare, 
  FileText, 
  Users, 
  BarChart3, 
  Zap,
  Clock,
  Target,
  CheckSquare,
  Brain,
  Palette,
  Layers
} from "lucide-react";

export default function ProductPage() {
  const features = [
    {
      icon: CheckSquare,
      title: "وظایف",
      description: "مدیریت کامل وظایف با اولویت‌بندی هوشمند"
    },
    {
      icon: MessageSquare,
      title: "چت",
      description: "ارتباطات لحظه‌ای و همکاری بی‌وقفه"
    },
    {
      icon: FileText,
      title: "اسناد",
      description: "ایجاد، ویرایش و اشتراک‌گذاری اسناد"
    },
    {
      icon: Calendar,
      title: "تقویم",
      description: "برنامه‌ریزی و مدیریت زمان"
    },
    {
      icon: Brain,
      title: "هوش مصنوعی",
      description: "دستیار هوشمند برای افزایش بهره‌وری"
    },
    {
      icon: Clock,
      title: "ردیابی زمان",
      description: "پیگیری دقیق زمان صرف شده"
    },
    {
      icon: BarChart3,
      title: "نمودار گانت",
      description: "مدیریت پروژه با دید کلی"
    },
    {
      icon: Target,
      title: "داشبورد",
      description: "آنالیز و گزارش‌گیری پیشرفته"
    },
    {
      icon: Palette,
      title: "فرم‌ها",
      description: "جمع‌آوری اطلاعات و درخواست‌ها"
    },
    {
      icon: Layers,
      title: "تخته‌های سفید",
      description: "بارش فکری و طراحی مفهومی"
    },
    {
      icon: Zap,
      title: "اسپرینت‌ها",
      description: "مدیریت چابک پروژه‌ها"
    },
    {
      icon: Users,
      title: "اتوماسیون",
      description: "خودکارسازی فرآیندهای تکراری"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            هر ویژگی که تیم شما نیاز دارد
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            بیش از ۱۰۰ ویژگی برای ارتقای بهره‌وری به سطح بعدی
          </p>
          <Button size="lg" className="mb-16">
            شروع رایگان
          </Button>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary-soft/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              کار را به روش خودتان ببینید
            </h2>
            <p className="text-xl text-muted-foreground">
              فوراً بین ۱۵ نما شامل لیست، بورد، گانت و موارد دیگر جابه‌جا شوید
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="p-8">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Layers className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">سفارشی‌سازی در یک کلیک</h3>
                <p className="text-muted-foreground">
                  پیکربندی پلنو برای انواع مختلف کار به راحتی تغییر یک سوئیچ است
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-8">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">با دیگران به خوبی کار می‌کند</h3>
                <p className="text-muted-foreground">
                  به راحتی با ابزارهایی که قبلاً استفاده می‌کنید یکپارچه می‌شود
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-8">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">آنها را کاملاً جایگزین می‌کند</h3>
                <p className="text-muted-foreground">
                  گسترش اپلیکیشن را حذف کنید و هزینه نرم‌افزار را کاهش دهید
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


