"use client";

import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { 
  Target, 
  TrendingUp, 
  Code, 
  Users, 
  Building,
  Calendar,
  CheckSquare,
  BarChart3,
  FileText,
  Zap
} from "lucide-react";

export default function TemplatesPage() {
  const categories = [
    { id: "all", name: "همه", icon: Target },
    { id: "project-management", name: "مدیریت پروژه", icon: Target },
    { id: "marketing", name: "بازاریابی", icon: TrendingUp },
    { id: "engineering", name: "مهندسی", icon: Code },
    { id: "hr", name: "منابع انسانی", icon: Users },
    { id: "sales", name: "فروش", icon: Building }
  ];

  const templates = [
    {
      id: 1,
      title: "مدیریت پروژه چابک",
      description: "قالب کاملی برای مدیریت پروژه‌های چابک با اسپرینت‌ها و بک‌لاگ",
      category: "project-management",
      icon: Target,
      features: ["مدیریت اسپرینت", "بک‌لاگ محصول", "ردیابی سرعت", "گزارش‌گیری"],
      popular: true
    },
    {
      id: 2,
      title: "کمپین بازاریابی",
      description: "برنامه‌ریزی و اجرای کمپین‌های بازاریابی",
      category: "marketing",
      icon: TrendingUp,
      features: ["تقویم محتوا", "مدیریت تیم", "ردیابی بودجه", "آنالیز نتایج"],
      popular: false
    },
    {
      id: 3,
      title: "توسعه نرم‌افزار",
      description: "مدیریت چرخه کامل توسعه نرم‌افزار",
      category: "engineering",
      icon: Code,
      features: ["مدیریت کد", "CI/CD", "تست و کیفیت", "مستندسازی"],
      popular: true
    },
    {
      id: 4,
      title: "استخدام و آموزش",
      description: "فرآیند کامل استخدام و آموزش کارکنان جدید",
      category: "hr",
      icon: Users,
      features: ["فرآیند مصاحبه", "آموزش کارکنان", "ارزیابی عملکرد", "مدیریت مدارک"],
      popular: false
    },
    {
      id: 5,
      title: "مدیریت فروش",
      description: "ردیابی فرصت‌ها و مدیریت قیف فروش",
      category: "sales",
      icon: Building,
      features: ["CRM", "پیش‌بینی فروش", "مدیریت مشتری", "گزارش فروش"],
      popular: false
    },
    {
      id: 6,
      title: "برنامه‌ریزی رویداد",
      description: "سازماندهی و مدیریت رویدادها و کنفرانس‌ها",
      category: "project-management",
      icon: Calendar,
      features: ["مدیریت تیم", "برنامه زمانی", "مدیریت بودجه", "ثبت‌نام شرکت‌کنندگان"],
      popular: true
    },
    {
      id: 7,
      title: "مدیریت محتوا",
      description: "تولید، برنامه‌ریزی و انتشار محتوا",
      category: "marketing",
      icon: FileText,
      features: ["تقویم محتوا", "فرآیند تولید", "تأیید محتوا", "توزیع چندکاناله"],
      popular: false
    },
    {
      id: 8,
      title: "اتوماسیون فرآیندها",
      description: "خودکارسازی فرآیندهای تکراری و روتین",
      category: "project-management",
      icon: Zap,
      features: ["طراحی فرآیند", "اتوماسیون", "نظارت", "بهینه‌سازی"],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            شروع فوری
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            قالب‌هایی برای هر تیم تا فوراً شروع کنند
          </p>
        </div>
      </section>

      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="outline"
                className="flex items-center gap-2"
              >
                <category.icon className="w-4 h-4" />
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template) => (
              <Card key={template.id} className="group hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <template.icon className="w-6 h-6 text-primary" />
                    </div>
                    {template.popular && (
                      <Badge variant="secondary" className="bg-primary text-white">
                        محبوب
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{template.title}</h3>
                  <p className="text-muted-foreground mb-4">{template.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {template.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckSquare className="w-4 h-4 text-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full">
                    استفاده از قالب
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary-soft/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            قالب مناسبی پیدا نکردید؟
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            با ابزارهای انعطاف‌پذیر پلنو، قالب سفارشی خود را بسازید
          </p>
          <Button size="lg">
            ساخت قالب سفارشی
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}


