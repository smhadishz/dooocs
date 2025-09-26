import { useState } from "react";
import { 
  Github, 
  MessageSquare, 
  Globe, 
  Monitor, 
  Palette, 
  Zap,
  Mail,
  Calendar,
  FileText,
  Database,
  ExternalLink
} from "lucide-react";
import { IntegrationAnimation } from "@/components/animations/AnimatedSVG";

const Integrations = () => {
  const [activeCategory, setActiveCategory] = useState("همه");

  const integrations = [
    {
      icon: Github,
      name: "GitHub",
      description: "اتصال مستقیم با مخازن کد و ردیابی issues",
      category: "توسعه",
      url: "https://github.com"
    },
    {
      icon: MessageSquare,
      name: "Slack",
      description: "همگام‌سازی با کانال‌های تیم و اعلان‌ها",
      category: "ارتباطات",
      url: "https://slack.com"
    },
    {
      icon: Globe,
      name: "Google Workspace",
      description: "یکپارچه‌سازی با Gmail، Drive و Calendar",
      category: "محصولات گوگل",
      url: "https://workspace.google.com"
    },
    {
      icon: Monitor,
      name: "Microsoft 365",
      description: "اتصال با Office، Teams و SharePoint",
      category: "محصولات مایکروسافت",
      url: "https://microsoft.com/365"
    },
    {
      icon: Palette,
      name: "Figma",
      description: "همگام‌سازی پروژه‌های طراحی و کامنت‌ها",
      category: "طراحی",
      url: "https://figma.com"
    },
    {
      icon: Zap,
      name: "Zapier",
      description: "اتوماسیون با ۳۰۰۰+ اپلیکیشن مختلف",
      category: "اتوماسیون",
      url: "https://zapier.com"
    },
    {
      icon: Mail,
      name: "ایمیل",
      description: "ارسال اعلان‌ها و گزارش‌های خودکار",
      category: "ارتباطات",
      url: "#"
    },
    {
      icon: Calendar,
      name: "تقویم",
      description: "همگام‌سازی رویدادها و مهلت‌های پروژه",
      category: "زمان‌بندی",
      url: "#"
    },
    {
      icon: FileText,
      name: "اسناد",
      description: "مدیریت فایل‌ها و مستندات پروژه",
      category: "مدیریت محتوا",
      url: "#"
    },
    {
      icon: Database,
      name: "API",
      description: "اتصال با سیستم‌های سفارشی شما",
      category: "توسعه",
      url: "#"
    }
  ];

  const categories = ["همه", "توسعه", "ارتباطات", "طراحی", "اتوماسیون", "محصولات گوگل", "محصولات مایکروسافت"];

  const filteredIntegrations = activeCategory === "همه" 
    ? integrations 
    : integrations.filter(integration => integration.category === activeCategory);

  return (
    <section className="py-24 bg-gradient-to-br from-background via-primary-soft/5 to-background">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            یکپارچه‌سازی با
            <span className="gradient-text"> ابزارهای محبوب</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            پلنو با ابزارهایی که هر روز استفاده می‌کنید یکپارچه می‌شه
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-background/50 text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative">
          <IntegrationAnimation />
          {filteredIntegrations.map((integration, index) => (
            <a
              key={index}
              href={integration.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105 cursor-pointer block"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-2xl flex items-center justify-center group-hover:from-primary/20 group-hover:to-primary-glow/20 transition-all duration-300">
                  <integration.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 flex items-center justify-center gap-2">
                  {integration.name}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {integration.description}
                </p>
                <span className="inline-block px-3 py-1 text-xs bg-primary-soft text-primary rounded-full">
                  {integration.category}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary/10 to-primary-glow/10 border border-primary/20">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-foreground font-semibold">
              +۵۰ یکپارچه‌سازی دیگر در راه است
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
