import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Users, 
  Lock, 
  Headphones, 
  ArrowRight,
  Check,
  Star,
  Zap,
  Globe,
  Database
} from "lucide-react";

const Enterprise = () => {
  const features = [
    {
      icon: Shield,
      title: "امنیت پیشرفته",
      description: "SSO، 2FA، و کنترل دسترسی پیشرفته"
    },
    {
      icon: Users,
      title: "مدیریت کاربران",
      description: "مدیریت متمرکز کاربران و نقش‌ها"
    },
    {
      icon: Lock,
      title: "حریم خصوصی",
      description: "کنترل کامل بر داده‌ها و حریم خصوصی"
    },
    {
      icon: Headphones,
      title: "پشتیبانی اختصاصی",
      description: "پشتیبانی 24/7 با تیم اختصاصی"
    },
    {
      icon: Zap,
      title: "API نامحدود",
      description: "دسترسی کامل به API و یکپارچه‌سازی‌ها"
    },
    {
      icon: Globe,
      title: "استقرار سفارشی",
      description: "نصب و راه‌اندازی در سرورهای خودتان"
    }
  ];

  const plans = [
    {
      name: "Enterprise",
      price: "تماس بگیرید",
      description: "برای سازمان‌های بزرگ",
      features: [
        "کاربران نامحدود",
        "فضای ذخیره‌سازی نامحدود",
        "SSO و LDAP",
        "پشتیبانی 24/7",
        "API نامحدود",
        "استقرار سفارشی"
      ],
      popular: false
    },
    {
      name: "Enterprise+",
      price: "تماس بگیرید", 
      description: "برای سازمان‌های پیشرفته",
      features: [
        "همه ویژگی‌های Enterprise",
        "تیم پشتیبانی اختصاصی",
        "آموزش تخصصی",
        "یکپارچه‌سازی سفارشی",
        "SLA تضمین شده",
        "مدیریت تغییر سفارشی"
      ],
      popular: true
    }
  ];

  const testimonials = [
    {
      name: "احمد محمدی",
      role: "مدیر فناوری اطلاعات",
      company: "شرکت فناوری پارس",
      content: "پلنو به ما کمک کرد تا فرآیندهای کاری را 40% بهبود دهیم.",
      rating: 5
    },
    {
      name: "فاطمه احمدی",
      role: "مدیر پروژه",
      company: "گروه صنعتی آریا",
      content: "امنیت و قابلیت‌های پیشرفته پلنو برای سازمان ما ایده‌آل است.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-primary/10 text-primary">Enterprise</Badge>
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            راه‌حل سازمانی
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            پلنو برای سازمان‌های بزرگ با نیازهای پیچیده
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              تماس با فروش
              <ArrowRight className="w-4 h-4 mr-2" />
            </Button>
            <Button variant="outline" size="lg">
              درخواست دمو
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">ویژگی‌های سازمانی</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-primary-soft/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">پلن‌های سازمانی</h2>
          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-primary shadow-lg scale-105' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white">
                    محبوب‌ترین
                  </Badge>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="text-3xl font-bold text-primary">{plan.price}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? "default" : "outline"}
                    size="lg"
                  >
                    تماس با فروش
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">نظرات مشتریان سازمانی</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} - {testimonial.company}
                    </div>
                  </div>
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
            آماده شروع هستید؟
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            با تیم فروش ما تماس بگیرید تا بهترین راه‌حل را برای سازمانتان پیدا کنیم
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              تماس با فروش
            </Button>
            <Button variant="outline" size="lg">
              درخواست دمو اختصاصی
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Enterprise;
