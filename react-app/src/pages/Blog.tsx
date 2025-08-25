import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Calendar,
  User,
  Clock,
  TrendingUp,
  Target,
  Users,
  Zap
} from "lucide-react";

const Blog = () => {
  const categories = [
    { id: "all", name: "همه مقالات", count: 124 },
    { id: "productivity", name: "بهره‌وری", count: 45 },
    { id: "project-management", name: "مدیریت پروژه", count: 38 },
    { id: "teamwork", name: "کار تیمی", count: 25 },
    { id: "automation", name: "اتوماسیون", count: 16 }
  ];

  const featuredPost = {
    title: "۱۰ راه برای افزایش بهره‌وری تیم در سال ۲۰۲۴",
    excerpt: "در این مقاله به بررسی جدیدترین روش‌های افزایش بهره‌وری تیم می‌پردازیم و راهکارهای عملی ارائه می‌دهیم.",
    author: "سارا احمدی",
    date: "15 دی 1402",
    readTime: "8 دقیقه",
    category: "بهره‌وری",
    image: "/api/placeholder/800/400"
  };

  const posts = [
    {
      id: 1,
      title: "چگونه از قالب‌های پلنو برای مدیریت پروژه استفاده کنیم؟",
      excerpt: "راهنمای گام به گام استفاده از قالب‌های آماده برای شروع سریع پروژه‌ها",
      author: "علی رضایی",
      date: "12 دی 1402",
      readTime: "5 دقیقه",
      category: "مدیریت پروژه",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "اتوماسیون در پلنو: صرفه‌جویی در زمان و انرژی",
      excerpt: "بیاموزید چگونه با استفاده از ویژگی‌های اتوماسیون، کارهای تکراری را خودکار کنید",
      author: "مریم کریمی",
      date: "10 دی 1402",
      readTime: "7 دقیقه",
      category: "اتوماسیون",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "مدیریت تیم از راه دور با پلنو",
      excerpt: "تجربه‌ها و بهترین روش‌های کار با تیم‌های از راه دور",
      author: "محمد صادقی",
      date: "8 دی 1402",
      readTime: "6 دقیقه",
      category: "کار تیمی",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "ردیابی زمان: راهی برای بهبود عملکرد",
      excerpt: "چگونه ردیابی زمان می‌تواند به بهبود عملکرد شخصی و تیمی کمک کند",
      author: "فاطمه نوری",
      date: "5 دی 1402",
      readTime: "4 دقیقه",
      category: "بهره‌وری",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "یکپارچگی پلنو با ابزارهای محبوب",
      excerpt: "معرفی بهترین یکپارچگی‌ها برای بهبود گردش کار",
      author: "حسن موسوی",
      date: "3 دی 1402",
      readTime: "9 دقیقه",
      category: "مدیریت پروژه",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "طراحی داشبورد مؤثر در پلنو",
      excerpt: "نکات و ترفندهای طراحی داشبوردی که واقعاً کاربرد دارد",
      author: "نیلوفر احمدی",
      date: "1 دی 1402",
      readTime: "6 دقیقه",
      category: "بهره‌وری",
      image: "/api/placeholder/400/250"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary-soft/20 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            بلاگ پلنو
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            آخرین اخبار، راهنماها و نکات برای بهبود بهره‌وری
          </p>
          <div className="max-w-md mx-auto">
            <Input 
              type="search" 
              placeholder="جستجو در مقالات..." 
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="outline"
                className="flex items-center gap-2"
              >
                {category.name}
                <Badge variant="secondary" className="text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">مقاله ویژه</h2>
          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-primary-soft/20 to-primary-soft/5 flex items-center justify-center">
                <TrendingUp className="w-24 h-24 text-primary opacity-50" />
              </div>
              <CardContent className="p-8 lg:p-12">
                <Badge className="mb-4 bg-primary text-white">
                  {featuredPost.category}
                </Badge>
                <h3 className="text-3xl font-bold mb-4">{featuredPost.title}</h3>
                <p className="text-muted-foreground mb-6 text-lg">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                </div>
                <Button size="lg">
                  ادامه مطالعه
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-20 bg-primary-soft/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">آخرین مقالات</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="aspect-video bg-gradient-to-br from-primary-soft/20 to-primary-soft/5 flex items-center justify-center">
                  <Target className="w-16 h-16 text-primary opacity-50" />
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3">
                    {post.category}
                  </Badge>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              مشاهده همه مقالات
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            عضو خبرنامه شوید
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            آخرین مقالات و نکات بهره‌وری را مستقیماً در ایمیل خود دریافت کنید
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="ایمیل شما"
              className="flex-1"
            />
            <Button>
              عضویت
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;