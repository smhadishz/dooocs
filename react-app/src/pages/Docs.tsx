import React, { useEffect, useState } from "react";
import { Link, Routes, Route, useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Glob all MDX files under src/docs as raw text so we can expose routes for them.
// Vite will replace import.meta.glob at build time with the matching modules.
const mdxModules = import.meta.glob("/src/docs/**/*.mdx", { as: "raw" });

const buildDocsList = async () => {
  const entries = Object.keys(mdxModules);
  // Map file paths to a route-friendly slug and a display title (filename without extension)
  return entries.map((fullPath) => {
    const parts = fullPath.split("/");
    const filename = parts[parts.length - 1];
    const slug = filename.replace(/\.mdx?$/, "");
    const path = parts.slice(3, -1).join("/"); // Remove /src/docs/ and filename
    return { fullPath, slug, title: slug.replace(/[-_]/g, " "), path };
  });
};

const DocsList = ({ docs }: { docs: { slug: string; title: string; path: string }[] }) => (
  <div className="max-w-6xl mx-auto section-padding">
    <div className="text-center mb-16 animate-fade-in">
      <h1 className="font-bold mb-6 text-balance">مرکز مستندات</h1>
      <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
        راهنمای کامل برای استفاده از تمام ویژگی‌های پلنو
      </p>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {docs.map((d, index) => (
        <Link 
          key={d.slug} 
          to={`/docs/${d.path ? d.path + '/' : ''}${d.slug}`}
          className="card-enhanced p-6 hover:scale-105 transition-all duration-300 animate-slide-up group"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <h3 className="font-bold mb-3 text-balance group-hover:text-primary transition-colors">{d.title}</h3>
          <p className="text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-full inline-block">
            {d.path || 'مستندات اصلی'}
          </p>
        </Link>
      ))}
    </div>
  </div>
);

const DocPage = ({ modules }: { modules: Record<string, () => Promise<string>> }) => {
  const { "*": splat } = useParams();
  const slug = splat || "";
  const [content, setContent] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    // find matching module by filename ending with slug.mdx
    const key = Object.keys(modules).find((k) => k.endsWith(`${slug}.mdx`));
    if (!key) {
      setContent("مطلب یافت نشد.");
      return;
    }
    modules[key]().then((txt: string) => setContent(txt)).catch(() => setContent("خطا در بارگذاری مطلب."));
  }, [slug, modules]);

  return (
    <div className="max-w-4xl mx-auto section-padding">
      {content ? (
        // Enhanced content display
        <div className="animate-fade-in">
          <div className="card-enhanced p-8 rounded-2xl">
            <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-p:leading-relaxed">
              <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed bg-muted/30 p-6 rounded-xl border">{content}</pre>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <span className="text-muted-foreground">در حال بارگذاری...</span>
          </div>
        </div>
      )}
    </div>
  );
};

const Docs = () => {
  const [docs, setDocs] = useState<{ fullPath: string; slug: string; title: string; path: string }[]>([]);

  useEffect(() => {
    buildDocsList().then(setDocs);
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <Routes>
          <Route index element={<DocsList docs={docs} />} />
          <Route path="*" element={<DocPage modules={mdxModules as any} />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default Docs;