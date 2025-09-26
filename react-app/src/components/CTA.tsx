import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { CTAAnimation } from "@/components/animations/AnimatedSVG";
import { RippleEffect } from "@/components/animations/FloatingElements";
import { WaveAnimation } from "@/components/animations/ParticleSystem";

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-primary via-primary-glow to-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
      <WaveAnimation />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <CTAAnimation />
        <div className="space-y-8">
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
            آماده برای شروع یک تجربه جدید؟
          </h2>
          
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            به بیش از ۱۰۰,۰۰۰ تیم بپیوندید که با پلنو بهره‌وریشون رو افزایش دادن
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <RippleEffect>
              <a 
                href="https://dev.planooo.com"
                className="btn-primary inline-flex items-center justify-center text-lg px-10 py-6 rounded-xl font-semibold bg-white text-primary hover:bg-white/90"
              >
                شروع رایگان
              </a>
            </RippleEffect>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6 bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              تماس با فروش
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-90">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>۳۰ روز رایگان</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>بدون نیاز به کارت اعتباری</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>لغو در هر زمان</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;