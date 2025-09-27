"use client";

import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Check, X } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "رایگان",
      price: "0",
      description: "برای تیم‌های کوچک",
      features: [
        { name: "100 وظیفه", included: true },
        { name: "فضای ذخیره‌سازی 100 مگابایت", included: true },
        { name: "نمای تقویم", included: true },
        { name: "نمای لیست", included: true },
        { name: "یکپارچگی اساسی", included: true },
        { name: "گانت چارت", included: false },
        { name: "ردیابی زمان", included: false },
        { name: "داشبورد سفارشی", included: false },
        { name: "پشتیبانی اولویت‌دار", included: false }
      ],
      popular: false,
      cta: "شروع رایگان"
    },
    {
      name: "پایه",
      price: "49,000",
      description: "برای تیم‌های متوسط",
      features: [
        { name: "وظایف نامحدود", included: true },
        { name: "فضای ذخیره‌سازی 1 گیگابایت", included: true },
        { name: "همه نماها", included: true },
        { name: "گانت چارت", included: true },
        { name: "ردیابی زمان", included: true },
        { name: "یکپارچگی پیشرفته", included: true },
        { name: "داشبورد سفارشی", included: false },
        { name: "فیلدهای سفارشی", included: false },
        { name: "پشتیبانی اولویت‌دار", included: false }
      ],
      popular: true,
      cta: "شروع آزمایش"
    },
    {
      name: "حرفه‌ای",
      price: "99,000",
      description: "برای تیم‌های بزرگ",
      features: [
        { name: "همه ویژگی‌های پایه", included: true },
        { name: "فضای ذخیره‌سازی 10 گیگابایت", included: true },
        { name: "داشبورد سفارشی", included: true },
        { name: "فیلدهای سفارشی", included: true },
        { name: "اتوماسیون", included: true },
        { name: "گزارش‌گیری پیشرفته", included: true },
        { name: "پشتیبانی اولویت‌دار", included: true },
        { name: "تیم‌های نامحدود", included: true },
        { name: "مدیریت مجوزها", included: true }
      ],
      popular: false,
      cta: "شروع آزمایش"
    },
    {
      name: "سازمانی",
      price: "تماس بگیرید",
      description: "برای سازمان‌های بزرگ",
      features: [
        { name: "همه ویژگی‌های حرفه‌ای", included: true },
        { name: "فضای ذخیره‌سازی نامحدود", included: true },
        { name: "SSO", included: true },
        { name: "پشتیبانی اختصاصی", included: true },
        { name: "SLA تضمین شده", included: true },
        { name: "آموزش تیم", included: true },
        { name: "مشاوره پیاده‌سازی", included: true },
        { name: "سفارشی‌سازی کامل", included: true },
        { name: "امنیت پیشرفته", included: true }
      ],
      popular: false,
      cta: "تماس با فروش"
    }
  ];

  const faq = [
    {
      question: "آیا می‌توانم پلن خود را تغییر دهم؟",
      answer: "بله، می‌توانید در هر زمان پلن خود را ارتقا یا کاهش دهید. تغییرات فوراً اعمال می‌شود."
    },
    {
      question: "آیا آزمایش رایگان نیاز به کارت اعتباری دارد؟",
      answer: "خیر، برای شروع آزمایش رایگان هیچ کارت اعتباری نیاز نیست."
    },
    {
      question: "چه پشتیبانی ارائه می‌دهید؟",
      answer: "پشتیبانی ایمیل و چت برای همه کاربران، پشتیبانی تلفنی برای مشترکان حرفه‌ای و سازمانی."
    },
    {
      question: "آیا تخفیف سالانه دارید؟",
      answer: "بله، با پرداخت سالانه ۲ ماه رایگان دریافت می‌کنید."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            قیمت‌گذاری شفاف
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            بهترین ارزش برای هر اندازه تیم
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-muted-foreground">ماهانه</span>
            <div className="relative">
              <input type="checkbox" className="sr-only" />
              <div className="w-12 h-6 bg-muted rounded-full cursor-pointer"></div>
            </div>
            <span>سالانه</span>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              ۲ ماه رایگان
            </Badge>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-primary shadow-lg scale-105' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white">
                    محبوب‌ترین
                  </Badge>
                )}
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground mb-4">{plan.description}</p>
                    <div className="mb-4">
                      {plan.price === "تماس بگیرید" ? (
                        <div className="text-2xl font-bold">{plan.price}</div>
                      ) : (
                        <div>
                          <span className="text-4xl font-bold">{plan.price}</span>
                          {plan.price !== "0" && <span className="text-muted-foreground"> تومان/ماه</span>}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <X className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        )}
                        <span className={feature.included ? '' : 'text-muted-foreground line-through'}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary-soft/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            سوالات متداول
          </h2>
          <div className="space-y-6">
            {faq.map((item, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-3">{item.question}</h3>
                  <p className="text-muted-foreground">{item.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


