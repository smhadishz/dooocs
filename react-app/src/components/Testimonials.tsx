import { Star, Quote } from "lucide-react";
import { TestimonialAnimation } from "@/components/animations/AnimatedSVG";

const Testimonials = () => {
  const testimonials = [
    {
      name: "احمد محمدی",
      role: "مدیر پروژه، شرکت فناوری",
      content: "پلنو زندگی کاری ما را متحول کرده. حالا می‌تونیم پروژه‌هامون رو خیلی بهتر مدیریت کنیم و تیم‌مون خیلی منسجم‌تر کار می‌کنه.",
      rating: 5,
      avatar: "👨‍💼"
    },
    {
      name: "فاطمه احمدی",
      role: "طراح UX، استودیو خلاق",
      content: "ابزارهای همکاری پلنو فوق‌العاده‌ست. می‌تونیم روی پروژه‌ها به صورت real-time کار کنیم و همه چیز خیلی روان پیش می‌ره.",
      rating: 5,
      avatar: "👩‍🎨"
    },
    {
      name: "علی رضایی",
      role: "توسعه‌دهنده، استارتاپ",
      content: "از وقتی پلنو رو استفاده می‌کنیم، بهره‌وری تیم‌مون ۳۰٪ افزایش پیدا کرده. واقعاً ابزار قدرتمندی هست.",
      rating: 5,
      avatar: "👨‍💻"
    },
    {
      name: "مریم کریمی",
      role: "مدیر بازاریابی، آژانس دیجیتال",
      content: "رابط کاربری پلنو خیلی ساده و کاربردی هست. حتی اعضای جدید تیم هم خیلی سریع یاد گرفتن و استفاده می‌کنن.",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "حسن نوری",
      role: "مدیرعامل، شرکت نرم‌افزاری",
      content: "پلنو به ما کمک کرده تا پروژه‌هامون رو بهتر برنامه‌ریزی کنیم و همیشه در موعد مقرر تحویل بدیم. واقعاً عالی هست.",
      rating: 5,
      avatar: "👨‍💼"
    },
    {
      name: "زهرا صادقی",
      role: "مدیر تیم، شرکت مشاوره",
      content: "امکانات گزارش‌گیری پلنو خیلی مفیده. می‌تونیم عملکرد تیم‌مون رو به راحتی بررسی کنیم و بهبود بدیم.",
      rating: 5,
      avatar: "👩‍💼"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-background via-primary-soft/5 to-background">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            نظرات
            <span className="gradient-text"> مشتریان</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ببینید مشتریان ما چی می‌گن درباره تجربه استفاده از پلنو
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          <TestimonialAnimation />
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="relative p-8 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-6 right-6" />
              
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-soft text-primary font-semibold">
            <Star className="w-5 h-5 fill-current" />
            <span>امتیاز کلی: 4.9 از 5</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
