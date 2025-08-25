import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  FileText, 
  Image, 
  Video, 
  Settings,
  Users,
  BarChart3,
  Calendar
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import ContentEditor from "@/components/ContentEditor";

interface ContentItem {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  type: 'post' | 'page' | 'product';
  status: 'draft' | 'published' | 'archived';
  tags?: string[];
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

const Dashboard = () => {
  const { theme } = useTheme();
  const [contents, setContents] = useState<ContentItem[]>([
    {
      id: '1',
      title: 'مقاله نمونه',
      content: 'این یک مقاله نمونه است که برای نمایش قابلیت‌های داشبورد ایجاد شده است. شما می‌توانید محتوای جدید اضافه کنید، محتوای موجود را ویرایش کنید یا حذف کنید.',
      excerpt: 'مقاله نمونه برای نمایش قابلیت‌های داشبورد',
      type: 'post',
      status: 'published',
      tags: ['نمونه', 'مقاله', 'داشبورد'],
      featured: true,
      seoTitle: 'مقاله نمونه - داشبورد مدیریت محتوا',
      seoDescription: 'مقاله نمونه برای نمایش قابلیت‌های داشبورد مدیریت محتوا',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15'
    }
  ]);

  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingContent, setEditingContent] = useState<ContentItem | null>(null);

  const handleSaveContent = (content: ContentItem) => {
    if (content.id && contents.find(c => c.id === content.id)) {
      // Update existing content
      setContents(contents.map(c => c.id === content.id ? content : c));
      setEditingContent(null);
    } else {
      // Add new content
      const newContent: ContentItem = {
        ...content,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };
      setContents([...contents, newContent]);
      setIsAddingNew(false);
    }
  };

  const handleDeleteContent = (id: string) => {
    setContents(contents.filter(item => item.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'draft': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'archived': return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'post': return <FileText className="w-4 h-4" />;
      case 'page': return <FileText className="w-4 h-4" />;
      case 'product': return <Image className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">داشبورد مدیریت</h1>
              <p className="text-muted-foreground mt-2">مدیریت محتوا و تنظیمات سایت</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                تم: {theme === 'light' ? 'روشن' : 'تیره'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="content" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="content" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              محتوا
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              آمار
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              کاربران
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              تنظیمات
            </TabsTrigger>
          </TabsList>

          {/* Content Management Tab */}
          <TabsContent value="content" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-foreground">مدیریت محتوا</h2>
              <Button onClick={() => setIsAddingNew(true)} className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                افزودن محتوا
              </Button>
            </div>

            {/* Add/Edit Content Form */}
            {(isAddingNew || editingContent) && (
              <ContentEditor
                content={editingContent || undefined}
                onSave={handleSaveContent}
                onCancel={() => {
                  setIsAddingNew(false);
                  setEditingContent(null);
                }}
              />
            )}

            {/* Content List */}
            <div className="grid gap-4">
              {contents.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {getTypeIcon(item.type)}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{item.content}</p>
                          <div className="space-y-2">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>نوع: {item.type === 'post' ? 'مقاله' : item.type === 'page' ? 'صفحه' : 'محصول'}</span>
                              <span>تاریخ ایجاد: {item.createdAt}</span>
                              <span>آخرین بروزرسانی: {item.updatedAt}</span>
                            </div>
                            {item.tags && item.tags.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {item.tags.map((tag, index) => (
                                  <span
                                    key={index}
                                    className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                            {item.featured && (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 rounded-full text-xs">
                                ⭐ ویژه
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                          {item.status === 'published' ? 'منتشر شده' : 
                           item.status === 'draft' ? 'پیش‌نویس' : 'آرشیو شده'}
                        </span>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setEditingContent(item)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleDeleteContent(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">آمار و تحلیل</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">کل کاربران</p>
                      <p className="text-2xl font-bold text-foreground">1,234</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 dark:bg-purple-900/20 rounded-lg">
                      <FileText className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">کل محتوا</p>
                      <p className="text-2xl font-bold text-foreground">{contents.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                      <Eye className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">محتوای منتشر شده</p>
                      <p className="text-2xl font-bold text-foreground">{contents.filter(c => c.status === 'published').length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                      <Calendar className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">محتوای ویژه</p>
                      <p className="text-2xl font-bold text-foreground">{contents.filter(c => c.featured).length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">مدیریت کاربران</h2>
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground">این بخش برای مدیریت کاربران سایت طراحی شده است.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">تنظیمات سایت</h2>
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground">تنظیمات عمومی سایت در این بخش قرار می‌گیرد.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
