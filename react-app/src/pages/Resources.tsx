import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  PlayCircle, 
  FileText, 
  Users, 
  ArrowRight,
  Download,
  ExternalLink,
  Calendar,
  Clock
} from "lucide-react";

const Resources = () => {
  const resources = [
    {
      type: "راهنما",
      title: "راهنمای شروع سریع",
      description: "راهنمای کامل برای شروع کار با پلنو در کمتر از 10 دقیقه",
      icon: BookOpen,
      readTime: "10 دقیقه",
      category: "آموزش"
    },
    {
      type: "ویدیو",
      title: "آموزش مدیریت پروژه",
      description: "ویدیوی آموزشی کامل برای مدیریت مؤثر پروژه‌ها",
      icon: PlayCircle,
      readTime: "15 دقیقه",
      category: "آموزش"
    },
    {
      type: "مقاله",
      title: "بهترین روش‌های مدیریت تیم",
      description: "نکات و تکنیک‌های اثبات شده برای مدیریت بهتر تیم",
      icon: FileText,
      readTime: "8 دقیقه",
      category: "مدیریت"
    },
    {
      type: "وبینار",
      title: "وبینار معرفی ویژگی‌های جدید",
      description: "آشنایی با آخرین ویژگی‌ها و بهبودهای پلنو",
      icon: Users,
      readTime: "45 دقیقه",
      category: "آپدیت"
    }
  ];

  const categories = [
    {
      title: "آموزش و راهنما",
      count: "25+ منبع",
      description: "راهنماها و آموزش‌های کامل"
    },
    {
      title: "مقالات تخصصی",
      count: "40+ مقاله",
      description: "نکات و بهترین روش‌ها"
    },
    {
      title: "ویدیوهای آموزشی",
      count: "30+ ویدیو",
      description: "آموزش‌های تصویری و عملی"
    },
    {
      title: "وبینارها",
      count: "15+ وبینار",
      description: "جلسات آموزشی زنده"
    }
  ];

  const upcomingEvents = [
    {
      title: "وبینار مدیریت پروژه Agile",
      date: "15 دی 1403",
      time: "16:00",
      type: "وبینار"
    },
    {
      title: "کارگاه آموزش پلنو",
      date: "22 دی 1403", 
      time: "14:00",
      type: "کارگاه"
    },
    {
      title: "جلسه Q&A با تیم پلنو",
      date: "29 دی 1403",
      time: "17:00",
      type: "جلسه پرسش و پاسخ"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            منابع و آموزش
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            همه چیز برای یادگیری و استفاده بهتر از پلنو
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://dev.planooo.com">
              <Button size="lg">
                شروع رایگان
                <ArrowRight className="w-4 h-4 mr-2" />
              </Button>
            </a>
            <Button variant="outline" size="lg">
              مشاهده همه منابع
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">منابع منتخب</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {resources.map((resource, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <resource.icon className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary">{resource.type}</Badge>
                  </div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <p className="text-muted-foreground text-sm">{resource.description}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {resource.readTime}
                    </span>
                    <Badge variant="outline">{resource.category}</Badge>
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    مطالعه
                    <ExternalLink className="w-4 h-4 mr-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-primary-soft/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">دسته‌بندی منابع</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                  <p className="text-primary font-medium mb-3">{category.count}</p>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">رویدادهای آینده</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <Badge variant="outline">{event.type}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{event.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{event.date}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    ثبت‌نام
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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

export default Resources;
