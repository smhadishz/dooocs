import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Github, 
  Gitlab, 
  Slack, 
  Zap, 
  ArrowRight,
  Check,
  ExternalLink
} from "lucide-react";

const Integrations = () => {
  const integrations = [
    {
      name: "GitHub",
      description: "همگام‌سازی خودکار issues و pull requests",
      icon: Github,
      status: "فعال",
      features: ["همگام‌سازی Issues", "Pull Request Tracking", "Commit Integration"]
    },
    {
      name: "GitLab",
      description: "یکپارچگی کامل با GitLab برای مدیریت پروژه",
      icon: Gitlab,
      status: "فعال",
      features: ["Issue Management", "Merge Request Sync", "CI/CD Integration"]
    },
    {
      name: "Slack",
      description: "اطلاع‌رسانی و همکاری در Slack",
      icon: Slack,
      status: "فعال",
      features: ["Real-time Notifications", "Team Updates", "Status Reports"]
    },
    {
      name: "Zapier",
      description: "اتوماسیون با بیش از 3000 اپلیکیشن",
      icon: Zap,
      status: "فعال",
      features: ["Workflow Automation", "Data Sync", "Custom Triggers"]
    }
  ];

  const categories = [
    {
      title: "Development Tools",
      count: "12+ integrations",
      description: "ابزارهای توسعه و مدیریت کد"
    },
    {
      title: "Communication",
      count: "8+ integrations", 
      description: "ابزارهای ارتباطی و همکاری"
    },
    {
      title: "Productivity",
      count: "15+ integrations",
      description: "ابزارهای بهره‌وری و مدیریت"
    },
    {
      title: "Analytics",
      count: "6+ integrations",
      description: "ابزارهای تحلیل و گزارش‌گیری"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            یکپارچه‌سازی‌ها
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            پلنو را با ابزارهای مورد علاقه‌تان متصل کنید
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://dev.planooo.com">
              <Button size="lg">
                شروع رایگان
                <ArrowRight className="w-4 h-4 mr-2" />
              </Button>
            </a>
            <Button variant="outline" size="lg">
              مشاهده همه یکپارچه‌سازی‌ها
            </Button>
          </div>
        </div>
      </section>

      {/* Popular Integrations */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">محبوب‌ترین یکپارچه‌سازی‌ها</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {integrations.map((integration, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <integration.icon className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {integration.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{integration.name}</CardTitle>
                  <p className="text-muted-foreground text-sm">{integration.description}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {integration.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    فعال‌سازی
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
          <h2 className="text-4xl font-bold text-center mb-12">دسته‌بندی یکپارچه‌سازی‌ها</h2>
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

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            یکپارچه‌سازی مورد نظرتان را پیدا نکردید؟
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            با تیم ما تماس بگیرید تا یکپارچه‌سازی سفارشی برای شما ایجاد کنیم
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              درخواست یکپارچه‌سازی جدید
            </Button>
            <Button variant="outline" size="lg">
              تماس با پشتیبانی
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Integrations;
