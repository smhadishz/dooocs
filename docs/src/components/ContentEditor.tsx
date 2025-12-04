import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Quote, 
  Link, 
  Image as ImageIcon,
  Save,
  Eye,
  Calendar,
  Tag,
  Edit
} from "lucide-react";

interface ContentEditorProps {
  content?: {
    id?: string;
    title: string;
    content: string;
    excerpt?: string;
    type: 'post' | 'page' | 'product';
    status: 'draft' | 'published' | 'archived';
    tags?: string[];
    featured?: boolean;
    seoTitle?: string;
    seoDescription?: string;
  };
  onSave: (content: any) => void;
  onCancel: () => void;
}

const ContentEditor = ({ content, onSave, onCancel }: ContentEditorProps) => {
  const [formData, setFormData] = useState({
    title: content?.title || '',
    content: content?.content || '',
    excerpt: content?.excerpt || '',
    type: content?.type || 'post',
    status: content?.status || 'draft',
    tags: content?.tags || [],
    featured: content?.featured || false,
    seoTitle: content?.seoTitle || '',
    seoDescription: content?.seoDescription || ''
  });

  const [newTag, setNewTag] = useState('');

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleSave = () => {
    onSave({
      ...formData,
      id: content?.id || Date.now().toString(),
      updatedAt: new Date().toISOString()
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Edit className="w-5 h-5" />
            {content?.id ? 'ویرایش محتوا' : 'ایجاد محتوا جدید'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">عنوان *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="عنوان محتوا را وارد کنید"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">نوع محتوا</Label>
              <Select value={formData.type} onValueChange={(value: any) => setFormData({...formData, type: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="post">مقاله</SelectItem>
                  <SelectItem value="page">صفحه</SelectItem>
                  <SelectItem value="product">محصول</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">خلاصه</Label>
            <Textarea
              id="excerpt"
              value={formData.excerpt}
              onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
              placeholder="خلاصه کوتاهی از محتوا"
              rows={3}
            />
          </div>

          {/* Content Editor */}
          <div className="space-y-2">
            <Label>محتوا *</Label>
            <div className="border border-border rounded-lg">
              {/* Toolbar */}
              <div className="flex items-center gap-1 p-2 border-b border-border bg-muted/50">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Bold className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Italic className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Underline className="w-4 h-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-2" />
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <List className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <ListOrdered className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Quote className="w-4 h-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-2" />
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Link className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <ImageIcon className="w-4 h-4" />
                </Button>
              </div>
              {/* Editor */}
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                placeholder="محتوا را اینجا بنویسید..."
                className="border-0 focus-visible:ring-0 resize-none min-h-[300px]"
                rows={15}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label>برچسب‌ها</Label>
            <div className="flex gap-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="برچسب جدید"
                onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
              />
              <Button onClick={handleAddTag} variant="outline" size="sm">
                افزودن
              </Button>
            </div>
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:bg-primary/20 rounded-full p-0.5"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">تنظیمات انتشار</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="status">وضعیت</Label>
                  <Select value={formData.status} onValueChange={(value: any) => setFormData({...formData, status: value})}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">پیش‌نویس</SelectItem>
                      <SelectItem value="published">منتشر شده</SelectItem>
                      <SelectItem value="archived">آرشیو شده</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="featured">محتوا ویژه</Label>
                  <Switch
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData({...formData, featured: checked})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-foreground">SEO</h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="seoTitle">عنوان SEO</Label>
                  <Input
                    id="seoTitle"
                    value={formData.seoTitle}
                    onChange={(e) => setFormData({...formData, seoTitle: e.target.value})}
                    placeholder="عنوان برای موتورهای جستجو"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="seoDescription">توضیحات SEO</Label>
                  <Textarea
                    id="seoDescription"
                    value={formData.seoDescription}
                    onChange={(e) => setFormData({...formData, seoDescription: e.target.value})}
                    placeholder="توضیحات برای موتورهای جستجو"
                    rows={3}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={onCancel}>
              انصراف
            </Button>
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save className="w-4 h-4" />
              ذخیره
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContentEditor;
