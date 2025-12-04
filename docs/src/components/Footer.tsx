import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              WorkFlow
            </div>
            <p className="text-muted-foreground">
              اپلیکیشن همه چیز برای کار. مدیریت پروژه، همکاری تیمی و بهبود بهره‌وری.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">محصول</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">ویژگی‌ها</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">قیمت‌گذاری</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">نمونه کارها</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">آپدیت‌ها</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">شرکت</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">درباره ما</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">تیم ما</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">کار با ما</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">تماس</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">پشتیبانی</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">مرکز راهنمایی</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">مستندات</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">وضعیت سرویس</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">API</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © ۲۰۲۴ WorkFlow. تمام حقوق محفوظ است.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              حریم خصوصی
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              شرایط استفاده
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              کوکی‌ها
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;