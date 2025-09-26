import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Star } from "lucide-react";
import heroMockup from "@/assets/hero-mockup.jpg";
import { ProjectAnimation } from "@/components/animations/AnimatedSVG";
import { FloatingElements } from "@/components/animations/FloatingElements";
import { ParticleSystem, GlowEffect } from "@/components/animations/ParticleSystem";

const Hero = () => {
  return (
    <section className="relative overflow-hidden section-padding bg-background">
      <FloatingElements />
      <ParticleSystem particleCount={30} />
      {/* Beautiful gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-br from-primary-soft/40 via-transparent to-primary-soft/20" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-primary/30 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-primary-glow/30 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/10 via-transparent to-primary-glow/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column: headline + CTAs + trust */}
          <div className="text-center lg:text-right space-y-10 animate-fade-in">
            <div className="space-y-6">
              {/* Enhanced rating pill */}
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass shadow-soft animate-scale-in">
                <Star className="w-5 h-5 fill-current text-primary" />
                <span className="font-semibold text-primary">4.6 امتیاز</span>
                <span className="text-muted-foreground">|</span>
                <span className="text-muted-foreground">25,000+ نظر</span>
              </div>

              <h1 className="font-bold leading-tight text-balance animate-slide-up">
                پلتفرم
                <span className="gradient-text block"> مدیریت پروژه </span>
                پلنو
              </h1>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed text-balance animate-fade-in">
                با پلنو، پروژه‌هاتون رو با Kanban Board، تقویم هوشمند و ابزارهای همکاری تیمی مدیریت کنید. ساده، قدرتمند و همه‌کاره. بیش از ۱۰۰,۰۰۰ تیم بهمون اعتماد کردن.
              </p>
            </div>

            {/* Enhanced CTAs */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-end animate-slide-up">
              <GlowEffect>
                <a href="https://dev.planooo.com" className="btn-primary inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold">
                  شروع رایگان
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </a>
              </GlowEffect>
              <Button variant="outline" size="lg" className="btn-secondary text-lg px-10 py-4 rounded-xl font-semibold">
                <Play className="w-5 h-5 fill-current mr-2" />
                تماشای دمو
              </Button>
            </div>

            {/* Enhanced trust bullets */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-6 text-sm animate-fade-in">
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-green-50 dark:bg-green-950/20">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-700 dark:text-green-300 font-medium">رایگان برای همیشه، بدون کارت</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/20">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-blue-700 dark:text-blue-300 font-medium">راه‌اندازی در چند ثانیه</span>
              </div>
            </div>
          </div>

          {/* Enhanced Right column: Planooo Dashboard */}
          <div className="relative animate-scale-in">
            <ProjectAnimation />
            <div className="relative glass rounded-3xl p-6 shadow-beautiful overflow-hidden">
              <img 
                src={heroMockup} 
                alt="Planooo Project Management Dashboard" 
                className="w-full h-auto rounded-2xl shadow-soft hover:shadow-lg transition-all duration-500 hover:scale-105" 
              />
              <div className="absolute -top-6 -right-6 gradient-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-bold shadow-lg animate-pulse">
                جدید!
              </div>
            </div>
            <div className="absolute -bottom-8 -left-8 card-enhanced rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse shadow-glow"></div>
                <div>
                  <div className="text-sm font-bold text-foreground">+۱۲۰ کاربر آنلاین</div>
                  <div className="text-xs text-muted-foreground">در حال حاضر</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 card-enhanced rounded-2xl p-4 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-xs font-bold text-foreground">پلنو</div>
                  <div className="text-xs text-muted-foreground">مدیریت پروژه</div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 card-enhanced rounded-2xl p-4 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-xs font-bold text-foreground">Kanban</div>
                  <div className="text-xs text-muted-foreground">وظایف</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced logos strip */}
        <div className="mt-20 animate-fade-in">
          <div className="text-center text-sm text-muted-foreground mb-8 font-medium">مورد اعتماد شرکت‌های پیشرو</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div 
                key={i} 
                className="h-12 bg-gradient-to-r from-muted to-muted/50 rounded-lg flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300"
              >
                <div className="w-8 h-8 bg-primary/20 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;