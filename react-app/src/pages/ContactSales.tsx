import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  Clock,
  Users,
  Building,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const ContactSales = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "تماس تلفنی",
      description: "با تیم فروش ما تماس بگیرید",
      contact: "+98 21 1234 5678",
      available: "شنبه تا پنج‌شنبه، 9 تا 18"
    },
    {
      icon: Mail,
      title: "ایمیل",
      description: "سوالات خود را برای ما بفرستید",
      contact: "sales@planooo.com",
      available: "پاسخ در کمتر از 24 ساعت"
    },
    {
      icon: MessageSquare,
      title: "چت آنلاین",
      description: "با ما در زمان واقعی گفتگو کنید",
      contact: "شروع گفتگو",
      available: "شنبه تا پنج‌شنبه، 9 تا 18"
    }
  ];

  const benefits = [
    "مشاوره رایگان و تخصصی",
    "ارائه راه‌حل مناسب برای نیازهای شما",
    "پشتیبانی کامل در فرآیند پیاده‌سازی",
    "آموزش تیم شما برای استفاده بهتر"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            تماس با فروش
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            با تیم فروش ما تماس بگیرید تا بهترین راه‌حل را برای کسب‌وکارتان پیدا کنیم
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">روش‌های تماس</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <method.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{method.title}</h3>
                  <p className="text-muted-foreground mb-4">{method.description}</p>
                  <div className="text-primary font-medium mb-2">{method.contact}</div>
                  <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
                    <Clock className="w-4 h-4" />
                    {method.available}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-primary-soft/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">درخواست مشاوره</CardTitle>
                <p className="text-muted-foreground">
                  فرم زیر را پر کنید تا تیم فروش ما با شما تماس بگیرد
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">نام</Label>
                    <Input id="firstName" placeholder="نام شما" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">نام خانوادگی</Label>
                    <Input id="lastName" placeholder="نام خانوادگی شما" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">ایمیل</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
                
                <div>
                  <Label htmlFor="phone">شماره تماس</Label>
                  <Input id="phone" placeholder="09123456789" />
                </div>
                
                <div>
                  <Label htmlFor="company">نام شرکت</Label>
                  <Input id="company" placeholder="نام شرکت شما" />
                </div>
                
                <div>
                  <Label htmlFor="employees">تعداد کارمندان</Label>
                  <select className="w-full p-2 border border-border rounded-md bg-background">
                    <option value="">انتخاب کنید</option>
                    <option value="1-10">1-10 نفر</option>
                    <option value="11-50">11-50 نفر</option>
                    <option value="51-200">51-200 نفر</option>
                    <option value="200+">بیش از 200 نفر</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="message">پیام</Label>
                  <Textarea 
                    id="message" 
                    placeholder="نیازهای خاص خود را شرح دهید..."
                    rows={4}
                  />
                </div>
                
                <Button className="w-full" size="lg">
                  ارسال درخواست
                  <ArrowRight className="w-4 h-4 mr-2" />
                </Button>
              </CardContent>
            </Card>

            {/* Benefits */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">چرا با ما تماس بگیرید؟</h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-6 h-6 text-primary" />
                    <h4 className="text-lg font-semibold">تیم فروش ما</h4>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    تیم فروش متخصص ما آماده کمک به شما برای انتخاب بهترین راه‌حل است.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building className="w-4 h-4" />
                    <span>دفتر مرکزی: تهران، ایران</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-6 h-6 text-primary" />
                    <h4 className="text-lg font-semibold">ساعات کاری</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>شنبه تا چهارشنبه:</span>
                      <span>9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>پنج‌شنبه:</span>
                      <span>9:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>جمعه:</span>
                      <span>تعطیل</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactSales;
