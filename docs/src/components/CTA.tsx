import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-primary to-primary-glow text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
            آماده برای شروع یک تجربه جدید؟
          </h2>
          
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            به بیش از ۱۰۰,۰۰۰ تیم بپیوندید که با WorkFlow بهره‌وری خود را افزایش داده‌اند
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="glass" size="lg" className="text-lg px-8 py-6">
              شروع رایگان
              <ArrowLeft className="w-5 h-5" />
            </Button>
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