import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Star } from "lucide-react";
import heroMockup from "@/assets/hero-mockup.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary-soft/20 to-primary-soft/10 pt-24 pb-16">
      <div className="absolute inset-0 opacity-40">
        <div className="w-full h-full bg-gradient-to-br from-primary/5 to-transparent"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-right space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-soft rounded-full text-sm font-medium text-primary">
                <Star className="w-4 h-4 fill-current" />
                بهترین اپلیکیشن سال ۲۰۲۴
              </div>
              
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                اپلیکیشن{" "}
                <span className="bg-gradient-to-l from-primary to-primary-glow bg-clip-text text-transparent">
                  همه‌کاره
                </span>
                {" "}برای کار
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                یک اپلیکیشن برای هم‌ترازی، همکاری و کار. طراحی شده تا بهره‌وری را افزایش دهد و هفته‌ای یک روز برای تیم‌ها صرفه‌جویی کند.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6">
                شروع رایگان
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <Button variant="glass" size="lg" className="text-lg px-8 py-6">
                <Play className="w-5 h-5 fill-current" />
                تماشای دمو
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-end gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                بدون نیاز به کارت اعتباری
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                راه‌اندازی در ۳۰ ثانیه
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative bg-gradient-to-br from-foreground/20 to-foreground/5 backdrop-blur-sm rounded-3xl p-6 border border-foreground/20 shadow-2xl">
              <img 
                src={heroMockup} 
                alt="WorkFlow App Interface"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
              
              <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                جدید!
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-xl border border-border">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">+۱۲۰ کاربر آنلاین</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;