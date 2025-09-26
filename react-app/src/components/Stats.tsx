import { Users, TrendingUp, Clock, Award } from "lucide-react";
import { StatsAnimation } from "@/components/animations/AnimatedSVG";
import { CounterAnimation } from "@/components/animations/FloatingElements";

const Stats = () => {
  const stats = [
    {
      icon: Users,
      value: "100,000+",
      label: "کاربر فعال",
      description: "تیم‌هایی که از پلنو استفاده می‌کنند"
    },
    {
      icon: TrendingUp,
      value: "40%",
      label: "افزایش بهره‌وری",
      description: "بهبود عملکرد تیم‌ها"
    },
    {
      icon: Clock,
      value: "2.5 ساعت",
      label: "صرفه‌جویی روزانه",
      description: "زمان ذخیره شده در هر روز"
    },
    {
      icon: Award,
      value: "99.9%",
      label: "رضایت مشتری",
      description: "امتیاز رضایت کاربران"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-soft/20 via-background to-primary-soft/10">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            اعداد و آمار
            <span className="gradient-text"> پلنو</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نتایج واقعی که تیم‌ها با استفاده از پلنو به دست آوردن
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <StatsAnimation />
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-primary-glow rounded-2xl flex items-center justify-center shadow-lg">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                <CounterAnimation end={parseInt(stat.value.replace(/[^\d]/g, ''))} />
                {stat.value.includes('+') && '+'}
                {stat.value.includes('%') && '%'}
              </div>
              <div className="text-lg font-semibold mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
