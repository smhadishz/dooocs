import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Logo size={28} />
              <span className="sr-only">Planooo</span>
            </div>
            <p className="text-muted-foreground max-w-md">
              پلتفرم مدیریت پروژه پلنو به بیش از ۱۰۰,۰۰۰ تیم کمک کرده تا پروژه‌هاشون رو بهتر مدیریت کنن و بهره‌وریشون رو افزایش بدن.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">محصول</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="/product" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">ویژگی‌ها</a></li>
              <li><a href="/pricing" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">قیمت‌گذاری</a></li>
              <li><a href="/integrations" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">یکپارچه‌سازی</a></li>
              <li><a href="/templates" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">قالب‌ها</a></li>
              <li><a href="/api" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">API</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">راه‌حل‌ها</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="/teams" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">تیم‌ها</a></li>
              <li><a href="/startups" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">استارتاپ‌ها</a></li>
              <li><a href="/enterprise" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">سازمانی</a></li>
              <li><a href="/agencies" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">آژانس‌ها</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">پشتیبانی</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="/docs" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">مستندات</a></li>
              <li><a href="/help" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">مرکز راهنمایی</a></li>
              <li><a href="/blog" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">بلاگ</a></li>
              <li><a href="/status" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">وضعیت سرویس</a></li>
              <li><a href="/contact" className="hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-2 py-1 rounded">تماس با ما</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">© ۲۰۲۴ Planooo. تمام حقوق محفوظ است.</p>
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

        <div className="mt-6 flex justify-center">
          <a
            referrerPolicy="origin"
            target="_blank"
            rel="noopener noreferrer"
            href="https://trustseal.enamad.ir/?id=605537&Code=uQwCbvbbnxK8oDmgpW7uItwcvE2PThJ4"
          >
            <img
              referrerPolicy="origin"
              src="https://trustseal.enamad.ir/logo.aspx?id=605537&Code=uQwCbvbbnxK8oDmgpW7uItwcvE2PThJ4"
              alt=""
              style={{ cursor: "pointer" }}
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;