import { ArrowRight, Users, Calendar, BarChart3, CheckCircle } from "lucide-react";
import { ProjectAnimation } from "@/components/animations/AnimatedSVG";

const HowItWorks = () => {
  const steps = [
    {
      icon: Users,
      title: "تیمتون رو بسازید",
      description: "اعضای تیمتون رو اضافه کنید و نقش‌های مختلف رو تعریف کنید",
      details: [
        "دعوت اعضای تیم",
        "تعریف نقش‌ها و دسترسی‌ها",
        "تنظیم فضای کاری"
      ]
    },
    {
      icon: Calendar,
      title: "پروژه‌هاتون رو برنامه‌ریزی کنید",
      description: "وظایف و پروژه‌هاتون رو ایجاد کنید و زمان‌بندی کنید",
      details: [
        "ایجاد پروژه‌های جدید",
        "تعریف وظایف و مهلت‌ها",
        "تخصیص مسئولیت‌ها"
      ]
    },
    {
      icon: BarChart3,
      title: "پیشرفتتون رو ردیابی کنید",
      description: "با ابزارهای تحلیلی پیشرفت تیمتون رو نظارت کنید",
      details: [
        "نمودارهای پیشرفت",
        "گزارش‌های عملکرد",
        "تحلیل بهره‌وری"
      ]
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-background via-primary-soft/5 to-background">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            پلنو چگونه
            <span className="gradient-text"> کار می‌کند؟</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            در سه مرحله ساده، تیمتون رو به پلنو منتقل کنید و بهره‌وریتون رو افزایش بدید
          </p>
        </div>

        <div className="relative">
          <ProjectAnimation />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-8">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-primary-glow rounded-2xl flex items-center justify-center shadow-lg mb-6">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  
                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center text-primary font-bold text-sm">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {step.description}
                </p>

                <ul className="space-y-3 text-left">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-muted-foreground">{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8">
                    <ArrowRight className="w-6 h-6 text-primary rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary/10 to-primary-glow/10 border border-primary/20">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-foreground font-semibold">
              راه‌اندازی در کمتر از ۵ دقیقه
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
