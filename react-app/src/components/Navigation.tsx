import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, ArrowRight, Zap, Users, Building, BookOpen, FileText, HelpCircle, CreditCard, Shield, Target, Palette, Megaphone, Settings, Rocket, Heart, Plane, Store, Factory, Monitor, Download, Lock, MessageCircle, Layers } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="/" aria-label="خانه" className="flex items-center gap-2">
              <Logo size={28} />
              <span className="sr-only">Planooo</span>
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {/* Product Dropdown */}
              <div className="relative group">
                <button 
                  className="flex items-center text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200 py-2 px-3 rounded-md"
                  onMouseEnter={() => setActiveDropdown('product')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  محصول
                  <ChevronDown className="w-4 h-4 mr-1" />
                </button>
                {activeDropdown === 'product' && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-[800px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl p-8 z-50"
                    onMouseEnter={() => setActiveDropdown('product')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div className="grid grid-cols-3 gap-8">
                      {/* Products Column */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">محصولات</h3>
                        <a href="/product" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-blue-600 rounded-sm"></div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">مدیریت پروژه</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">نرم‌افزار مدیریت کار ساده، انعطاف‌پذیر و قدرتمند برای همه تیم‌ها</div>
                            </div>
                          </div>
                        </a>
                        <a href="/wiki" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-purple-600 rounded-sm transform rotate-45"></div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">ویکی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">دانش متمرکز برای پروژه‌ها، فضای تیمی و کل شرکت</div>
                            </div>
                          </div>
                        </a>
                        <a href="/ai" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-green-600 rounded-sm relative">
                                <div className="w-2 h-2 bg-white rounded-sm absolute top-0.5 left-0.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">هوش مصنوعی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">قابلیت‌های پیشرفته هوش مصنوعی، ساخته شده در فضای کاری شما</div>
                            </div>
                          </div>
                        </a>
                      </div>

                      {/* Features Column */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">ویژگی‌ها</h3>
                        <a href="/intake" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-orange-600 rounded-sm relative">
                                <div className="w-2 h-2 bg-white rounded-sm absolute top-0.5 left-0.5"></div>
                                <div className="w-1 h-1 bg-orange-600 rounded-full absolute bottom-0.5 right-0.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">دریافت</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">صف تایید پیش از کار برای همه آیتم‌های کاری جمع‌آوری شده خارج از پلنو</div>
                            </div>
                          </div>
                        </a>
                        <a href="/time-tracking" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-blue-600 rounded-full relative">
                                <div className="w-2 h-2 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                                <div className="w-0.5 h-1 bg-blue-600 absolute bottom-0.5 left-1/2 transform -translate-x-1/2"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">ردیابی زمان</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">آسان‌ترین ردیاب زمان ۳ در ۱ روی کره زمین شامل گزارش‌های مشتری‌محور</div>
                            </div>
                          </div>
                        </a>
                        <a href="/dashboards" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-green-600 relative">
                                <div className="w-1 h-2 bg-white absolute bottom-0.5 left-0.5"></div>
                                <div className="w-1 h-1.5 bg-white absolute bottom-0.5 left-1.5"></div>
                                <div className="w-1 h-1 bg-white absolute bottom-0.5 left-2.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">داشبوردها</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">تجسم‌های قدرتمند و خودکار با ویجت‌های نامحدود</div>
                            </div>
                          </div>
                        </a>
                        <a href="/workflows" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-purple-600 relative">
                                <div className="w-1 h-1 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                                <div className="w-1 h-1 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                                <div className="w-1 h-1 bg-white rounded-full absolute bottom-0.5 left-1.5"></div>
                                <div className="w-0.5 h-0.5 bg-purple-600 absolute top-1 left-1"></div>
                                <div className="w-0.5 h-0.5 bg-purple-600 absolute top-1 right-1"></div>
                                <div className="w-0.5 h-0.5 bg-purple-600 absolute bottom-1 left-1.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">گردش کار و تاییدها</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">انتقال‌های ساده وضعیت با قوانین برای چه کسی و چه زمانی</div>
                            </div>
                          </div>
                        </a>
                        <a href="/teamspaces" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-pink-600 relative">
                                <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                                <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">فضاهای تیمی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">فضاهای قابل تنظیم برای همه تیم‌ها که بدون حواس‌پرتی می‌مانند</div>
                            </div>
                          </div>
                        </a>
                      </div>

                      {/* By deployment Column */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">بر اساس استقرار</h3>
                        <a href="/cloud" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-blue-600 relative">
                                <div className="w-3 h-2 bg-white rounded-sm absolute top-0.5 left-0.5"></div>
                                <div className="w-1 h-1 bg-blue-600 rounded-full absolute bottom-0.5 left-1.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">ابر</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">نرم‌افزار مدیریت پروژه عملکردی و مقیاس‌پذیر روی ابر</div>
                            </div>
                          </div>
                        </a>
                        <a href="/self-hosted" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-gray-600 relative">
                                <div className="w-1 h-1.5 bg-white absolute top-0.5 left-0.5"></div>
                                <div className="w-1 h-1.5 bg-white absolute top-0.5 right-0.5"></div>
                                <div className="w-0.5 h-0.5 bg-gray-600 absolute bottom-0.5 left-1.5"></div>
                                <div className="w-0.5 h-0.5 bg-gray-600 absolute bottom-0.5 right-1.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">میزبانی خودی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">پلنو روی زیرساخت شما با ۱۰۰٪ برابری با ابر ما</div>
                            </div>
                          </div>
                        </a>
                        <a href="/airgapped" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-red-600 relative">
                                <div className="w-2 h-2 bg-white rounded-sm absolute top-0.5 left-0.5"></div>
                                <div className="w-0.5 h-0.5 bg-red-600 absolute bottom-0.5 right-0.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">جداسازی هوا</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">پلنو برای صنایع تحت نظارت</div>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Solutions Dropdown */}
              <div className="relative group">
                <button 
                  className="flex items-center text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200 py-2 px-3 rounded-md"
                  onMouseEnter={() => setActiveDropdown('solutions')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  راه‌حل‌ها
                  <ChevronDown className="w-4 h-4 mr-1" />
                </button>
                {activeDropdown === 'solutions' && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-[800px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl p-8 z-50"
                    onMouseEnter={() => setActiveDropdown('solutions')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div className="grid grid-cols-3 gap-8">
                      {/* Use cases Column */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">موارد استفاده</h3>
                        <a href="/product" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-blue-600 rounded-sm"></div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">محصول</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">محصولات بهتر بسازید بدون هرج و مرج</div>
                            </div>
                          </div>
                        </a>
                        <a href="/operations" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Settings className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">عملیات</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">کار بین تیمی را در حرکت نگه دارید، واضح</div>
                            </div>
                          </div>
                        </a>
                        <a href="/marketing" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Megaphone className="w-4 h-4 text-orange-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">بازاریابی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">کمپین‌ها را برنامه‌ریزی کنید، سریع‌تر راه‌اندازی کنید، هم‌تراز بمانید</div>
                            </div>
                          </div>
                        </a>
                        <a href="/agile" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Target className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">چابک</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">اسپرینت‌ها را اجرا کنید، بدون دویدن برای به‌روزرسانی‌ها</div>
                            </div>
                          </div>
                        </a>
                        <a href="/design" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Palette className="w-4 h-4 text-pink-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">طراحی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">بازخورد، دارایی‌ها و ایده‌ها را همگام کنید</div>
                            </div>
                          </div>
                        </a>
                      </div>

                      {/* By size Column */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">بر اساس اندازه</h3>
                        <a href="/startups" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Rocket className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">استارتاپ‌ها</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">فقط ساختار کافی برای بنیان‌گذاران و اولین استخدام‌ها</div>
                            </div>
                          </div>
                        </a>
                        <a href="/growing-teams" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Users className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">تیم‌های در حال رشد</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">پیچیدگی را مدیریت کنید همانطور که تیم شما رشد می‌کند</div>
                            </div>
                          </div>
                        </a>
                        <a href="/enterprise" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Building className="w-4 h-4 text-purple-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">سازمانی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">حکمرانی، کنترل و انعطاف‌پذیری استقرار</div>
                            </div>
                          </div>
                        </a>
                      </div>

                      {/* By industries Column */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">بر اساس صنایع</h3>
                        <a href="/aerospace" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Plane className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">هوانوردی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">برای برنامه‌های حیاتی هوانوردی</div>
                            </div>
                          </div>
                        </a>
                        <a href="/healthcare" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Heart className="w-4 h-4 text-red-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">بهداشت و درمان</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">برای عملیات بهداشت و درمان تحت نظارت HIPAA</div>
                            </div>
                          </div>
                        </a>
                        <a href="/government" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Building className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">دولت</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">برای تیم‌های بخش عمومی تحت نظارت</div>
                            </div>
                          </div>
                        </a>
                        <a href="/retail" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Store className="w-4 h-4 text-orange-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">خرده‌فروشی</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">برای عملیات خرده‌فروشی سنگین اجرا</div>
                            </div>
                          </div>
                        </a>
                        <a href="/manufacturing" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Factory className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">تولید</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">برای عملیات کارخانه مطابق</div>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Resources Dropdown */}
              <div className="relative group">
                <button 
                  className="flex items-center text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200 py-2 px-3 rounded-md"
                  onMouseEnter={() => setActiveDropdown('resources')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  منابع
                  <ChevronDown className="w-4 h-4 mr-1" />
                </button>
                {activeDropdown === 'resources' && (
                  <div 
                    className="absolute top-full left-0 mt-1 w-[900px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl p-8 z-50"
                    onMouseEnter={() => setActiveDropdown('resources')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div className="grid grid-cols-3 gap-8">
                      {/* Left Column - Changelog and Self-host */}
                      <div className="space-y-4">
                        <a href="/changelog" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-gray-600 relative">
                                <div className="w-2 h-2 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                                <div className="w-1 h-1 bg-gray-600 rounded-full absolute bottom-0.5 right-0.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">تغییرات</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">همه چیزهایی که در پلان‌های ما به ابر ما در app.planooo.com ارسال کردیم</div>
                              <div className="mt-2 space-y-1">
                                <div className="flex items-center space-x-2">
                                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                                  <span className="text-xs text-blue-600">نسخه ۱۵ سپتامبر، ۱۴۰۴</span>
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 pl-3">جدید در پلنو • ۱۵ سپتامبر ۱۴۰۴</div>
                                <div className="flex items-center space-x-2 mt-1">
                                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                                  <span className="text-xs text-blue-600">نسخه ۴ سپتامبر، ۱۴۰۴</span>
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 pl-3">جدید در پلنو • نسخه v1.14.1</div>
                              </div>
                            </div>
                          </div>
                        </a>
                        <a href="/self-host" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-gray-600 relative">
                                <div className="w-3 h-2 bg-white rounded-sm absolute top-0.5 left-0.5"></div>
                                <div className="w-1 h-1 bg-gray-600 rounded-full absolute bottom-0.5 left-1.5"></div>
                                <div className="w-1 h-1 bg-gray-600 rounded-full absolute bottom-0.5 right-1.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">میزبانی خودی پلنو</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">کمک برای میزبانی خودی پلنو روی هر زیرساختی</div>
                            </div>
                          </div>
                        </a>
                      </div>

                      {/* Middle Column - Docs, Blog, Templates, Discord */}
                      <div className="space-y-4">
                        <a href="/docs" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Monitor className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">مستندات</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">کمک فوری دریافت کنید وقتی نیاز دارید</div>
                            </div>
                          </div>
                        </a>
                        <a href="/blog" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <FileText className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">بلاگ</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">ببینید بعدی چه چیزی می‌سازیم و چگونه</div>
                            </div>
                          </div>
                        </a>
                        <a href="/templates" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Layers className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">قالب‌ها</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">پروژه‌ها را با قالب‌های آماده شروع کنید</div>
                            </div>
                          </div>
                        </a>
                        <a href="/discord" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <MessageCircle className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">دیسکورد</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">با ما، مشتریان ما و مشارکت‌کنندگان ما صحبت کنید</div>
                            </div>
                          </div>
                        </a>
                      </div>

                      {/* Right Column - Download, API reference, Security */}
                      <div className="space-y-4">
                        <a href="/download" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Download className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">دانلود</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">پلنو را روی موبایل و دسکتاپ دریافت کنید</div>
                            </div>
                          </div>
                        </a>
                        <a href="/api" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <div className="w-4 h-4 bg-gray-600 relative">
                                <div className="w-1 h-1 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                                <div className="w-1 h-1 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                                <div className="w-1 h-1 bg-white rounded-full absolute bottom-0.5 left-1.5"></div>
                                <div className="w-1 h-1 bg-white rounded-full absolute bottom-0.5 right-1.5"></div>
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">مرجع API</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">با API های قدرتمند و مستند روی پلنو بسازید</div>
                            </div>
                          </div>
                        </a>
                        <a href="/security" className="block p-4 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 group">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Lock className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">امنیت</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">امنیت، حریم خصوصی و انطباق در سطح سازمانی</div>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Simple Links */}
              <a href="/pricing" className="flex items-center text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200 py-2 px-3 rounded-md">
                <CreditCard className="w-4 h-4 mr-2" />
                قیمت‌گذاری
              </a>
              <a href="/enterprise" className="flex items-center text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200 py-2 px-3 rounded-md">
                <Shield className="w-4 h-4 mr-2" />
                سازمانی
              </a>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <a href="https://dev.planooo.com" className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all duration-200 px-3 py-2 rounded-md">ورود</a>
            <a href="https://dev.planooo.com" className="btn-primary px-4 py-2 rounded-lg text-sm font-medium">
              شروع رایگان
            </a>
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
            <div className="px-3 py-2">
              <div className="text-sm font-medium text-foreground mb-3">محصول</div>
              <div className="space-y-2">
                <a href="/product" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Zap className="w-3 h-3 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">نمای کلی</div>
                    <div className="text-xs text-muted-foreground">آشنایی با پلنو</div>
                  </div>
                </a>
                <a href="/features" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <Users className="w-3 h-3 text-blue-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">ویژگی‌ها</div>
                    <div className="text-xs text-muted-foreground">قابلیت‌های کامل</div>
                  </div>
                </a>
                <a href="/integrations" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <Building className="w-3 h-3 text-green-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">یکپارچه‌سازی</div>
                    <div className="text-xs text-muted-foreground">اتصال با ابزارها</div>
                  </div>
                </a>
                <a href="/api" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-purple-500/10 rounded-lg flex items-center justify-center">
                    <Zap className="w-3 h-3 text-purple-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">API</div>
                    <div className="text-xs text-muted-foreground">توسعه دهندگان</div>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="px-3 py-2">
              <div className="text-sm font-medium text-foreground mb-3">راه‌حل‌ها</div>
              <div className="space-y-2">
                <a href="/solutions" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-orange-500/10 rounded-lg flex items-center justify-center">
                    <Building className="w-3 h-3 text-orange-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">سازمانی</div>
                    <div className="text-xs text-muted-foreground">شرکت‌های بزرگ</div>
                  </div>
                </a>
                <a href="/teams" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <Users className="w-3 h-3 text-blue-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">تیم‌ها</div>
                    <div className="text-xs text-muted-foreground">همکاری تیمی</div>
                  </div>
                </a>
                <a href="/startups" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <Zap className="w-3 h-3 text-green-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">استارتاپ‌ها</div>
                    <div className="text-xs text-muted-foreground">رشد سریع</div>
                  </div>
                </a>
                <a href="/agencies" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-purple-500/10 rounded-lg flex items-center justify-center">
                    <Building className="w-3 h-3 text-purple-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">آژانس‌ها</div>
                    <div className="text-xs text-muted-foreground">مدیریت پروژه</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="px-3 py-2">
              <div className="text-sm font-medium text-foreground mb-3">منابع</div>
              <div className="space-y-2">
                <a href="/docs" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-3 h-3 text-blue-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">مستندات</div>
                    <div className="text-xs text-muted-foreground">راهنمای کامل</div>
                  </div>
                </a>
                <a href="/blog" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-3 h-3 text-green-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">بلاگ</div>
                    <div className="text-xs text-muted-foreground">مقالات و اخبار</div>
                  </div>
                </a>
                <a href="/templates" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-purple-500/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-3 h-3 text-purple-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">قالب‌ها</div>
                    <div className="text-xs text-muted-foreground">شروع سریع</div>
                  </div>
                </a>
                <a href="/help" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                  <div className="w-6 h-6 bg-orange-500/10 rounded-lg flex items-center justify-center">
                    <HelpCircle className="w-3 h-3 text-orange-500" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">راهنما</div>
                    <div className="text-xs text-muted-foreground">پشتیبانی</div>
                  </div>
                </a>
              </div>
            </div>

            <a href="/pricing" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
              <CreditCard className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground hover:text-foreground">قیمت‌گذاری</span>
            </a>
            <a href="/enterprise" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200">
              <Shield className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground hover:text-foreground">سازمانی</span>
            </a>
            
            <div className="px-3 py-2 space-y-2 border-t border-border pt-4">
              <div className="flex justify-center mb-2">
                <ThemeToggle />
              </div>
              <a href="https://dev.planooo.com" className="block w-full text-center px-3 py-2 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-accent hover:border-accent transition-all duration-200">ورود</a>
              <a href="https://dev.planooo.com" className="block w-full text-center px-3 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all duration-200">شروع رایگان</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;