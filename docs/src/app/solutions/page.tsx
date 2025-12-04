"use client";

import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { 
  Target, 
  TrendingUp, 
  Code, 
  Users, 
  Building
} from "lucide-react";

export default function SolutionsPage() {
  const solutions = [
    {
      id: "pmo",
      icon: Target,
      title: "PMO",
      subtitle: "پروژه‌ها را به موقع، هر بار تحویل دهید",
      description: "تیم‌ها را با یک راه‌حل کامل مدیریت پروژه کارآمدتر کنید",
      features: [
        "کاهش زمان تحویل با قالب‌های سفارشی",
        "ردیابی تلاش برای تأثیر با برنامه‌ریزی OKR",
        "مدیریت پروژه‌های پیچیده در مقیاس"
      ],
      quote: "پلنو همه تیم‌های ما را در یک مکان گرد هم می‌آورد تا بتوانند در مسیر درست باقی بمانند، همکاری و ارتباط برقرار کنند.",
      color: "bg-blue-500"
    },
    {
      id: "marketing",
      icon: TrendingUp,
      title: "بازاریابی",
      subtitle: "راه‌حل کامل بازاریابی",
      description: "مرکز کاری همه‌کاره برای تیم‌های بازاریابی مدرن، کاملاً رایگان",
      features: [
        "ساخت طرح‌های بصری که تیم‌ها را در مسیر نگه می‌دارد",
        "تسریع تحویل با قالب‌ها و تقویم‌ها",
        "استفاده از هوش مصنوعی برای تسریع تولید محتوا"
      ],
      quote: "پلنو ما را قادر می‌سازد منابع را مؤثرتر بهینه کنیم و GTM خود را در سراسر کسب‌وکار هم‌تراز کنیم.",
      color: "bg-green-500"
    },
    {
      id: "product",
      icon: Code,
      title: "محصول",
      subtitle: "برنامه‌ریزی، ساخت و ارسال، همه در یک مکان",
      description: "تنها جعبه‌ابزار همه‌کاره مدیریت محصول، کاملاً رایگان",
      features: [
        "گردش‌کار چابک انعطاف‌پذیر برای تیم‌های سریع",
        "کاهش زمان توسعه با نقشه‌راه‌های بصری",
        "ارتباط به‌روزرسانی‌ها و اولویت‌های محصول"
      ],
      quote: "با پلنو، ساعت‌ها وقت هدر رفته در مقایسه با Jira را بازیافته‌ایم. حتی بهتر، انتشار محصولات‌مان را تسریع کرده‌ایم.",
      color: "bg-purple-500"
    },
    {
      id: "engineering",
      icon: Users,
      title: "مهندسی",
      subtitle: "ساخت بیشتر، کار مشغله کمتر",
      description: "پلتفرم توسعه محصول end-to-end شما، کاملاً رایگان",
      features: [
        "گردش‌کار چابک انعطاف‌پذیر برای تیم‌های سریع",
        "ردیابی وابستگی‌ها و منابع در بین تیم‌ها",
        "اتوماسیون و یکپارچگی در سراسر پشته فنی"
      ],
      quote: "پلنو بخش مهندسی ما را بر ابتکارات درست فوق‌العاده متمرکز نگه می‌دارد.",
      color: "bg-orange-500"
    },
    {
      id: "agencies",
      icon: Building,
      title: "آژانس‌ها",
      subtitle: "راه‌حل کامل آژانس",
      description: "کار مشتری با کیفیت بالاتر که سودآورتر و سریع‌تر است ارائه دهید",
      features: [
        "تجسم پروژه‌ها، پیشرفت و کار تیمی",
        "تسریع چرخه‌های همکاری و بازخورد",
        "بهینه‌سازی منابع و بهره‌وری"
      ],
      quote: "تیم اجرایی ما تأخیر پروژه را بیش از ۷۰٪ در طول سال اول استفاده از پلنو کاهش داد.",
      color: "bg-red-500"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            راه‌حل‌هایی برای هر تیم
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            انعطاف فوق‌العاده پلنو می‌تواند هر نوع کاری را مدیریت کند. 
            و ما هرگز از نوآوری دست نمی‌کشیم.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {solutions.map((solution, index) => (
              <div key={solution.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className={`w-16 h-16 ${solution.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <solution.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-4xl font-bold mb-4">{solution.title}</h2>
                  <h3 className="text-2xl font-semibold mb-6 text-primary">{solution.subtitle}</h3>
                  <p className="text-lg text-muted-foreground mb-8">{solution.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button size="lg" className="mb-8">
                    استفاده از این راه‌حل
                  </Button>
                  
                  <blockquote className="border-r-4 border-primary pr-4 italic text-muted-foreground">
                    "{solution.quote}"
                  </blockquote>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <Card className="p-8 bg-gradient-to-br from-primary-soft/10 to-primary-soft/5">
                    <CardContent className="p-0">
                      <div className="aspect-video bg-gradient-to-br from-primary-soft/20 to-primary-soft/5 rounded-lg flex items-center justify-center">
                        <solution.icon className="w-24 h-24 text-primary opacity-50" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


