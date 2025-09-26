import React, { useEffect, useState } from "react";
import { Link, Routes, Route, useParams } from "react-router-dom";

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
    return { fullPath, slug, title: slug.replace(/[-_]/g, " ") };
  });
};

const DocsList = ({ docs }: { docs: { slug: string; title: string }[] }) => (
  <div className="max-w-4xl mx-auto py-12">
    <h1 className="text-3xl font-bold mb-6">مستندات</h1>
    <ul className="space-y-2">
      {docs.map((d) => (
        <li key={d.slug}>
          <Link to={d.slug} className="text-primary underline">
            {d.title}
          </Link>
        </li>
      ))}
    </ul>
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
    <div className="max-w-4xl mx-auto py-12">
      {content ? (
        // Render raw MDX as plain text for now. A proper MDX renderer can be added later.
        <pre className="whitespace-pre-wrap bg-background p-6 rounded-md">{content}</pre>
      ) : (
        <div>در حال بارگذاری...</div>
      )}
    </div>
  );
};

const DocsSite = () => {
  const [docs, setDocs] = useState<{ fullPath: string; slug: string; title: string }[]>([]);

  useEffect(() => {
    buildDocsList().then(setDocs);
  }, []);

  return (
    <div className="min-h-screen">
      <div className="pt-20">
        <Routes>
          <Route index element={<DocsList docs={docs} />} />
          <Route path="*" element={<DocPage modules={mdxModules as any} />} />
        </Routes>
      </div>
    </div>
  );
};

export default DocsSite;
