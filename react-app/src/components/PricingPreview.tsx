import { Button } from "@/components/ui/button";
import { Check, Star, Zap } from "lucide-react";
import { PricingAnimation } from "@/components/animations/AnimatedSVG";

const PricingPreview = () => {
  const plans = [
    {
      name: "رایگان",
      price: "0",
      period: "همیشه رایگان",
      description: "برای تیم‌های کوچک و پروژه‌های شخصی",
      features: [
        "تا ۵ پروژه",
        "تا ۳ عضو تیم",
        "۱ گیگابایت فضای ذخیره",
        "پشتیبانی ایمیل",
        "قالب‌های پایه"
      ],
      popular: false,
      cta: "شروع رایگان",
      ctaVariant: "outline" as const
    },
    {
      name: "حرفه‌ای",
      price: "29",
      period: "در ماه",
      description: "برای تیم‌های در حال رشد",
      features: [
        "پروژه‌های نامحدود",
        "تا ۱۵ عضو تیم",
        "۱۰۰ گیگابایت فضای ذخیره",
        "پشتیبانی اولویت‌دار",
        "قالب‌های پیشرفته",
        "گزارش‌گیری تفصیلی",
        "یکپارچه‌سازی API"
      ],
      popular: true,
      cta: "شروع آزمایشی",
      ctaVariant: "default" as const
    },
    {
      name: "سازمانی",
      price: "99",
      period: "در ماه",
      description: "برای شرکت‌های بزرگ",
      features: [
        "همه امکانات حرفه‌ای",
        "اعضای نامحدود",
        "۱ ترابایت فضای ذخیره",
        "پشتیبانی اختصاصی",
        "امنیت پیشرفته",
        "مدیریت کاربران",
        "گزارش‌های سفارشی",
        "آموزش تیم"
      ],
      popular: false,
      cta: "تماس با فروش",
      ctaVariant: "outline" as const
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-primary-soft/20 via-background to-primary-soft/10">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            قیمت‌گذاری
            <span className="gradient-text"> شفاف</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            پلن مناسب برای هر اندازه تیم. بدون هزینه‌های پنهان و با امکان لغو توی هر زمان
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <PricingAnimation />
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 rounded-2xl border transition-all duration-300 hover:shadow-card-hover hover:scale-105 ${
                plan.popular 
                  ? 'bg-gradient-to-br from-primary/10 to-primary-glow/10 border-primary shadow-beautiful' 
                  : 'bg-card/80 backdrop-blur-sm border-border/50 shadow-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-primary-glow text-white text-sm font-semibold shadow-lg">
                    <Star className="w-4 h-4 fill-current" />
                    محبوب
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary">${plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.ctaVariant}
                size="lg"
                className={`w-full ${
                  plan.popular 
                    ? 'btn-primary' 
                    : 'btn-secondary'
                }`}
              >
                {plan.cta}
                {plan.popular && <Zap className="w-4 h-4 mr-2" />}
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            همه پلن‌ها شامل ۳۰ روز ضمانت بازگشت وجه هستن
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span>بدون نیاز به کارت اعتباری</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span>لغو در هر زمان</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span>پشتیبانی ۲۴/۷</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPreview;
