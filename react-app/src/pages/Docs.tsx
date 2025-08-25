import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  BookOpen,
  PlayCircle,
  FileText,
  Users,
  Settings,
  Zap,
  BarChart3,
  MessageSquare,
  Search,
  ArrowRight
} from "lucide-react";

const Docs = () => {
  const sections = [
    {
      id: "getting-started",
      title: "شروع کار",
      description: "راهنمای کامل برای شروع کار با پلنو",
      icon: PlayCircle,
      articles: [
        "نصب و راه‌اندازی اولیه",
        "ایجاد اولین پروژه",
        "دعوت اعضای تیم",
        "تنظیمات پایه"
      ]
    },
    {
      id: "features",
      title: "ویژگی‌ها",
      description: "راهنمای تفصیلی ویژگی‌های پلنو",
      icon: Settings,
      articles: [
        "مدیریت وظایف",
        "تقویم و برنامه‌ریزی",
        "داشبورد و گزارش‌ها",
        "فایل‌ها و اسناد"
      ]
    },
    {
      id: "automation",
      title: "اتوماسیون",
      description: "خودکارسازی فرآیندها و بهینه‌سازی",
      icon: Zap,
      articles: [
        "ایجاد اتوماسیون ساده",
        "قوانین پیشرفته",
        "یکپارچگی با ابزارها",
        "نمونه‌های کاربردی"
      ]
    },
    {
      id: "collaboration",
      title: "همکاری",
      description: "ابزارها و روش‌های همکاری تیمی",
      icon: Users,
      articles: [
        "چت و ارتباطات",
        "اشتراک‌گذاری فایل",
        "نظرات و بازخورد",
        "مدیریت مجوزها"
      ]
    },
    {
      id: "reporting",
      title: "گزارش‌گیری",
      description: "آنالیز و گزارش‌گیری از عملکرد",
      icon: BarChart3,
      articles: [
        "ایجاد داشبورد",
        "گزارش‌های آماده",
        "نمودارها و چارت‌ها",
        "صادرات داده‌ها"
      ]
    },
    {
      id: "api",
      title: "API و توسعه",
      description: "راهنمای توسعه‌دهندگان",
      icon: FileText,
      articles: [
        "مقدمه API",
        "احراز هویت",
        "نمونه کدها",
        "Webhook ها"
      ]
    }
  ];

  const popularArticles = [
    {
      title: "نحوه ایجاد اولین پروژه",
      category: "شروع کار",
      readTime: "5 دقیقه"
    },
    {
      title: "راه‌اندازی اتوماسیون ساده",
      category: "اتوماسیون",
      readTime: "8 دقیقه"
    },
    {
      title: "طراحی داشبورد مؤثر",
      category: "گزارش‌گیری",
      readTime: "12 دقیقه"
    },
    {
      title: "مدیریت تیم در پلنو",
      category: "همکاری",
      readTime: "7 دقیقه"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            مرکز راهنما
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            همه چیزی که برای استفاده بهینه از پلنو نیاز دارید
          </p>
          <div className="max-w-lg mx-auto relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              type="search" 
              placeholder="جستجو در راهنماها..." 
              className="w-full pr-10"
            />
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="outline" className="flex items-center gap-2">
              <PlayCircle className="w-4 h-4" />
              شروع سریع
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              API مستندات
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              پشتیبانی
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              آموزش ویدیویی
            </Button>
          </div>
        </div>
      </section>

      {/* Documentation Sections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">راهنماهای کامل</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sections.map((section) => (
              <Card key={section.id} className="group hover:shadow-lg transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <section.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{section.title}</h3>
                  <p className="text-muted-foreground mb-6">{section.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {section.articles.map((article, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                        <ArrowRight className="w-4 h-4" />
                        {article}
                      </li>
                    ))}
                  </ul>
                  
                  <Button variant="outline" className="w-full">
                    مشاهده همه
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-20 bg-primary-soft/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">مقالات محبوب</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {popularArticles.map((article, index) => (
              <Card key={index} className="group hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{article.category}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Tutorials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">آموزش‌های ویدیویی</h2>
          <p className="text-xl text-muted-foreground mb-12">
            یادگیری بصری با ویدیوهای آموزشی گام به گام
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((video) => (
              <Card key={video} className="group hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-video bg-gradient-to-br from-primary-soft/20 to-primary-soft/5 flex items-center justify-center relative">
                  <PlayCircle className="w-16 h-16 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    آموزش کامل ویژگی {video}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    راهنمای کامل استفاده از ویژگی‌های کلیدی پلنو
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Button size="lg" className="mt-8">
            مشاهده همه ویدیوها
          </Button>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-20 bg-primary-soft/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            سوالی دارید؟
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            تیم پشتیبانی ما آماده کمک به شماست
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              تماس با پشتیبانی
            </Button>
            <Button variant="outline" size="lg">
              انجمن کاربران
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Docs;