import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              پلنو
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="/product" className="text-muted-foreground hover:text-foreground transition-colors">
                محصول
              </a>
              <a href="/solutions" className="text-muted-foreground hover:text-foreground transition-colors">
                راه‌حل‌ها
              </a>
              <a href="/templates" className="text-muted-foreground hover:text-foreground transition-colors">
                قالب‌ها
              </a>
              <a href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                قیمت‌گذاری
              </a>
              <a href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                بلاگ
              </a>
              <a href="/docs" className="text-muted-foreground hover:text-foreground transition-colors">
                مستندات
              </a>
              <a href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                داشبورد
              </a>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <Button variant="ghost">ورود</Button>

          <a href="https://app.planooo.com/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">ورود</a>

            <Button variant="hero">شروع رایگان</Button>
            <a href="https://app.planooo.com/singup" className="text-sm text-white font-semibold hover:underline transition-colors">شروع رایگان</a>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t border-border">
            <a href="/product" className="block px-3 py-2 text-muted-foreground hover:text-foreground">
              محصول
            </a>
            <a href="/solutions" className="block px-3 py-2 text-muted-foreground hover:text-foreground">
              راه‌حل‌ها
            </a>
            <a href="/templates" className="block px-3 py-2 text-muted-foreground hover:text-foreground">
              قالب‌ها
            </a>
            <a href="/pricing" className="block px-3 py-2 text-muted-foreground hover:text-foreground">
              قیمت‌گذاری
            </a>
            <a href="/blog" className="block px-3 py-2 text-muted-foreground hover:text-foreground">
              بلاگ
            </a>
            <a href="/docs" className="block px-3 py-2 text-muted-foreground hover:text-foreground">
              مستندات
            </a>
            <a href="/dashboard" className="block px-3 py-2 text-muted-foreground hover:text-foreground">
              داشبورد
            </a>
            <div className="px-3 py-2 space-y-2">
              <div className="flex justify-center mb-2">
                <ThemeToggle />
              </div>
              <Button variant="ghost" className="w-full">ورود</Button>
              <Button variant="hero" className="w-full">شروع رایگان</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;